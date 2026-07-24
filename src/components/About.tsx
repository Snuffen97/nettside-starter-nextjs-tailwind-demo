export default function About() {
  return (
    <section id="om-oss" className="bg-gray-50">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="order-2 aspect-video rounded-2xl border border-gray-200 bg-white md:order-1">
            <div className="flex h-full items-center justify-center text-sm text-gray-400">
              Bytt ut med bilde av teamet/lokalene
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-brand">
              Om oss
            </div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900">
              Erstatt med noen få setninger om bedriften
            </h2>
            <p className="mb-4 text-gray-600">
              Fortell historien: hvem dere er, hva dere brenner for, og
              hvorfor kundene bør velge dere.
            </p>
            <p className="text-gray-600">
              Legg gjerne til konkrete tall eller erfaring, f.eks. antall år i
              bransjen eller antall fornøyde kunder.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
