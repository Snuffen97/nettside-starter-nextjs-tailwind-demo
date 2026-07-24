const FEATURES = [
  {
    title: "Overskrift 1",
    text: "Kort forklaring av den første fordelen eller tjenesten dere tilbyr.",
    icon: "⚡",
  },
  {
    title: "Overskrift 2",
    text: "Kort forklaring av den andre fordelen eller tjenesten dere tilbyr.",
    icon: "🔒",
  },
  {
    title: "Overskrift 3",
    text: "Kort forklaring av den tredje fordelen eller tjenesten dere tilbyr.",
    icon: "📈",
  },
];

export default function Features() {
  return (
    <section id="tjenester" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-14 max-w-xl">
        <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-brand">
          Hva vi tilbyr
        </div>
        <h2 className="mb-3 text-3xl font-bold tracking-tight text-gray-900">
          Erstatt med seksjonstittel
        </h2>
        <p className="text-gray-600">
          En kort setning som introduserer tjenestene eller produktene deres.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-gray-100 p-6 transition-shadow hover:shadow-lg"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-xl">
              {f.icon}
            </div>
            <h3 className="mb-2 text-lg font-semibold text-gray-900">
              {f.title}
            </h3>
            <p className="text-sm text-gray-600">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
