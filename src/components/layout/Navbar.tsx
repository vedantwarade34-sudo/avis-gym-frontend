import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const sections = [
  { id: "about", label: "About" },
  { id: "programs", label: "Programs" },
  { id: "facilities", label: "Facilities" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 border-b border-transparent ${scrolled ? "bg-background border-white/10" : "bg-transparent"}`}>
      <div className="container mx-auto px-4 sm:px-6 h-24 flex items-center justify-between">
        <span
          className="font-display font-bold text-3xl md:text-4xl tracking-tighter text-foreground cursor-pointer"
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
        >
          <span style={{ color: "#8DC63F" }}>AVIS.</span>
        </span>
        <div className="flex items-center gap-1 sm:gap-4 lg:gap-10 text-xs md:text-sm uppercase tracking-wide md:tracking-widest font-semibold text-foreground/80 md:text-foreground/70">
          {sections.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollTo(id)}
              className="min-h-11 min-w-11 px-1.5 sm:px-2 lg:px-0 whitespace-nowrap hover:text-foreground transition-colors"
            >
              {label}
            </button>
          ))}
        </div>
        <Button onClick={() => scrollTo("contact")} variant="outline" className="hidden md:flex rounded-none border-foreground/20 text-foreground uppercase tracking-widest hover:bg-foreground hover:text-background h-12 px-8">
          Join Now
        </Button>
      </div>
    </nav>
  );
}
