import { useReducedMotion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { gymPhotoBaseUrl } from "@/lib/gym";

const photos = [
  { file: "strength-room.webp", title: "Strength floor", alt: "Dumbbell racks and mirrors along the strength floor", width: 294, height: 220 },
  { file: "training-machines.webp", title: "Training machines", alt: "Yellow and black strength machines on the workout floor", width: 294, height: 220 },
  { file: "dumbbell-rack.webp", title: "Free weights", alt: "Free weights beside a mirrored wall and a motivational sign", width: 195, height: 244 },
  { file: "cable-training.webp", title: "Cable training", alt: "Gym member using a cable machine", width: 195, height: 196 },
  { file: "personal-training.webp", title: "Personal training", alt: "Trainer guiding a member through dumbbell curls", width: 243, height: 406 },
];

const arrowClass = "static inset-auto size-11 translate-y-0 rounded-none border-white/25 bg-card text-foreground hover:border-brand hover:bg-card hover:text-brand";

export function Facilities() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="facilities" className="scroll-mt-16 border-b border-white/10 bg-background py-20 sm:scroll-mt-20 md:py-28">
      <div className="container mx-auto px-6">
        <Carousel
          aria-label="Fitness Club Gym photos"
          tabIndex={0}
          opts={{ align: "start", loop: true, duration: reduceMotion ? 0 : 25 }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-12">
            <div>
              <h2 className="font-display text-5xl font-bold uppercase tracking-tight md:text-7xl">Inside the gym</h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/75 sm:text-base">
                Free weights, cardio machines, air conditioning and on-site parking.
              </p>
            </div>
            <div className="flex gap-2">
              <CarouselPrevious className={arrowClass} />
              <CarouselNext className={arrowClass} />
            </div>
          </div>
          <CarouselContent className="-ml-3 touch-pan-y sm:-ml-4">
            {photos.map(({ file, title, alt, width, height }, index) => (
              <CarouselItem key={file} aria-label={`${index + 1} of ${photos.length}`} className="pl-3 sm:basis-1/2 sm:pl-4 lg:basis-1/3">
                <figure className="overflow-hidden border border-white/10 bg-card">
                  <img
                    src={`${gymPhotoBaseUrl}${file}`}
                    alt={alt}
                    width={width}
                    height={height}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={`aspect-[4/3] w-full bg-black/40 ${width > height ? "object-cover" : "object-contain"}`}
                  />
                  <figcaption className="px-4 py-3 font-display text-lg font-bold uppercase tracking-wider sm:text-xl">{title}</figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
