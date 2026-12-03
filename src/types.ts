export type Source = {
  id: number;
  title: string;
  url: string;
  checked_at: string;
};
export type Topic = {
  id: number;
  title: string;
  tag: string;
  icon: string;
  description: string;
  source_id: number;
};
export type Faq = {
  id: number;
  question: string;
  answer: string;
  source_id: number;
};
export type Center = {
  id: number;
  name: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  source_id: number;
};
export type Event = {
  id: number;
  title: string;
  kind: string;
  date: string;
  description: string;
  location: string;
  is_demo: number;
};
export type Organization = {
  id: number;
  name: string;
  category: string;
  description: string;
  url: string;
  phone: string;
};
export type Content = {
  sources: Source[];
  topics: Topic[];
  faqs: Faq[];
  centers: Center[];
  events: Event[];
  organizations: Organization[];
};
export async function api<T>(url: string, body?: unknown): Promise<T> {
  const r = await fetch(
    url,
    body === undefined
      ? undefined
      : {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        },
  );
  if (!r.headers.get("content-type")?.includes("application/json"))
    throw new Error("Sunucudan yanıt alınamadı. Lütfen tekrar deneyin.");
  const data = await r.json();
  if (!r.ok)
    throw new Error(
      data.error ?? "Bağlantı kurulamadı. Lütfen tekrar deneyin.",
    );
  return data;
}
