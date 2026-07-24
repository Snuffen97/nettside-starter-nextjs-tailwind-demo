export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-light">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Kort tag-line her
          </div>
          <h1 className="mb-5 text-4xl font-bold leading-tight tracking-tight text-gray-900 md:text-5xl">
            Erstatt med hovedbudskapet ditt
          </h1>
          <p className="mb-8 max-w-md text-lg text-gray-600">
            Skriv 2–3 setninger som forklarer hva dere gjør, hvem dere hjelper,
            og hvorfor det er verdt å ta kontakt.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#kontakt"
              className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Kom i gang
            </a>
            <a
              href="#tjenester"
              className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-gray-400"
            >
              Se hva vi tilbyr
            </a>
          </div>
        </div>

        <div className="relative aspect-square w-full max-w-md justify-self-center rounded-3xl border border-brand/10 bg-white shadow-xl md:justify-self-end">
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            Bytt ut med bilde eller illustrasjon
          </div>
        </div>
      </div>
    </section>
  );
}
