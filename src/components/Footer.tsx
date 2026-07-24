export default function Footer() {
  return (
    <footer className="border-t border-gray-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-sm text-gray-500 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} Bedriftsnavn. Alle rettigheter reservert.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gray-700">
            Personvern
          </a>
          <a href="#" className="hover:text-gray-700">
            Vilkår
          </a>
        </div>
      </div>
    </footer>
  );
}
