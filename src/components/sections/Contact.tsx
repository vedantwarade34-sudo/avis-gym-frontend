import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useCreateLead } from "@/lib/api-client";

type FormData = {
  name: string;
  email: string;
  phone: string;
  program: string;
  message: string;
};

const PROGRAMS = [
  "HIIT",
  "Kickboxing",
  "CrossFit",
  "Zumba",
  "Personal Training",
  "Yoga Classes",
  "Weight Training",
  "Nutrition Consulting",
];

const inputClass =
  "w-full bg-transparent border-b border-white/20 pb-4 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-foreground transition-colors uppercase tracking-widest text-sm";

export function Contact() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: { name: "", email: "", phone: "", program: "", message: "" },
  });

  const { mutate, isPending } = useCreateLead({
    mutation: {
      onSuccess: () => {
        setSubmitted(true);
        reset();
        toast({
          title: "Request received.",
          description:
            "We'll be in touch within 24 hours. Come ready.",
        });
      },
      onError: () => {
        toast({
          title: "Submission failed.",
          description: "Something went wrong. Try again or email us directly.",
          variant: "destructive",
        });
      },
    },
  });

  const onSubmit = (data: FormData) => {
    mutate({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || undefined,
        program: data.program || undefined,
        message: data.message || undefined,
      },
    });
  };

  return (
    <section id="contact" className="py-16 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter text-foreground mb-12">
              Locate
            </h2>

            <div className="mb-10 w-full h-56 overflow-hidden border border-white/10">
              <iframe
                title="Avis Fitness Studio Location"
                src="https://maps.google.com/maps?q=Heera+Balaji+Tower,+Pragati+Society,+Plot+no.+7,+Rajiv+Nagar,+Somalwada,+Nagpur,+Maharashtra+440025&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.1)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="space-y-10">
              <div>
                <h4 className="uppercase tracking-widest text-sm font-bold text-foreground/40 mb-3">
                  Address
                </h4>
                <p className="text-2xl text-foreground font-medium">
                  Heera Balaji Tower
                  <br />
                  Pragati Society, Plot No. 7
                  <br />
                  Rajiv Nagar, Jai Prakash Nagar
                  <br />
                  Somalwada, Nagpur
                  <br />
                  Maharashtra 440025
                </p>
              </div>

              <div>
                <h4 className="uppercase tracking-widest text-sm font-bold text-foreground/40 mb-3">
                  Hours
                </h4>
                <p className="text-2xl text-foreground font-medium">
                  Mon–Sat: 06:00 AM — 10:30 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>

              <div>
                <h4 className="uppercase tracking-widest text-sm font-bold text-foreground/40 mb-3">
                  Contact
                </h4>
                <a
                  href="tel:+919322917821"
                  className="flex items-center gap-4 group w-fit"
                >
                  <span className="flex items-center justify-center w-10 h-10 border border-white/20 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                    </svg>
                  </span>
                  <span className="text-2xl text-foreground font-medium group-hover:text-foreground/70 transition-colors">
                    +91 93229 17821
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 bg-card border border-white/10 p-10 md:p-16 flex flex-col justify-center"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center py-8"
              >
                <p className="font-display text-4xl font-bold uppercase tracking-tighter text-foreground mb-4">
                  Request Sent.
                </p>
                <p className="text-foreground/60 text-lg mb-10">
                  We'll be in touch within 24 hours. Come ready.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="uppercase tracking-widest text-sm text-foreground/40 hover:text-foreground transition-colors underline underline-offset-4"
                >
                  Submit Another
                </button>
              </motion.div>
            ) : (
              <>
                <h3 className="font-display text-4xl font-bold uppercase tracking-tighter text-foreground mb-4">
                  Enlist Now
                </h3>
                <p className="text-foreground/50 mb-10 leading-relaxed">
                  We don't do trial passes or casual drop-ins. If you are
                  serious about your training, send us your details.
                </p>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  <div>
                    <input
                      {...register("name", { required: "Name is required" })}
                      type="text"
                      placeholder="FULL NAME *"
                      className={inputClass}
                      disabled={isPending}
                    />
                    {errors.name && (
                      <p className="mt-2 text-xs text-red-400 uppercase tracking-widest">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email",
                        },
                      })}
                      type="email"
                      placeholder="EMAIL ADDRESS *"
                      className={inputClass}
                      disabled={isPending}
                    />
                    {errors.email && (
                      <p className="mt-2 text-xs text-red-400 uppercase tracking-widest">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      {...register("phone")}
                      type="tel"
                      placeholder="PHONE NUMBER"
                      className={inputClass}
                      disabled={isPending}
                    />
                  </div>

                  <div>
                    <select
                      {...register("program")}
                      className={`${inputClass} appearance-none bg-transparent cursor-pointer`}
                      disabled={isPending}
                    >
                      <option value="" className="bg-black">
                        PROGRAM INTEREST
                      </option>
                      {PROGRAMS.map((p) => (
                        <option key={p} value={p} className="bg-black">
                          {p.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <textarea
                      {...register("message")}
                      placeholder="MESSAGE"
                      rows={3}
                      className={`${inputClass} resize-none`}
                      disabled={isPending}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isPending}
                    className="w-full rounded-none h-16 bg-foreground text-background hover:bg-foreground/90 uppercase tracking-[0.2em] font-bold text-lg mt-4 disabled:opacity-50"
                  >
                    {isPending ? "Sending..." : "Submit Request"}
                  </Button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
