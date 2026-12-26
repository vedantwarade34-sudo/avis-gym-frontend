import { Activity, Dumbbell, Flame, HandFist, UserRoundCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";

const programs = [
  { title: "Strength Training", icon: Dumbbell, description: "Build strength with free weights and resistance machines." },
  { title: "Cardio", icon: Activity, description: "Work on your stamina with treadmills, bikes and elliptical machines." },
  { title: "Personal Training", icon: UserRoundCheck, description: "Get one-on-one guidance on exercise technique and building your routine." },
  { title: "CrossFit", icon: Zap, description: "Build strength and conditioning with varied workouts that combine lifting, bodyweight exercises and cardio." },
  { title: "HIIT", icon: Flame, description: "Alternate short bursts of high-effort exercise with recovery periods to build stamina." },
  { title: "Kickboxing", icon: HandFist, description: "Practice punches, kicks and footwork in a full-body workout." },
];

export function Programs() {
  return (
    <section id="programs" className="scroll-mt-16 border-b border-white/10 bg-background py-20 sm:scroll-mt-20 md:py-28">
      <div className="container mx-auto px-6">
        <h2 className="mb-10 font-display text-5xl font-bold uppercase tracking-tight md:mb-14 md:text-7xl">Programs</h2>
        <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {programs.map(({ title, icon: Icon, description }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="border-t border-white/20 pt-6"
            >
              <div className="mb-3 flex items-center gap-3">
                <Icon aria-hidden="true" className="size-6 text-brand" />
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">{title}</h3>
              </div>
              <p className="max-w-md text-base leading-relaxed text-foreground/70">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
