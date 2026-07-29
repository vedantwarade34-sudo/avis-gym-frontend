import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  const scrollToContact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/80 z-10" />
        <img src="/images/hero-bg.png" alt="AVIS Fitness Studio Interior" className="w-full h-full object-cover grayscale" />
      </div>
      
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center justify-center mt-20">
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-display text-8xl md:text-[12rem] lg:text-[16rem] leading-none font-bold tracking-tighter uppercase mb-6 text-center"
          style={{ color: "#8DC63F" }}
        >
          AVIS
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="w-full max-w-2xl h-[1px] bg-foreground/20 mb-10"
        />
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="text-lg md:text-3xl tracking-[0.3em] uppercase text-foreground/80 mb-16 text-center"
        >
          Move. Sweat. Transform.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <Button 
            onClick={scrollToContact} 
            size="lg" 
            className="rounded-none bg-foreground text-background hover:bg-foreground/90 text-lg md:text-xl px-16 h-16 uppercase tracking-[0.2em] font-bold"
          >
            Start Training
          </Button>
          <p className="mt-6 text-xs uppercase tracking-[0.25em] text-foreground/40 text-center">
            Open Mon–Sat · 6:00 AM – 10:30 PM · Sunday Closed
          </p>
        </motion.div>
      </div>
    </section>
  );
}
