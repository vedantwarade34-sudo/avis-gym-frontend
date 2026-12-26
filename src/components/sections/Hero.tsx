import { ArrowDown, MapPin, MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { gym, gymPhotoBaseUrl } from "@/lib/gym";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative isolate flex min-h-[min(820px,100svh)] items-center justify-center overflow-hidden px-5 pb-20 pt-28 sm:px-6 sm:pt-32">
      <img
        src={`${gymPhotoBaseUrl}strength-room.webp`}
        alt=""
        fetchPriority="high"
        width="294"
        height="220"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[56%_center] saturate-[.72]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,10,.72),rgba(10,10,10,.53)_46%,rgba(10,10,10,.96))]" />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full text-center"
      >
        <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-foreground/90 sm:text-sm">
          <MapPin size={16} aria-hidden="true" className="text-brand" />
          {gym.neighborhood}, Nagpur
        </p>
        <h1 className="font-display text-[clamp(3.2rem,10.5vw,9rem)] font-bold uppercase leading-[.94] tracking-tighter">
          <span className="block">Fitness Club</span>
          <span className="text-brand">Gym</span>
        </h1>
        <p className="mx-auto mb-8 mt-6 max-w-xl text-sm font-medium text-foreground/85 sm:text-lg">
          Strength training, cardio and personal coaching in Manish Nagar.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 min-[480px]:flex-row">
          <Button asChild className="h-12 rounded-none bg-brand px-7 font-bold uppercase tracking-wider text-background hover:bg-brand/85">
            <a href={gym.whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" /> Ask about membership
            </a>
          </Button>
          <Button asChild variant="outline" className="h-12 rounded-none border-white/40 bg-black/35 px-7 font-bold uppercase tracking-wider text-foreground hover:bg-foreground hover:text-background">
            <a href="#facilities">Explore the gym <ArrowDown aria-hidden="true" /></a>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
