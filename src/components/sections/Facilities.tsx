import { motion } from "framer-motion";

const images = [
  { src: "/images/facility-1.png", alt: "Power cage and weight training area", className: "col-span-1 md:col-span-2 aspect-video" },
  { src: "/images/facility-2.png", alt: "Cardio zone with treadmills", className: "col-span-1 aspect-square" },
  { src: "/images/facility-3.png", alt: "Strength machines and free weights", className: "col-span-1 aspect-square md:aspect-[4/3] md:mt-[-25%]" }
];

export function Facilities() {
  return (
    <section id="facilities" className="py-32 bg-background border-b border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter text-foreground leading-none">
            The<br />Armory
          </h2>
          <p className="text-foreground/60 uppercase tracking-widest max-w-sm text-sm">
            A fully equipped studio with free weights, cardio machines, functional training rigs, and dedicated class spaces.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className={`relative overflow-hidden ${img.className}`}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover grayscale contrast-125" 
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
