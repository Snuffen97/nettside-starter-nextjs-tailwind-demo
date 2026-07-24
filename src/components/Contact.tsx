import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="kontakt" className="mx-auto max-w-3xl px-6 py-20">
      <div className="mb-10 text-center">
        <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-brand">
          Ta kontakt
        </div>
        <h2 className="mb-3 text-3xl font-bold tracking-tight text-gray-900">
          Erstatt med en oppfordring til å ta kontakt
        </h2>
        <p className="text-gray-600">
          Fyll ut skjemaet under, så svarer vi så raskt vi kan.
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
