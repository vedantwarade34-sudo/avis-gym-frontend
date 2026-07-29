import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-32 md:py-48 bg-background border-b border-white/5">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-12 text-foreground">
              Your goals.<br />
              <span className="text-foreground/40">Our mission.</span>
            </h2>
            <div className="space-y-8 text-xl md:text-3xl font-medium leading-tight text-foreground/80">
              <p>
                AVIS Fitness Studio is built for everyone — whether you're here to burn calories, build strength, find balance, or just feel alive again. Every class, every session, every rep is designed around you.
              </p>
              <p>
                From high-energy Zumba and Kickboxing to focused Yoga and personal nutrition plans — we bring expertise, energy, and results under one roof. Your transformation starts the moment you walk in.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
