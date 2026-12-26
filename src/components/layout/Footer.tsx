import { gym } from "@/lib/gym";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background py-10">
      <div className="container mx-auto flex flex-col items-center gap-5 px-6 text-center">
        <a href="#top" aria-label={`${gym.name} home`} className="font-display text-3xl font-bold tracking-tight text-brand">FCG<span className="text-foreground">.</span></a>
        <p className="text-sm text-foreground/70">{gym.name} · {gym.neighborhood}, Nagpur</p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-semibold uppercase tracking-wider text-foreground/75">
          <a href={gym.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand">Instagram</a>
          <a href={gym.phoneUrl} className="hover:text-brand">Call the gym</a>
          <a href={gym.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand">Directions</a>
        </div>
        <p className="text-xs text-foreground/50">Website concept for the Manish Nagar branch.</p>
      </div>
    </footer>
  );
}
