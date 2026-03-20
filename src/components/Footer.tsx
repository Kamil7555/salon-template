import { salon } from "@/data/salon";

export function Footer() {
  return (
    <footer className="bg-dark text-white/40 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <p>&copy; {new Date().getFullYear()} {salon.name}. Všechna práva vyhrazena.</p>
        <p>
          Web vytvořil{" "}
          <a href="https://veltio.cz" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-white transition-colors">
            Veltio
          </a>
        </p>
      </div>
    </footer>
  );
}
