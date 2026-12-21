"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { REEL_SLIDES, REEL_STAGE_DURATION_MS } from "../data/reelSlides";
import ArchitecturalFallback from "./ArchitecturalFallback";

export default function TransformationReel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  const totalSlides = REEL_SLIDES.length;
  const currentSlide = REEL_SLIDES[activeIndex] ?? REEL_SLIDES[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, REEL_STAGE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isPlaying, totalSlides]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = x * 7;
    const rotateX = -y * 5;
    stage.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.01)`;

    if (sheenRef.current) {
      sheenRef.current.style.opacity = "1";
      sheenRef.current.style.background = `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(216, 139, 99, 0.16), transparent 55%)`;
    }
  };

  const handleMouseLeave = () => {
    if (stageRef.current) {
      stageRef.current.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  const handleReplay = () => {
    setActiveIndex(0);
    setIsPlaying(true);
  };

  const handleImageError = (id: string) => {
    setFailedSlides((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="transformations"
      className="border-t border-[#24322C] bg-[#111916] px-6 py-8 text-[#F3EFE8] md:py-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-[#D88B63]">
              THE TRINITY WAY
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#F3EFE8] md:text-5xl">
              Seeing Potential Where Others Walk Past
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex items-center gap-2 border border-[#24322C] bg-[#111916] px-4 py-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#F3EFE8] transition-colors hover:border-[#B86B43] hover:text-[#D88B63]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Play
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 border border-[#24322C] bg-[#111916] px-4 py-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#A9B2AC] transition-colors hover:border-[#B86B43] hover:text-[#F3EFE8]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Replay
            </button>
          </div>
        </div>

        {/* 3D Perspective Stage */}
        <div
          className="relative"
          style={{ perspective: "1200px" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            ref={stageRef}
            className="relative aspect-[16/9] max-h-[340px] md:max-h-[420px] w-full overflow-hidden border border-[#24322C] bg-[#0D1411] transition-transform duration-300 ease-out"
            style={{ transformStyle: "preserve-3d" }}
          >
            {REEL_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              const isFailed = Boolean(failedSlides[slide.id]);

              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-all duration-500 ease-out ${
                    isActive
                      ? "z-10 scale-100 opacity-100"
                      : "z-0 scale-[1.03] opacity-0 pointer-events-none"
                  }`}
                >
                  {isFailed ? (
                    <ArchitecturalFallback
                      stageNumber={slide.stageNumber}
                      label={slide.label}
                      title={slide.title}
                    />
                  ) : (
                    <img
                      src={slide.imageUrl}
                      alt={`${slide.stageNumber} ${slide.label}: ${slide.title}`}
                      onError={() => handleImageError(slide.id)}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(11,14,13,0.22) 0%, rgba(11,14,13,0.12) 45%, rgba(11,14,13,0.86) 100%)",
                    }}
                  />
                </div>
              );
            })}

            {/* Specular Sheen */}
            <div
              ref={sheenRef}
              className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
            />

            {/* Corner Reticles */}
            <div className="pointer-events-none absolute inset-4 z-20">
              <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-[#B86B43]/70" />
              <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-[#B86B43]/70" />
              <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[#B86B43]/70" />
              <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[#B86B43]/70" />
            </div>

            {/* Stage Badge & Caption */}
            <div className="absolute bottom-6 left-6 right-6 z-30 flex flex-col gap-2 md:bottom-8 md:left-8 md:right-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl border border-[#24322C] bg-[#111916] px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#D88B63]">
                    Stage {currentSlide.stageNumber} / 08
                  </span>
                  <span className="h-3 w-px bg-[#24322C]" />
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#A9B2AC]">
                    {currentSlide.label}
                  </span>
                </div>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#F3EFE8] md:text-3xl">
                  {currentSlide.title}
                </h3>
                <p className="mt-1 font-sans text-sm text-[#A9B2AC]">
                  {currentSlide.caption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 8-Segment Progress Bar */}
        <div
          className="mt-4 grid grid-cols-8 gap-2"
          role="tablist"
          aria-label="Transformation reel stages"
        >
          {REEL_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            const isCompleted = index < activeIndex;

            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Stage ${slide.stageNumber}: ${slide.label}`}
                onClick={() => {
                  setActiveIndex(index);
                  setIsPlaying(false);
                }}
                className="group flex flex-col gap-1.5 text-left"
              >
                <span
                  className={`block h-1 w-full transition-colors ${
                    isActive
                      ? "bg-[#B86B43]"
                      : isCompleted
                        ? "bg-[#D88B63]/60"
                        : "bg-[#24322C] group-hover:bg-[#A9B2AC]/50"
                  }`}
                />
                <span
                  className={`hidden font-sans text-[10px] font-semibold uppercase tracking-[0.16em] sm:block ${
                    isActive ? "text-[#D88B63]" : "text-[#A9B2AC]/70 group-hover:text-[#F3EFE8]"
                  }`}
                >
                  {slide.stageNumber} {slide.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
