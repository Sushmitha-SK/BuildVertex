
"use client";

import React from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { benefits, tags } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;


function BenefitItem({
  title,
  description,
  icon: Icon,
  progress,
  range,
  disableMotion,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
  progress: MotionValue<number>;
  range: [number, number];
  disableMotion: boolean;
}) {
  const [start, end] = range;

  const opacity = useTransform(
    progress,
    [start, start + 0.12, end - 0.12, end],
    [0.55, 1, 1, 0.7]
  );

  return (
    <motion.div
      style={disableMotion ? undefined : { opacity }}
      className="flex gap-6"
    >
      <div className="relative shrink-0 w-10 h-10 rounded-lg overflow-hidden border border-secondary bg-secondary/40">
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon
            className="w-5 h-5 text-primary"
            strokeWidth={2.5}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-secondary-foreground font-onest text-[20px] md:text-[24px] font-semibold leading-6.5 md:leading-7.5 tracking-[-0.6px] md:tracking-[-0.8px]">
          {title}
        </h3>

        <p className="text-secondary-foreground font-sans text-base md:text-[18px] font-normal leading-6 md:leading-7 opacity-80">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
/** A single marker on the vertical rail, lit up as scroll passes its item. */
function TrackDot({
  progress,
  at,
}: {
  progress: MotionValue<number>;
  at: number;
}) {
  const scale = useTransform(progress, [at - 0.06, at, at + 0.06], [1, 1.6, 1], {
    clamp: true,
  });
  const opacity = useTransform(progress, [at - 0.08, at - 0.02], [0.35, 1], {
    clamp: true,
  });

  return (
    <motion.span
      style={{ top: `${at * 100}%`, scale, opacity }}
      className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.75 h-1.75 rounded-full bg-primary"
      aria-hidden
    />
  );
}

export default function WhyChooseUs({ className }: { className?: string }) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const listRef = React.useRef<HTMLDivElement>(null);

  const [isLargeScreen, setIsLargeScreen] = React.useState(false);
  const [trackDistance, setTrackDistance] = React.useState(0);

  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsLargeScreen(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    if (!listRef.current || !viewportRef.current) return;

    const measure = () => {
      const contentHeight = listRef.current?.scrollHeight ?? 0;
      const viewportHeight = viewportRef.current?.clientHeight ?? 0;
      setTrackDistance(Math.max(contentHeight - viewportHeight, 0));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(listRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 30,
    mass: 0.5,
    restDelta: 0.001,
  });

  const yTranslate = useTransform(smoothProgress, [0, 1], [0, -trackDistance]);
  const y = isLargeScreen && !reduceMotion ? yTranslate : 0;

  const trackHeight = isLargeScreen
    ? `calc(100vh + ${trackDistance}px)`
    : undefined;

  const introVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
  };
  const introItem = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  const disableMotion = !isLargeScreen || !!reduceMotion;

  return (
    <section
      className={cn(
        "w-full bg-background py-16 md:py-24 lg:py-30 flex justify-center",
        className
      )}
    >
      <div className="w-full max-w-360 px-6 lg:px-24">
        <div className="w-full max-w-312 mx-auto">
          <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-12 justify-between">
            <motion.div
              variants={introVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="w-full lg:max-w-155.5 flex flex-col items-start lg:sticky lg:top-30 self-start"
            >
              <motion.div variants={introItem} className="flex items-center gap-3 mb-6 px-1">
   

                <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
                  Why BuildVertex
                </span>
              </motion.div>

              <motion.h2
                variants={introItem}
                className="text-secondary-foreground font-onest text-[32px] sm:text-[42px] md:text-[52px] font-semibold leading-9.5 sm:leading-12 md:leading-14.5 tracking-[-1.2px] md:tracking-[-1.8px] mb-3"
              >
                Build with confidence using reliable construction expertise
              </motion.h2>

              <motion.p
                variants={introItem}
                className="text-secondary-foreground font-sans text-lg md:text-[20px] font-normal leading-6 md:leading-7.5 opacity-80 mb-16 max-w-140"
              >
                From groundbreaking to final walkthrough, BuildVertex delivers the craftsmanship, safety, and precision your project deserves.
              </motion.p>

              <motion.div variants={introItem} className="flex flex-wrap gap-3">
                {tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="px-6 py-3 border border-secondary-foreground/10 rounded-full text-secondary-foreground font-sans text-[16px] md:text-[18px] font-normal"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            <div
              ref={containerRef}
              style={{ height: trackHeight }}
              className="flex-1 lg:max-w-144.5 flex items-start pr-0 h-auto relative w-full"
            >
              <div
                ref={viewportRef}
                className="lg:sticky lg:top-30 lg:h-200 h-auto flex items-start w-full lg:overflow-hidden overflow-visible"
              >
                <div className="hidden lg:block absolute top-0 left-0 w-full h-24 bg-linear-to-b from-background via-background/95 to-transparent z-10 pointer-events-none" />
                <div className="hidden lg:block absolute bottom-0 left-0 w-full h-24 bg-linear-to-t from-background via-background/95 to-transparent z-10 pointer-events-none" />

                <div
                  aria-hidden
                  className="hidden lg:flex flex-col items-center mr-10 xl:mr-12 relative w-0.5 bg-primary/10 self-stretch"
                >
                  <motion.div
                    style={{
                      scaleY: reduceMotion ? 1 : smoothProgress,
                      originY: 0,
                    }}
                    className="w-full bg-primary/60 absolute top-0 left-0 h-full"
                  />
                </div>

                <motion.div
                  ref={listRef}
                  style={{ y }}
                  className="w-full lg:w-128.5 flex flex-col gap-10 md:gap-12 lg:gap-16 lg:pt-28 lg:pb-40 pt-0 pb-0"
                >
                  {benefits.map(
                    (
                      benefit: { title: string; description: string; icon: LucideIcon },
                      idx: number
                    ) => {
                      const start = idx / benefits.length;
                      const end = Math.min(start + 1.4 / benefits.length, 1);
                      return (
                        <BenefitItem
                          key={benefit.title}
                          title={benefit.title}
                          description={benefit.description}
                          icon={benefit.icon}
                          progress={smoothProgress}
                          range={[start, end]}
                          disableMotion={disableMotion}
                        />
                      );
                    }
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}