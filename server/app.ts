import express from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import { randomUUID } from "node:crypto";
import { resolve } from "node:path";
import type { DatabaseSync } from "node:sqlite";
import { quiz } from "./content.ts";
export function createApp(db: DatabaseSync) {
  const app = express();
  app.disable("x-powered-by");
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          "img-src": ["'self'", "data:", "https://*.tile.openstreetmap.org"],
          "script-src": ["'self'"],
          "style-src": ["'self'", "'unsafe-inline'"],
          "connect-src": ["'self'"],
        },
      },
    }),
  );
  app.use(express.json({ limit: "12kb" }));
  app.use(
    "/api",
    rateLimit({
      windowMs: 60000,
      limit: 300,
      standardHeaders: "draft-8",
      legacyHeaders: false,
      message: {
        error: "Çok fazla istek gönderdiniz. Biraz sonra tekrar deneyin.",
      },
    }),
  );
  app.use(
    "/api",
    rateLimit({
      windowMs: 60000,
      limit: 60,
      skip: (req) => req.method === "GET",
      standardHeaders: "draft-8",
      legacyHeaders: false,
      message: {
        error: "Çok fazla işlem yaptınız. Biraz sonra tekrar deneyin.",
      },
    }),
  );
  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
  app.get("/api/content", (_req, res) => {
    const result: Record<string, unknown> = {};
    for (const table of [
      "sources",
      "topics",
      "faqs",
      "organizations",
      "centers",
      "events",
    ])
      result[table] = db.prepare(`SELECT * FROM ${table}`).all();
    res.json(result);
  });
  app.get("/api/quiz", (_req, res) =>
    res.json(quiz.map(({ correct, explanation, ...q }) => q)),
  );
  app.post("/api/quiz", (req, res) => {
    const parsed = z
      .object({
        answers: z.array(z.number().int().min(0).max(1)).length(quiz.length),
      })
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Üç soruyu da yanıtlayın." });
      return;
    }
    const results = quiz.map((q, i) => ({
      id: q.id,
      correct: q.correct,
      explanation: q.explanation,
      sourceId: q.sourceId,
      passed: parsed.data.answers[i] === q.correct,
    }));
    res.json({
      score: results.filter((r) => r.passed).length,
      total: quiz.length,
      results,
    });
  });
  app.post("/api/chat", (req, res) => {
    const p = z
      .object({ message: z.string().trim().min(2).max(600) })
      .safeParse(req.body);
    if (!p.success) {
      res.status(400).json({ error: "2–600 karakterlik bir soru yazın." });
      return;
    }
    const message = p.data.message.toLocaleLowerCase("tr-TR");
    if (/(acil|aşırı doz|bilinçsiz|nefes alam|zehirlen|bayıl)/.test(message)) {
      res.json({
        answer:
          "Acil bir sağlık durumu olabileceğini belirtiyorsunuz. Hemen 112’yi arayın veya en yakın acil servise başvurun. Bu araç acil yardım sağlayamaz.",
        source: null,
      });
      return;
    }
    const rows = db.prepare("SELECT * FROM faqs").all() as unknown as {
      answer: string;
      keywords: string;
      source_id: number;
    }[];
    const ranked = rows
      .map((r) => ({
        ...r,
        score: r.keywords
          .split(" ")
          .reduce((n, w) => n + (message.includes(w) ? 1 : 0), 0),
      }))
      .sort((a, b) => b.score - a.score);
    const intent = /(sigara|tütün|nikotin|171)/.test(message)
      ? 3
      : /(yedam|yeşilay|kumar|internet|teknoloji|115)/.test(message)
        ? 6
        : /(yakın|aile|arkadaş|çocuk|iletişim)/.test(message)
          ? 5
          : null;
    const best = intent ? { ...rows[intent - 1], score: 1 } : ranked[0];
    if (!best?.score) {
      res.json({
        answer:
          "Bu soruya doğrulanmış içerik koleksiyonumda bir yanıt bulamadım. Bağımlılık, tedavi, sigarayı bırakma veya yakınınıza destek hakkında sorabilirsiniz. Kişisel sağlık değerlendirmesi için bir uzmana başvurun.",
        source: null,
      });
      return;
    }
    res.json({
      answer: best.answer,
      source: db
        .prepare("SELECT * FROM sources WHERE id=?")
        .get(best.source_id),
    });
  });
  app.post(
    "/api/contact",
    rateLimit({
      windowMs: 3600000,
      limit: 5,
      message: {
        error:
          "Geri bildirim sınırına ulaştınız. Bir saat sonra tekrar deneyin.",
      },
    }),
    (req, res) => {
      const p = z
        .object({
          name: z.string().trim().min(2).max(80),
          email: z.email().max(150),
          message: z.string().trim().min(10).max(2000),
          consent: z.literal(true),
        })
        .safeParse(req.body);
      if (!p.success) {
        res
          .status(400)
          .json({
            error: "Alanları kontrol edin ve kayıt onayını işaretleyin.",
          });
        return;
      }
      const id = randomUUID();
      const { name, email, message } = p.data;
      db.prepare(
        "INSERT INTO messages(id,name,email,message) VALUES(?,?,?,?)",
      ).run(id, name, email, message);
      res
        .status(201)
        .json({
          id,
          message:
            "Mesajınız proje veritabanına kaydedildi. Bu form sağlık kurumlarına iletilmez.",
        });
    },
  );
  app.use("/api", (_req, res) =>
    res.status(404).json({ error: "API yolu bulunamadı." }),
  );
  app.use(express.static(resolve("dist")));
  app.get("/{*path}", (_req, res) => res.sendFile(resolve("dist/index.html")));
  app.use(
    (
      err: unknown,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction,
    ) => {
      const status = (err as { status?: number }).status;
      res
        .status(status === 400 ? 400 : status === 413 ? 413 : 500)
        .json({
          error:
            status === 400
              ? "Geçersiz JSON."
              : status === 413
                ? "İstek çok büyük."
                : "İstek işlenemedi.",
        });
    },
  );
  return app;
}
