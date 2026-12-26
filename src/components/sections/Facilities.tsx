import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { gym, gymPhotos } from "@/lib/gym";

const areas = [
  { src: gymPhotos.strength, title: "Strength area", alt: "Dumbbell racks and benches at Fitness Club Gym", width: 1100, height: 825 },
  { src: gymPhotos.cardio, title: "Cardio floor", alt: "Treadmills and cardio equipment at Fitness Club Gym", width: 720, height: 476 },
];

export function Facilities() {
  return (
    <section id="facilities" className="scroll-mt-16 border-b border-white/10 bg-background py-20 sm:scroll-mt-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-5xl font-bold uppercase tracking-tight md:text-7xl">Inside the gym</h2>
          <p className="max-w-sm text-sm leading-relaxed text-foreground/70 sm:text-base">
            Free weights, cardio machines, air conditioning and on-site parking.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {areas.map(({ src, title, alt, width, height }) => (
            <motion.figure
              key={title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative isolate aspect-[4/3] overflow-hidden border border-white/10 bg-card"
            >
              <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="absolute inset-0 -z-20 size-full object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              <figcaption className="absolute bottom-0 p-5 font-display text-2xl font-bold uppercase tracking-wide sm:p-7 sm:text-3xl">{title}</figcaption>
            </motion.figure>
          ))}
        </div>
        <a href={gym.photoSourceUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-foreground/65 underline decoration-white/30 underline-offset-4 hover:text-brand">
          Photos from FITPASS <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
