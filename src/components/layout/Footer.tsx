import { useRef } from "react";
import { useLocation } from "wouter";

export function Footer() {
  const [, navigate] = useLocation();
  const clickCount = useRef(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCopyrightClick = () => {
    clickCount.current += 1;
    if (clickTimer.current) clearTimeout(clickTimer.current);

    if (clickCount.current >= 3) {
      clickCount.current = 0;
      navigate("/admin");
      return;
    }

    clickTimer.current = setTimeout(() => {
      clickCount.current = 0;
    }, 600);
  };

  return (
    <footer className="py-12 border-t border-white/10 bg-background text-foreground/50 text-xs font-semibold tracking-widest uppercase">
      <div className="container mx-auto px-6 flex flex-col items-center gap-6 text-center">
        <span className="font-display font-bold text-2xl tracking-tighter" style={{ color: "#8DC63F" }}>AVIS.</span>
        <p className="text-foreground/30 text-xs tracking-widest normal-case">
          Heera Balaji Tower, Pragati Society, Plot No. 7, Rajiv Nagar, Somalwada, Nagpur — 440025
        </p>
        <div className="flex gap-8">
          <a href="https://www.instagram.com/avis_fitness_studio_somalwada" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Instagram</a>
          <a href="tel:+919322917821" className="hover:text-foreground transition-colors">+91 93229 17821</a>
        </div>
        <div
          onClick={handleCopyrightClick}
          className="cursor-default select-none text-foreground/30"
        >
          &copy; {new Date().getFullYear()} AVIS FITNESS STUDIO. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
