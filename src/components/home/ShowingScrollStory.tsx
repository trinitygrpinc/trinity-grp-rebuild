"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, MotionValue, useReducedMotion } from "motion/react";
import Image from "next/image";
import PropertyIntakeSheet from "../PropertyIntakeSheet";

const chapters = [
  { id: 1, image: "/images/showing/showing-01-aerial.jpg", title: "Aerial View" },
  { id: 2, image: "/images/showing/showing-02-facade.jpg", title: "Facade" },
  { id: 3, image: "/images/showing/showing-03-living.jpg", title: "Living Room" },
  { id: 4, image: "/images/showing/showing-04-sightline.jpg", title: "Sightline" },
  { id: 5, image: "/images/showing/showing-05-dining-kitchen.jpg", title: "Dining & Kitchen" },
  { id: 6, image: "/images/showing/showing-06-island.jpg", title: "Island" },
  { id: 7, image: "/images/showing/showing-07-kitchen-detail.jpg", title: "Kitchen Detail" },
  { id: 8, image: "/images/showing/showing-08-site-plans.jpg", title: "Site Plans" },
];

function Chapter({
  chapter,
  index,
  total,
  scrollYProgress,
}: {
  chapter: typeof chapters[0];
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  const step = 1 / total;
  const start = index * step;
  const center = start + step / 2;
  const end = (index + 1) * step;

  // Continuous slow push-in zoom 1.0 -> 1.28 + slight lateral/vertical drift
  const scale = useTransform(
    scrollYProgress,
    [Math.max(0, start - step * 0.4), center, Math.min(1, end + step * 0.4)],
    [1.0, 1.14, 1.28]
  );

  // Overlap adjacent frame transitions wider (~0.06–0.08 of the scroll range)
  // The last frame stays fully visible (opacity 1) through scrollYProgress = 1.0
  const isLast = index === total - 1;
  const opacity = useTransform(
    scrollYProgress,
    index === 0
      ? [0, step * 0.9, step * 1.3]
      : [Math.max(0, start - step * 0.08), start, center, Math.min(1, end + step * 0.08)],
    index === 0
      ? [1, 1, isLast ? 1 : 0]
      : [0, 1, 1, isLast ? 1 : 0]
  );

  const x = useTransform(scrollYProgress, [start, end], ["0%", index % 2 === 0 ? "2%" : "-2%"]);
  const y = useTransform(scrollYProgress, [start, end], ["0%", index % 2 === 0 ? "-2%" : "2%"]);

  return (
    <motion.div
      style={{
        scale,
        opacity,
        x,
        y,
        willChange: "transform, opacity",
      }}
      className="absolute inset-0 w-screen h-screen overflow-hidden"
    >
      <div className="relative w-full h-full overflow-hidden">
        <Image
          src={chapter.image}
          alt={chapter.title}
          fill
          priority={index === 0}
          className="object-cover object-center w-full h-full"
          sizes="100vw"
        />
        {/* Edge vignette for contrast */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_60%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
        {/* Property Intake Sheet inside Frame 3 — compact floating card, centered */}
        {index === 2 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <PropertyIntakeSheet />
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function ShowingScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress: rawScrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scrollYProgress = useSpring(rawScrollYProgress, {
    stiffness: 65,
    damping: 24,
    mass: 0.4,
  });

  // Floating scroll-reactive display title for Frame 01
  const titleOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.12], ["0%", "-30%"]);
  const titleScale = useTransform(scrollYProgress, [0, 0.12], [1, 0.95]);

  if (shouldReduceMotion) {
    return (
      <div className="w-full py-12 px-6 bg-[#2d2522] flex flex-col gap-4 items-center">
        {chapters.map((chapter) => (
          <div key={chapter.id} className="relative w-full max-w-5xl h-screen rounded-none overflow-hidden">
            <Image
              src={chapter.image}
              alt={chapter.title}
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full h-[800vh]">
      <motion.div
        style={{ opacity: 1 }}
        className="fixed inset-0 w-screen h-screen overflow-hidden z-0 bg-black"
      >
        {chapters.map((chapter, i) => (
          <Chapter
            key={chapter.id}
            chapter={chapter}
            index={i}
            total={chapters.length}
            scrollYProgress={scrollYProgress}
          />
        ))}

        {/* Floating Scroll-Reactive Title over Frame 01 */}
        <motion.div
          style={{
            opacity: titleOpacity,
            y: titleY,
            scale: titleScale,
            willChange: "transform, opacity",
          }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none text-center px-6"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.68)_0%,rgba(0,0,0,0.32)_48%,rgba(0,0,0,0)_78%)] pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto space-y-4 pt-20">
            <span className="text-sm sm:text-base font-extrabold tracking-[0.22em] text-[#FF1744]" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.95), 0 0 2px rgba(0,0,0,0.9)" }}>
              TRINITY GROUP INC • REDEFINED LIVING
            </span>
            <h1 className="text-4xl md:text-7xl font-serif text-[#FFFFFF] tracking-tight" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.95), 0 0 2px rgba(0,0,0,0.9)" }}>
              Investing in Tomorrow
            </h1>
            <div className="flex flex-col items-center gap-3 pt-2">
              <p className="text-sm md:text-lg text-[#F3EFE8] font-light max-w-xl mx-auto" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.95), 0 0 2px rgba(0,0,0,0.9)" }}>
                We buy, build, transform—scroll to explore more.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Scroll Track with 8 transparent slots */}
        <div className="relative z-10 w-full h-full flex flex-col pointer-events-none">
          {chapters.map((_, i) => (
            <div key={i} className="w-full h-screen pointer-events-none" />
          ))}
        </div>
      </motion.div>
    </div>
  );
}