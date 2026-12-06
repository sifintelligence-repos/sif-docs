import { useMemo, useState } from "react";
import { ArrowRight, Bot, Check, FileText, Play, Search, Sparkles, Workflow } from "lucide-react";
import { AUTOMATIONS, DOCS, PLANS, askDocs, planWhatsApp, type Doc } from "@/lib/demo";

const PROMPTS = [
  "¿Cuánto le debemos a Atlas y cuándo vence?",
  "¿Qué vence esta semana?",
  "¿Cuánto cobra el estudio y cómo se rescinde?",
  "¿Qué pasó con los sueldos de Luma?",
];

type Msg = { role: "user" | "agent"; text: string; cites: string[] };

export default function App() {
  const [tab, setTab] = useState<"chat" | "docs" | "flows">("chat");
  const [input, setInput] = useState("");
  const [activeId, setActiveId] = useState<string | null>(DOCS[0]?.id ?? null);
  const [ran, setRan] = useState<string | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "agent",
      text: "Carpeta de Estudio Norte, un estudio contable de seis personas. Los cuatro documentos son ficticios. Preguntame por deudas, vencimientos o sueldos y cito la fuente.",
      cites: [],
    },
  ]);

  const active = useMemo(() => DOCS.find((d) => d.id === activeId) ?? null, [activeId]);

  function send(text: string) {
    const q = text.trim();
    if (!q) return;
    const hit = askDocs(q);
    setMsgs((m) => [
      ...m,
      { role: "user", text: q, cites: [] },
      { role: "agent", text: hit.answer, cites: hit.cites },
    ]);
    if (hit.cites[0]) setActiveId(hit.cites[0]);
    setInput("");
    setTab("chat");
  }

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="sticky top-0 z-20 border-b border-border bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-sm font-display font-bold text-primary-ink">
              SIF
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-wide">Strategic Intelligence Firm</span>
              <span className="block text-xs text-muted">SIF Docs · carpeta de un estudio</span>
            </span>
          </a>
          <nav className="hidden items-center gap-5 text-sm text-muted md:flex">
            <a href="#caso" className="hover:text-fg">
              Caso
            </a>
            <a href="#demo" className="hover:text-fg">
              Demo
            </a>
            <a href="#planes" className="hover:text-fg">
              Planes
            </a>
          </nav>
          <a
            href="#demo"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-ink"
          >
            Probar el agente
            <ArrowRight className="size-4" />
          </a>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-20">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Caso de prueba · Estudio Norte
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              El contador pregunta. La carpeta cita.
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted md:text-lg">
              Estudio Norte es un estudio chico. Antes alguien abría PDFs para ver qué vence. Acá la
              misma carpeta responde y muestra el documento. Todo es ficticio.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#demo"
                className="inline-flex h-12 items-center rounded-full bg-primary px-5 font-semibold text-primary-ink"
              >
                Preguntarle a la carpeta
              </a>
              <a
                href="#planes"
                className="inline-flex h-12 items-center rounded-full border border-border px-5 font-semibold text-fg"
              >
                Ver planes
              </a>
            </div>
          </div>
          <aside className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-muted">Carpeta de Norte</p>
            <ul className="mt-4 space-y-3">
              {DOCS.map((d) => (
                <li key={d.id} className="flex gap-3 border-b border-border pb-3 last:border-0 last:pb-0">
                  <FileText className="mt-0.5 size-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm font-semibold">{d.title}</p>
                    <p className="text-xs text-muted">
                      {d.kind} · {d.date}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section id="caso" className="border-y border-border bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-12">
            <p className="text-xs uppercase tracking-[0.16em] text-primary">Un solo cliente</p>
            <h2 className="mt-1 max-w-2xl font-display text-3xl font-bold">
              Seis personas, una secretaria y demasiados PDF
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-border bg-bg p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">Antes</p>
                <p className="mt-2 text-sm leading-relaxed">
                  Para saber si Atlas estaba pago, alguien abría el mail, la carpeta del proveedor y
                  la minuta. Un vencimiento se enteraba el día que caía.
                </p>
              </article>
              <article className="rounded-2xl border border-primary bg-bg p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">Con la carpeta</p>
                <p className="mt-2 text-sm leading-relaxed">
                  “¿Qué vence esta semana?” devuelve los $186.400 de Atlas y el retainer de Luma, con
                  el documento al lado. Gabi confirma el lunes. Nadie paga desde el chat.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="demo" className="mx-auto max-w-6xl px-4 py-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-primary">Demo</p>
              <h2 className="mt-1 font-display text-3xl font-bold">Preguntale a Norte</h2>
            </div>
            <div className="flex rounded-full border border-border p-1">
              {(
                [
                  ["chat", "Agente", Bot],
                  ["docs", "Documentos", FileText],
                  ["flows", "Flujos", Workflow],
                ] as const
              ).map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm ${
                    tab === id ? "bg-primary text-primary-ink" : "text-muted"
                  }`}
                >
                  <Icon className="size-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {tab === "chat" && (
            <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex min-h-[28rem] flex-col rounded-2xl border border-border bg-surface">
                <div className="flex-1 space-y-3 overflow-auto p-4">
                  {msgs.map((m, i) => (
                    <div key={i} className={m.role === "user" ? "ml-8" : "mr-6"}>
                      <div
                        className={`rounded-2xl px-4 py-3 text-sm ${
                          m.role === "user" ? "bg-primary text-primary-ink" : "bg-surface-2 text-fg"
                        }`}
                      >
                        {m.text}
                      </div>
                      {m.cites.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {m.cites.map((id) => {
                            const d = DOCS.find((x) => x.id === id);
                            return (
                              <button
                                key={id}
                                type="button"
                                onClick={() => {
                                  setActiveId(id);
                                  setTab("docs");
                                }}
                                className="rounded-full border border-border px-3 py-1 text-xs text-muted hover:text-fg"
                              >
                                Fuente · {d?.kind} {id}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 border-t border-border px-4 py-3">
                  {PROMPTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => send(p)}
                      className="rounded-full border border-border px-3 py-2 text-left text-xs text-muted hover:text-fg"
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <form
                  className="flex gap-2 border-t border-border p-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(input);
                  }}
                >
                  <label className="sr-only" htmlFor="q">
                    Pregunta
                  </label>
                  <input
                    id="q"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Preguntá por Atlas, Luma o el lunes de Gabi"
                    className="h-12 flex-1 rounded-xl border border-border bg-bg px-3 text-sm outline-none focus:border-primary"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-4 font-semibold text-primary-ink"
                  >
                    <Search className="size-4" />
                    Consultar
                  </button>
                </form>
              </div>
              <DocCard doc={active} />
            </div>
          )}

          {tab === "docs" && (
            <div className="grid gap-3 md:grid-cols-2">
              {DOCS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveId(d.id)}
                  className={`rounded-2xl border p-4 text-left ${
                    activeId === d.id ? "border-primary bg-surface" : "border-border bg-surface"
                  }`}
                >
                  <p className="text-xs text-primary">
                    {d.kind} · {d.id}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold">{d.title}</h3>
                  <p className="mt-2 text-sm text-muted">{d.excerpt}</p>
                  {activeId === d.id && <p className="mt-3 text-sm">{d.body}</p>}
                </button>
              ))}
            </div>
          )}

          {tab === "flows" && (
            <ul className="grid gap-3 md:grid-cols-3">
              {AUTOMATIONS.map((a) => (
                <li key={a.id} className="flex flex-col rounded-2xl border border-border bg-surface p-4">
                  <Workflow className="size-5 text-primary" />
                  <h3 className="mt-3 font-display text-lg font-bold">{a.name}</h3>
                  <p className="mt-2 text-xs uppercase tracking-wide text-muted">Cuando</p>
                  <p className="text-sm">{a.when}</p>
                  <p className="mt-2 text-xs uppercase tracking-wide text-muted">Entonces</p>
                  <p className="text-sm text-muted">{a.then}</p>
                  <button
                    type="button"
                    onClick={() => setRan(a.id)}
                    className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border text-sm font-semibold"
                  >
                    <Play className="size-4" />
                    {ran === a.id ? "Listo" : "Ver el aviso"}
                  </button>
                  {ran === a.id && (
                    <div className="mt-3 rounded-xl bg-bg px-3 py-3 text-sm">
                      <p className="text-xs font-semibold text-primary">
                        {a.channel} · para {a.to}
                      </p>
                      {a.subject && <p className="mt-1 text-xs font-semibold">{a.subject}</p>}
                      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed">{a.body}</p>
                      <p className="mt-2 text-xs text-muted">Borrador en esta pantalla. No se envió.</p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section id="planes" className="border-t border-border bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <p className="text-xs uppercase tracking-[0.16em] text-primary">Cómo se vende</p>
            <h2 className="mt-1 font-display text-3xl font-bold">Tres planes, un mismo agente</h2>
            <p className="mt-3 max-w-2xl text-sm text-muted">
              Precios en dólares. En pesos se cobra al tipo de cambio oficial del día del pago. El
              setup inicial va aparte, entre USD 150 y USD 350. El botón abre WhatsApp con el plan ya
              escrito: elijan el chat de SIF. Todavía no hay cobro con tarjeta en esta página.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {PLANS.map((p) => (
                <article
                  key={p.name}
                  className={`flex flex-col rounded-2xl border p-5 ${
                    p.featured ? "border-primary bg-bg" : "border-border bg-bg"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold">{p.name}</h3>
                    {p.featured && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                        <Sparkles className="size-3" />
                        El que más se cierra
                      </span>
                    )}
                  </div>
                  <p className="mt-4 font-display text-3xl font-bold">
                    {p.price}
                    <span className="ml-1 text-sm font-sans font-medium text-muted">{p.note}</span>
                  </p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <Check className="size-4 shrink-0 text-primary" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={planWhatsApp(p.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-ink"
                  >
                    Quiero el plan {p.name}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-4 py-8 text-center text-xs text-muted">
        Strategic Intelligence Firm · Estudio Norte es ficticio · no constituye oferta cerrada
      </footer>
    </div>
  );
}

function DocCard({ doc }: { doc: Doc | null }) {
  if (!doc) return null;
  return (
    <article className="rounded-2xl border border-border bg-surface p-5">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">Documento citado</p>
      <h3 className="mt-2 font-display text-2xl font-bold">{doc.title}</h3>
      <p className="mt-1 text-xs text-primary">
        {doc.kind} · {doc.date} · {doc.id}
      </p>
      <p className="mt-4 text-sm leading-relaxed">{doc.body}</p>
    </article>
  );
}
