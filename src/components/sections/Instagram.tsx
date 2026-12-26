import { ArrowUpRight, Instagram as InstagramIcon } from "lucide-react";
import { gym } from "@/lib/gym";

export function Instagram() {
  return (
    <section aria-label="Instagram" className="bg-card py-9">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-3">
          <InstagramIcon aria-hidden="true" className="size-6 shrink-0 text-brand" />
          <p className="break-all font-semibold">@{gym.instagramHandle}</p>
        </div>
        <a href={gym.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground/80 hover:text-brand">
          Follow on Instagram <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
