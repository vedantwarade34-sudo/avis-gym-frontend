import { motion } from "framer-motion";

const quotes = [
  {
    text: "No mirrors, no ego, no nonsense. Just the heavy iron and people who are serious about the work.",
    author: "Elena R."
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-background border-b border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-2xl md:text-3xl font-medium leading-snug text-foreground/90 italic mb-6">
            "{quotes[0].text}"
          </p>
          <p className="font-display font-bold uppercase tracking-widest text-foreground/40 text-sm">
            ― {quotes[0].author}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
