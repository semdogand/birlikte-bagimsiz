import {
  StrictMode,
  Suspense,
  lazy,
  useEffect,
  useState,
  useRef,
  useId,
} from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  NavLink,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Leaf,
  Phone,
  Menu,
  X,
  HeartHandshake,
  ShieldCheck,
  MapPin,
  MessageCircle,
  BookOpen,
  Brain,
  Cigarette,
  Smartphone,
  Club,
  ChevronDown,
  Send,
  Check,
  RotateCcw,
} from "lucide-react";
import { api, type Content, type Source } from "./types";
import "@fontsource/dm-sans/latin-ext-400.css";
import "@fontsource/dm-sans/latin-ext-500.css";
import "@fontsource/dm-sans/latin-ext-600.css";
import "@fontsource/manrope/latin-ext-500.css";
import "@fontsource/manrope/latin-ext-600.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "./style.css";
const SupportMap = lazy(() => import("./SupportMap"));
const navigation = [
  ["/bilgi", "Bağımlılığı tanı"],
  ["/kuruluslar", "Kuruluşlar"],
  ["/etkinlikler", "Etkinlikler"],
  ["/destek", "Destek haritası"],
  ["/oyun", "Keşfet & öğren"],
];
function SourceLink({ source }: { source?: Source }) {
  return source ? (
    <a className="source" href={source.url} target="_blank" rel="noreferrer">
      {source.title} <ArrowUpRight size={13} />
    </a>
  ) : null;
}
function Heading({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text: string;
}) {
  return (
    <div className="page-heading">
      <span className="eyebrow">{label}</span>
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  );
}
function App() {
  const [data, setData] = useState<Content | null>(null),
    [error, setError] = useState(""),
    [menu, setMenu] = useState(false);
  const location = useLocation();
  const load = () => {
    setError("");
    api<Content>("/api/content")
      .then(setData)
      .catch((e) => setError(e.message));
  };
  useEffect(load, []);
  useEffect(() => {
    setMenu(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <>
      <a className="skip" href="#main">
        İçeriğe geç
      </a>
      <div className="notice">
        <span>Bir farkındalık adımı, yeni bir başlangıç.</span>
        <span>Eğitim projesi · Resmî kurum sitesi değildir</span>
      </div>
      <header>
        <Link className="brand" to="/" aria-label="Birlikte Bağımsız ana sayfa">
          <span className="brand-icon">
            <Leaf size={25} />
          </span>
          <span>
            birlikte<span className="brand-bottom">bağımsız.</span>
          </span>
        </Link>
        <button
          className="menu-button"
          aria-label={menu ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav aria-label="Ana gezinme" className={menu ? "open" : ""}>
          {navigation.map(([to, title]) => (
            <NavLink key={to} to={to}>
              {title}
            </NavLink>
          ))}
          <Link className="button small" to="/chatbot">
            Birlikte konuşalım <MessageCircle size={16} />
          </Link>
        </nav>
      </header>
      <main id="main">
        {error ? (
          <div className="error" role="alert">
            {error} <button onClick={load}>Yeniden dene</button>
          </div>
        ) : !data ? (
          <p className="loading" role="status">
            Güvenilir bilgiler hazırlanıyor…
          </p>
        ) : (
          <Routes>
            <Route path="/" element={<Home data={data} />} />
            <Route path="/bilgi" element={<Knowledge data={data} />} />
            <Route path="/kuruluslar" element={<Organizations data={data} />} />
            <Route path="/sss" element={<Faqs data={data} />} />
            <Route path="/etkinlikler" element={<Events data={data} />} />
            <Route path="/destek" element={<Support data={data} />} />
            <Route path="/oyun" element={<Game data={data} />} />
            <Route path="/chatbot" element={<Chat />} />
            <Route path="/hakkinda" element={<About data={data} />} />
            <Route path="/iletisim" element={<Contact />} />
            <Route
              path="*"
              element={
                <div className="page">
                  <Heading
                    label="404"
                    title="Bu sayfayı bulamadık."
                    text="Yeni bir başlangıç için ana sayfaya dönün."
                  />
                  <Link className="button" to="/">
                    Ana sayfaya dön <ArrowRight size={16} />
                  </Link>
                </div>
              }
            />
          </Routes>
        )}
      </main>
      <footer>
        <div className="footer-top">
          <Link className="brand" to="/">
            <Leaf />
            <span>birlikte bağımsız.</span>
          </Link>
          <p>Bilgiyle güçlen. Destekle ilerle.</p>
          <div>
            <Link to="/hakkinda">Hakkında</Link>
            <Link to="/sss">Sık sorulan sorular</Link>
            <Link to="/iletisim">İletişim</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Birlikte Bağımsız · Öğrenci projesi
          </span>
          <span>
            İçerikler tanı ve tedavi yerine geçmez. Acil durumda{" "}
            <a href="tel:112">112</a>.
          </span>
        </div>
      </footer>
      <FloatingChat />
    </>
  );
}
function Home({ data }: { data: Content }) {
  return (
    <>
      <section className="hero">
        <div className="hero-top">
          <span className="eyebrow">
            <span className="dot" /> BAĞIMLILIKLA MÜCADELE FARKINDALIK PLATFORMU
          </span>
          <span className="hero-number">HER YENİ GÜN, YENİ BİR ADIM.</span>
        </div>
        <div className="hero-copy">
          <h1>
            Bağımlılığı tanı.
            <br />
            Hayata <em>yer aç.</em>
          </h1>
          <p>
            Değişim, anlamakla başlar. Kendin ya da sevdiklerin için doğru
            bilgiye ulaş, destek yollarını keşfet. Bu yolculukta yalnız
            değilsin.
          </p>
          <div className="hero-actions">
            <Link className="button lime" to="/bilgi">
              İlk adımı at <ArrowUpRight size={19} />
            </Link>
            <Link className="text-link" to="/destek">
              Yakınımdaki desteği bul <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="sun" />
          <div className="arch arch-one" />
          <div className="arch arch-two" />
          <div className="arch arch-three" />
          <div className="plant">
            <Leaf size={90} strokeWidth={1} />
          </div>
          <span className="art-caption">
            KÜÇÜK ADIMLAR.
            <br />
            GÜÇLÜ BAŞLANGIÇLAR.
          </span>
        </div>
        <div className="hero-foot">
          <span>
            <ShieldCheck size={18} /> Resmî kaynaklardan bilgi
          </span>
          <span>
            <HeartHandshake size={18} /> Yargılamadan, birlikte
          </span>
          <Link to="/hakkinda">
            Platformu tanı <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="helplines">
        <div>
          <span className="eyebrow">BİR SES KADAR YAKIN</span>
          <h2>
            Destek istemek,
            <br />
            güçlü bir adımdır.
          </h2>
        </div>
        <a href="tel:191">
          <span>Madde kullanımı danışmanlığı</span>
          <strong>
            ALO 191 <ArrowUpRight />
          </strong>
          <small>Sağlık Bakanlığı</small>
        </a>
        <a href="tel:171">
          <span>Sigara bırakma danışmanlığı</span>
          <strong>
            ALO 171 <ArrowUpRight />
          </strong>
          <small>Sağlık Bakanlığı</small>
        </a>
        <a href="tel:115">
          <span>Yeşilay danışmanlığı</span>
          <strong>
            115 <ArrowUpRight />
          </strong>
          <small>YEDAM</small>
        </a>
      </section>
      <section className="section">
        <div className="section-title">
          <div>
            <span className="eyebrow">ANLAMAK İÇİN BİR ADIM</span>
            <h2>Önce tanı, sonra yolunu bul.</h2>
          </div>
          <Link className="text-link dark" to="/bilgi">
            Tüm konular <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="topic-grid">
          {data.topics.map((t, i) => {
            const Icon = [Cigarette, Brain, Club, Smartphone][i];
            return (
              <Link
                className={`topic topic-${i}`}
                key={t.id}
                to={`/bilgi#konu-${t.id}`}
              >
                <div className="topic-top">
                  <Icon size={30} strokeWidth={1.4} />
                  <span>0{i + 1}</span>
                </div>
                <span className="eyebrow">{t.tag}</span>
                <h3>{t.title}</h3>
                <div className="topic-bottom">
                  <span>Daha yakından tanı</span>
                  <ArrowUpRight size={22} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="support-banner">
        <div className="banner-icon">
          <HeartHandshake size={66} strokeWidth={1} />
        </div>
        <div>
          <span className="eyebrow">YALNIZ DEĞİLSİN</span>
          <h2>Kendin için. Sevdiklerin için.</h2>
          <p>
            Nereden başlayacağını bilmiyorsan, birlikte bir yol bulabiliriz.
          </p>
        </div>
        <Link className="button" to="/chatbot">
          Bilgi asistanına sor <MessageCircle size={17} />
        </Link>
      </section>
      <section className="section">
        <div className="section-title">
          <div>
            <span className="eyebrow">BİRLİKTE FARKINDA OLALIM</span>
            <h2>Gündemden notlar.</h2>
          </div>
          <Link className="text-link dark" to="/etkinlikler">
            Tüm etkinlikler <ArrowUpRight size={18} />
          </Link>
        </div>
        <EventCards events={data.events.slice(0, 2)} />
      </section>
      <section className="learning-strip">
        <BookOpen size={36} />
        <div>
          <h2>Doğru bildiklerini keşfet.</h2>
          <p>Kısa bir bilgi oyunu, yeni bir bakış açısı.</p>
        </div>
        <Link className="text-link dark" to="/oyun">
          Bilgi oyununa başla <ArrowRight size={19} />
        </Link>
      </section>
    </>
  );
}
function Knowledge({ data }: { data: Content }) {
  return (
    <div className="page">
      <Heading
        label="BİLGİ REHBERİ"
        title="Anlamak, değişimin ilk adımı."
        text="Bağımlılığı ve destek seçeneklerini güvenilir kaynaklarla keşfet."
      />
      <article className="intro-panel">
        <Brain size={40} />
        <div>
          <h2>Bağımlılık nedir?</h2>
          <p>{data.faqs[0].answer}</p>
          <SourceLink source={data.sources.find((s) => s.id === 1)} />
        </div>
      </article>
      <div className="detail-grid">
        {data.topics.map((t) => (
          <article id={`konu-${t.id}`} className="panel" key={t.id}>
            <span className="eyebrow">{t.tag}</span>
            <h2>{t.title}</h2>
            <p>{t.description}</p>
            <SourceLink
              source={data.sources.find((s) => s.id === t.source_id)}
            />
          </article>
        ))}
      </div>
      <div className="note">
        Bu bilgiler bir tanı testi değildir. Kendiniz veya yakınınız için
        endişeleniyorsanız profesyonel değerlendirme alın.
      </div>
      <Link className="button" to="/destek">
        Destek seçeneklerini incele <ArrowRight size={17} />
      </Link>
    </div>
  );
}
function Organizations({ data }: { data: Content }) {
  return (
    <div className="page">
      <Heading
        label="DESTEK AĞI"
        title="Birlikte daha güçlüyüz."
        text="Kamu hizmetleri ve sivil toplum kuruluşlarıyla destek yollarını tanı."
      />
      {data.organizations.map((o, i) => (
        <article className="organization" key={o.id}>
          <span className="organization-number">0{i + 1}</span>
          <div>
            <span className="eyebrow">{o.category}</span>
            <h2>{o.name}</h2>
            <p>{o.description}</p>
            <a className="source" href={o.url} target="_blank" rel="noreferrer">
              Resmî kaynağı incele <ArrowUpRight size={15} />
            </a>
          </div>
          <a className="button outline" href={`tel:${o.phone}`}>
            <Phone size={16} /> ALO {o.phone}
          </a>
        </article>
      ))}
    </div>
  );
}
function Faqs({ data }: { data: Content }) {
  const [search, setSearch] = useState("");
  const rows = data.faqs.filter((f) =>
    (f.question + " " + f.answer)
      .toLocaleLowerCase("tr")
      .includes(search.toLocaleLowerCase("tr")),
  );
  return (
    <div className="page narrow">
      <Heading
        label="SIK SORULAN SORULAR"
        title="Aklındaki sorulara bir başlangıç."
        text="Yanıtlar bilgilendirme amaçlıdır; her yanıtın altında kaynağını bulabilirsin."
      />
      <label className="field">
        Sorularda ara
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Örneğin: tedavi"
        />
      </label>
      <div className="faq-list">
        {rows.map((f) => (
          <details key={f.id}>
            <summary>
              {f.question}
              <ChevronDown size={20} />
            </summary>
            <p>{f.answer}</p>
            <SourceLink
              source={data.sources.find((s) => s.id === f.source_id)}
            />
          </details>
        ))}
        {!rows.length && <p role="status">Aramanla eşleşen soru bulunamadı.</p>}
      </div>
      <Link className="text-link dark" to="/chatbot">
        Başka bir sorun mu var? Asistana sor <ArrowRight size={17} />
      </Link>
    </div>
  );
}
function EventCards({ events }: { events: Content["events"] }) {
  return (
    <div className="event-grid">
      {events.map((e) => (
        <article className="event-card" key={e.id}>
          <div className="event-date">
            <strong>{e.date.slice(8)}</strong>
            <span>
              {new Date(e.date + "T12:00:00").toLocaleDateString("tr-TR", {
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
          <div>
            <span className="eyebrow">{e.kind} · ÖRNEK ETKİNLİK</span>
            <h3>{e.title}</h3>
            <p>{e.description}</p>
            <span className="event-location">
              <MapPin size={14} />
              {e.location}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
function Events({ data }: { data: Content }) {
  const [filter, setFilter] = useState("Tümü");
  return (
    <div className="page">
      <Heading
        label="ETKİNLİKLER & DUYURULAR"
        title="Farkındalık, birlikte büyür."
        text="Atölyeler, buluşmalar ve farkındalık notları."
      />
      <div className="note">
        Bu bölümdeki etkinlikler ödev için oluşturulmuş örnek kayıtlardır.
        Gerçek bir etkinlik veya kayıt çağrısı değildir.
      </div>
      <div className="filters">
        {["Tümü", "Atölye", "Söyleşi", "Duyuru"].map((f) => (
          <button
            className={f === filter ? "active" : ""}
            key={f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <EventCards
        events={data.events.filter(
          (e) => filter === "Tümü" || e.kind === filter,
        )}
      />
    </div>
  );
}
function Support({ data }: { data: Content }) {
  const [city, setCity] = useState("Tümü");
  const centers = data.centers.filter(
    (c) => city === "Tümü" || c.city === city,
  );
  return (
    <div className="page">
      <Heading
        label="YEREL DESTEK BİRİMLERİ"
        title="Destek, düşündüğünden daha yakın."
        text="Seçili YEDAM merkezlerini keşfet. Tüm merkezler ve güncel adresler için resmî listeyi kontrol et."
      />
      <label className="field city-select">
        Şehir seç
        <select value={city} onChange={(e) => setCity(e.target.value)}>
          <option>Tümü</option>
          {data.centers.map((c) => (
            <option key={c.id}>{c.city}</option>
          ))}
        </select>
      </label>
      <div className="map-layout">
        <div className="center-list" aria-live="polite">
          {centers.map((c) => (
            <article key={c.id}>
              <h3>{c.name}</h3>
              <p>{c.address}</p>
              <div>
                <a href={`tel:${c.phone}`}>ALO {c.phone}</a>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address + " " + c.city)}`}
                >
                  Yol tarifi <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <Suspense fallback={<p>Harita yükleniyor…</p>}>
          <SupportMap centers={centers} />
        </Suspense>
      </div>
      <p className="muted">
        Harita işaretleri yaklaşık konumları gösterir. Kesin adres ve randevu
        bilgisini merkezden doğrulayın. Harita döşemeleri internet bağlantısı
        gerektirir; adres listesi her zaman kullanılabilir.
      </p>
      <SourceLink source={data.sources.find((s) => s.id === 5)} />
    </div>
  );
}
type Quiz = {
  id: number;
  question: string;
  options: string[];
  sourceId: number;
};
type Result = {
  score: number;
  total: number;
  results: {
    id: number;
    correct: number;
    passed: boolean;
    explanation: string;
    sourceId: number;
  }[];
};
function Game({ data }: { data: Content }) {
  const [questions, setQuestions] = useState<Quiz[]>([]),
    [answers, setAnswers] = useState<number[]>([]),
    [result, setResult] = useState<Result | null>(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const load = () => {
    setError("");
    api<Quiz[]>("/api/quiz")
      .then(setQuestions)
      .catch((e) => setError(e.message));
  };
  useEffect(load, []);
  async function submit() {
    setBusy(true);
    setError("");
    try {
      setResult(await api<Result>("/api/quiz", { answers }));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="page narrow">
      <Heading
        label="KEŞFET & ÖĞREN"
        title="Bir soru, yeni bir farkındalık."
        text="Üç kısa soruyla bilgini keşfet. Bu oyun sağlık değerlendirmesi veya tanı testi değildir."
      />
      {error && (
        <p className="error" role="alert">
          {error} <button onClick={load}>Yeniden dene</button>
        </p>
      )}
      {!questions.length && !error && <p role="status">Sorular yükleniyor…</p>}
      {result ? (
        <>
          <div className="score-panel">
            <Check size={40} />
            <h2>
              {result.score} / {result.total} doğru yanıt
            </h2>
            <p>Öğrenmek, atılabilecek en güzel adımlardan biri.</p>
          </div>
          {result.results.map((r, i) => (
            <article className="panel" key={r.id}>
              <strong>
                {r.passed ? "Doğru yanıt" : "Birlikte öğrenelim"} ·{" "}
                {questions[i].question}
              </strong>
              <p>{questions[i].options[r.correct]}</p>
              <p>{r.explanation}</p>
              <SourceLink
                source={data.sources.find((s) => s.id === r.sourceId)}
              />
            </article>
          ))}
          <button
            className="button"
            onClick={() => {
              setResult(null);
              setAnswers([]);
            }}
          >
            <RotateCcw size={17} /> Yeniden oyna
          </button>
        </>
      ) : (
        <>
          <div className="quiz-questions">
            {questions.map((q, i) => (
              <fieldset key={q.id}>
                <legend>
                  <span>0{i + 1}</span>
                  {q.question}
                </legend>
                {q.options.map((o, j) => (
                  <label key={j} className={answers[i] === j ? "selected" : ""}>
                    <input
                      type="radio"
                      name={`q-${q.id}`}
                      checked={answers[i] === j}
                      onChange={() =>
                        setAnswers((a) => {
                          const next = [...a];
                          next[i] = j;
                          return next;
                        })
                      }
                    />
                    {o}
                  </label>
                ))}
              </fieldset>
            ))}
          </div>
          <button
            className="button"
            disabled={
              busy ||
              questions.length === 0 ||
              questions.some((_, i) => answers[i] === undefined)
            }
            onClick={submit}
          >
            {busy ? "Kontrol ediliyor…" : "Yanıtlarımı kontrol et"}{" "}
            <ArrowRight size={17} />
          </button>
        </>
      )}
    </div>
  );
}
function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  useEffect(() => {
    if (open) panel.current?.querySelector<HTMLInputElement>("input")?.focus();
  }, [open]);
  return (
    <div className="floating-chat">
      <section
        ref={panel}
        id="floating-chat-panel"
        className="floating-panel"
        hidden={!open}
        role="dialog"
        aria-label="Birlikte bilgi asistanı"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            close();
          }
        }}
      >
        {started && <Chat compact onClose={close} />}
      </section>
      <button
        ref={trigger}
        className="chat-launcher"
        aria-label={open ? "Sohbeti kapat" : "Sohbeti aç"}
        aria-expanded={open}
        aria-controls="floating-chat-panel"
        onClick={() => {
          if (open) close();
          else {
            setStarted(true);
            setOpen(true);
          }
        }}
      >
        {open ? <X size={25} /> : <MessageCircle size={27} />}
      </button>
    </div>
  );
}
function Chat({
  compact = false,
  onClose,
}: { compact?: boolean; onClose?: () => void } = {}) {
  const inputId = useId();
  const log = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<
      { role: string; text: string; source?: Source | null }[]
    >([
      {
        role: "assistant",
        text: "Merhaba, birlikte bir başlangıç yapabiliriz. Bağımlılık, tedavi veya destek yolları hakkında ne öğrenmek istersin?",
      },
    ]),
    [input, setInput] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, busy]);
  async function send(message = input) {
    if (busy || message.trim().length < 2) return;
    setError("");
    setBusy(true);
    setInput("");
    setMessages((m) => [...m, { role: "user", text: message }]);
    try {
      const r = await api<{ answer: string; source: Source | null }>(
        "/api/chat",
        { message },
      );
      setMessages((m) => [
        ...m,
        { role: "assistant", text: r.answer, source: r.source },
      ]);
    } catch (e) {
      setError((e as Error).message);
      setInput(message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className={compact ? "chat-compact" : "page narrow"}>
      {!compact && (
        <Heading
          label="KAYNAKLI BİLGİ ASİSTANI"
          title="Konuşarak başlayalım."
          text="Sağlık Bakanlığı kaynaklarına öncelik veren, sınırlı bir bilgi rehberi."
        />
      )}
      <div className="note">
        Bu asistan, hazırlanmış kaynak metinlerinde anahtar sözcüklerle
        eşleştirme yapar; üretken yapay zekâ kullanmaz. Tanı veya ilaç önerisi
        vermez. Mesajlar veritabanına kaydedilmez. Acil durumlarda 112’yi
        arayın.
      </div>
      <div className="chat-window">
        <div className="chat-heading">
          <span className="brand-icon">
            <Leaf size={20} />
          </span>
          <div>
            <strong>Birlikte bilgi asistanı</strong>
            <small>Doğrulanmış içerik koleksiyonu</small>
          </div>
          {compact && (
            <button
              className="chat-close"
              onClick={onClose}
              aria-label="Sohbet panelini kapat"
            >
              <X size={20} />
            </button>
          )}
        </div>
        <div ref={log} className="messages" role="log" aria-live="polite">
          {messages.map((m, i) => (
            <div className={`message ${m.role}`} key={i}>
              <span>{m.role === "user" ? "Sen" : "Bilgi asistanı"}</span>
              <p>{m.text}</p>
              <SourceLink source={m.source ?? undefined} />
            </div>
          ))}
          {busy && <p role="status">Kaynaklarda aranıyor…</p>}
        </div>
        <div className="suggestions">
          {[
            "Bağımlılık nedir?",
            "Sigarayı nasıl bırakabilirim?",
            "Yakınıma nasıl destek olurum?",
          ].map((s) => (
            <button disabled={busy} key={s} onClick={() => send(s)}>
              {s}
            </button>
          ))}
        </div>
        <form
          className="chat-form"
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
        >
          <label className="sr-only" htmlFor={inputId}>
            Sorunu yaz
          </label>
          <input
            id={inputId}
            value={input}
            minLength={2}
            maxLength={600}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Aklındaki soruyu yaz…"
            required
          />
          <button
            className="button"
            disabled={busy || input.trim().length < 2}
            aria-label="Soruyu gönder"
          >
            <Send size={19} />
          </button>
        </form>
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
function About({ data }: { data: Content }) {
  return (
    <div className="page narrow">
      <Heading
        label="HAKKINDA"
        title="Bilgiyle güçlen. Destekle ilerle."
        text="Birlikte Bağımsız, bağımlılıkla mücadele konusunda farkındalık oluşturmak amacıyla hazırlanmış bir öğrenci projesidir."
      />
      <article className="panel">
        <h2>Amacımız</h2>
        <p>
          Güvenilir bilgiye erişimi kolaylaştırmak, bağımlılık konusunda
          yargılayıcı olmayan bir dil kullanmak ve profesyonel destek yollarını
          görünür kılmak.
        </p>
        <p>
          Bu site Sağlık Bakanlığının resmî internet sitesi değildir. İçerikler
          genel bilgilendirme içindir; sağlık uzmanının değerlendirmesinin
          yerini almaz.
        </p>
        <h2>Kaynaklar ve güncellik</h2>
        <p>
          İçerikler 3 Aralık 2026 tarihinde incelenen aşağıdaki kaynaklardan
          kısa özetler halinde hazırlanmıştır. Chatbot internette canlı arama
          yapmaz. Adresler ve hizmet bilgileri değişebilir.
        </p>
        <div className="source-list">
          {data.sources.map((s) => (
            <SourceLink key={s.id} source={s} />
          ))}
        </div>
        <h2>Veri kullanımı</h2>
        <p>
          Chatbot konuşmaları ve oyun yanıtları kalıcı olarak saklanmaz.
          İletişim formuna onay vererek yazdığınız bilgiler proje veritabanına
          kaydedilir; sağlık kurumlarına gönderilmez. Kişisel sağlık bilgisi
          veya kimlik bilgisi paylaşmayın.
        </p>
      </article>
    </div>
  );
}
function Contact() {
  const [status, setStatus] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const r = await api<{ message: string }>("/api/contact", {
        name: f.get("name"),
        email: f.get("email"),
        message: f.get("message"),
        consent: f.get("consent") === "on",
      });
      setStatus(r.message);
      form.reset();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="page narrow">
      <Heading
        label="İLETİŞİM"
        title="Görüşlerinle daha iyiye."
        text="Proje hakkındaki önerilerini paylaş. Sağlık danışmanlığı için ALO 191, ALO 171 veya YEDAM 115’e ulaş."
      />
      <div className="note">
        Bu form yalnızca eğitim projesine geri bildirim kaydeder. Sağlık
        kurumlarına mesaj göndermez. Kimlik, tanı veya başka hassas sağlık
        bilgileri yazmayın.
      </div>
      <form className="contact-form" onSubmit={submit}>
        <label className="field">
          Adın
          <input
            name="name"
            autoComplete="given-name"
            required
            minLength={2}
            maxLength={80}
          />
        </label>
        <label className="field">
          E-posta adresin
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={150}
          />
        </label>
        <label className="field">
          Mesajın
          <textarea
            name="message"
            required
            minLength={10}
            maxLength={2000}
            rows={5}
          />
        </label>
        <label className="consent">
          <input name="consent" type="checkbox" required /> Adımın, e-posta
          adresimin ve mesajımın bu projenin veritabanına kaydedilmesini kabul
          ediyorum.
        </label>
        <button className="button" disabled={busy}>
          {busy ? "Kaydediliyor…" : "Geri bildirimi kaydet"}{" "}
          <ArrowRight size={17} />
        </button>
        {status && (
          <p className="success" role="status">
            {status}
          </p>
        )}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
