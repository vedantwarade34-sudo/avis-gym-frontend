import { motion } from "framer-motion";

const trainers = [
  { name: "Vance", specialty: "Head Strength Coach", image: "/images/trainer-1.png" },
  { name: "Sloane", specialty: "Powerlifting Lead", image: "/images/trainer-2.png" },
  { name: "Kael", specialty: "Olympic Weightlifting", image: "/images/trainer-3.png" },
];

export function Trainers() {
  return (
    <section id="trainers" className="py-32 bg-background border-b border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter text-foreground mb-6">
            The Architects
          </h2>
          <p className="text-foreground/60 uppercase tracking-widest text-sm max-w-2xl mx-auto">
            Decades of iron under their belts. They will break your bad habits and rebuild you correctly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="group"
            >
              <div className="aspect-[3/4] overflow-hidden mb-6 relative bg-card">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <h3 className="font-display text-4xl font-bold uppercase tracking-tighter text-foreground mb-2">
                {trainer.name}
              </h3>
              <p className="text-foreground/50 uppercase tracking-widest text-xs font-semibold">
                {trainer.specialty}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
