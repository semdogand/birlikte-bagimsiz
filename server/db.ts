import { DatabaseSync } from "node:sqlite";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import * as content from "./content.ts";
export function openDatabase(
  path = process.env.DB_PATH ?? resolve("data/app.sqlite"),
) {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec(readFileSync(new URL("./schema.sql", import.meta.url), "utf8"));
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("BEGIN");
  try {
    const put = (
      table: string,
      columns: string[],
      rows: Record<string, unknown>[],
    ) => {
      const q = db.prepare(
        `INSERT OR IGNORE INTO ${table} (${columns.join(",")}) VALUES (${columns.map(() => "?").join(",")})`,
      );
      for (const row of rows)
        q.run(...(columns.map((k) => row[k]) as (string | number)[]));
    };
    put(
      "sources",
      ["id", "title", "url", "checked_at"],
      content.sources.map((s) => ({ ...s, checked_at: s.checkedAt })),
    );
    put(
      "topics",
      ["id", "title", "tag", "icon", "description", "source_id"],
      content.topics.map((t) => ({ ...t, source_id: t.sourceId })),
    );
    put(
      "faqs",
      ["id", "question", "answer", "keywords", "source_id"],
      content.faqs.map((f) => ({ ...f, source_id: f.sourceId })),
    );
    put(
      "organizations",
      ["id", "name", "category", "description", "url", "phone"],
      content.organizations,
    );
    put(
      "centers",
      ["id", "name", "city", "address", "lat", "lng", "phone", "source_id"],
      content.centers.map((c) => ({ ...c, source_id: c.sourceId })),
    );
    put(
      "events",
      ["id", "title", "kind", "date", "description", "location", "is_demo"],
      content.events.map((e) => ({ ...e, is_demo: Number(e.isDemo) })),
    );
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
  return db;
}
