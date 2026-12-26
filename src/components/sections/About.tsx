import { motion } from "framer-motion";
import { gym } from "@/lib/gym";

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-b border-white/10 bg-background py-20 sm:scroll-mt-20 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto grid max-w-6xl gap-7 md:grid-cols-2 md:items-center md:gap-16"
        >
          <h2 className="font-display text-5xl font-bold uppercase leading-[1.02] tracking-tight md:text-7xl">
            Your gym in<br /><span className="text-brand">{gym.neighborhood}.</span>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-foreground/75 sm:text-xl">
            {gym.name} brings free weights, strength machines and cardio equipment together on Beltarodi Road. Train at your own pace or ask a coach for help building a routine around your goals.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
