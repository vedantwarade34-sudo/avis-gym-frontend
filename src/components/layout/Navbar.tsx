import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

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
      <div className="container mx-auto px-6 h-24 flex items-center justify-between">
        <span 
          className="font-display font-bold text-4xl tracking-tighter text-foreground cursor-pointer" 
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
        >
          <span style={{ color: "#8DC63F" }}>AVIS.</span>
        </span>
        <div className="hidden lg:flex gap-10 text-sm uppercase tracking-widest font-semibold text-foreground/70">
          <button onClick={() => scrollTo("about")} className="hover:text-foreground transition-colors">About</button>
          <button onClick={() => scrollTo("programs")} className="hover:text-foreground transition-colors">Programs</button>
          <button onClick={() => scrollTo("facilities")} className="hover:text-foreground transition-colors">Facilities</button>
        </div>
        <Button onClick={() => scrollTo("contact")} variant="outline" className="hidden md:flex rounded-none border-foreground/20 text-foreground uppercase tracking-widest hover:bg-foreground hover:text-background h-12 px-8">
          Join Now
        </Button>
      </div>
    </nav>
  );
}
