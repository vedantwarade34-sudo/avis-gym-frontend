import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Basic",
    price: "$95",
    period: "/mo",
    features: ["Open Gym Access", "Locker Room", "Free Chalk"],
    highlight: false
  },
  {
    name: "Elite",
    price: "$165",
    period: "/mo",
    features: ["Open Gym Access", "All Disciplines Classes", "1 PT Session/mo", "Priority Rack Booking"],
    highlight: true
  },
  {
    name: "Unlimited",
    price: "$250",
    period: "/mo",
    features: ["24/7 Access Key", "Unlimited Classes", "Weekly PT Session", "Nutrition Programming", "Recovery Zone"],
    highlight: false
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-32 bg-background border-b border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter text-foreground">
            Dues
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`p-10 border flex flex-col ${tier.highlight ? "border-foreground bg-foreground/5" : "border-white/10 bg-transparent"}`}
            >
              <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-foreground mb-4">
                {tier.name}
              </h3>
              <div className="flex items-baseline mb-8">
                <span className="font-display text-6xl font-bold text-foreground tracking-tighter">{tier.price}</span>
                <span className="text-foreground/50 ml-2 font-medium">{tier.period}</span>
              </div>
              <ul className="space-y-4 mb-12 flex-1">
                {tier.features.map(f => (
                  <li key={f} className="flex items-start text-foreground/80">
                    <span className="mr-3 text-foreground mt-1">―</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Button 
                variant={tier.highlight ? "default" : "outline"}
                className={`w-full rounded-none h-14 uppercase tracking-widest font-bold ${
                  tier.highlight 
                    ? "bg-foreground text-background hover:bg-foreground/90" 
                    : "border-foreground/20 text-foreground hover:bg-foreground hover:text-background"
                }`}
              >
                Select Tier
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
