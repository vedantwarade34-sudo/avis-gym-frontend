import { motion } from "framer-motion";

const programs = [
  {
    title: "HIIT",
    desc: "High-intensity interval training designed to push your limits, burn fat fast, and build explosive endurance.",
    num: "01"
  },
  {
    title: "Kickboxing",
    desc: "Combine martial arts technique with full-body cardio. Build power, agility, and confidence.",
    num: "02"
  },
  {
    title: "CrossFit",
    desc: "Functional movements at high intensity. Constantly varied workouts to build strength and conditioning.",
    num: "03"
  },
  {
    title: "Zumba",
    desc: "High-energy dance fitness that makes working out feel like a celebration. All levels welcome.",
    num: "04"
  },
  {
    title: "Personal Training",
    desc: "One-on-one sessions tailored to your goals. Expert guidance, bespoke programming, real results.",
    num: "05"
  },
  {
    title: "Yoga Classes",
    desc: "Build flexibility, strength, and mental clarity. Sessions for all levels from beginner to advanced.",
    num: "06"
  },
  {
    title: "Weight Training",
    desc: "Progressive resistance training to build muscle, increase strength, and transform your physique.",
    num: "07"
  },
  {
    title: "Nutrition Consulting",
    desc: "Personalised nutrition plans aligned with your fitness goals. Fuel your body the right way.",
    num: "08"
  }
];

export function Programs() {
  return (
    <section id="programs" className="py-32 bg-background border-b border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter text-foreground">
            Disciplines
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {programs.map((prog, i) => (
            <motion.div
              key={prog.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group border-t border-foreground/20 pt-8"
            >
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-foreground">
                  {prog.title}
                </h3>
                <span className="font-display text-2xl text-foreground/20 font-bold">{prog.num}</span>
              </div>
              <p className="text-foreground/70 text-lg leading-relaxed max-w-md">
                {prog.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
