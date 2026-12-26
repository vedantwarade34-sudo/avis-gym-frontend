import { useEffect, useState } from "react";
import { gym } from "@/lib/gym";

const sections = [
  { id: "about", label: "About" },
  { id: "programs", label: "Programs" },
  { id: "facilities", label: "Facilities" },
  { id: "contact", label: "Visit" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${scrolled ? "border-white/10 bg-background/95 backdrop-blur" : "border-white/10 bg-background/35"}`}>
      <nav aria-label="Main navigation" className="container mx-auto flex h-16 items-center justify-between gap-2 px-3 sm:h-20 sm:px-6">
        <a href="#top" aria-label={`${gym.name} home`} className="shrink-0 font-display text-3xl font-bold leading-none tracking-tight text-brand sm:text-4xl">
          FCG<span className="text-foreground">.</span>
        </a>
        <div className="flex items-center text-[0.65rem] font-semibold uppercase tracking-wide text-foreground/85 sm:gap-4 sm:text-xs lg:gap-8">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap px-1.5 transition-colors hover:text-brand sm:px-2">
              {label}
            </a>
          ))}
        </div>
        <a href={gym.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hidden min-h-11 items-center border border-white/30 px-6 text-xs font-bold uppercase tracking-widest transition-colors hover:border-brand hover:text-brand md:inline-flex">
          Join FCG
        </a>
      </nav>
    </header>
  );
}
