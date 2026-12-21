"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PastProject, SAMPLE_PAST_PROJECTS } from "../lib/pastProjects";

interface PastProjectsSectionProps {
  projects?: PastProject[];
}

export default function PastProjectsSection({
  projects = SAMPLE_PAST_PROJECTS,
}: PastProjectsSectionProps) {
  const visibleProjects = projects.filter((p) => p.published !== false).slice(0, 6);
  const [selectedProject, setSelectedProject] = useState<PastProject | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const count = visibleProjects.length;

  const gridClassName =
    count === 1
      ? "grid grid-cols-1 gap-6"
      : count === 2 || count === 4
        ? "grid grid-cols-1 gap-6 md:grid-cols-2"
        : count === 5
          ? "grid grid-cols-1 gap-6 md:grid-cols-6"
          : "grid grid-cols-1 gap-6 md:grid-cols-3";

  const openProject = (project: PastProject) => {
    setSelectedProject(project);
    setActiveImageIndex(0);
  };

  const closeProject = () => {
    setSelectedProject(null);
    setActiveImageIndex(0);
  };

  const handlePrevImage = () => {
    if (!selectedProject) return;
    setActiveImageIndex((prev) =>
      prev === 0 ? selectedProject.gallery.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    if (!selectedProject) return;
    setActiveImageIndex((prev) =>
      prev === selectedProject.gallery.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="past-projects"
      className="border-t border-[#24322C]/20 bg-[#F3EFE8] px-6 py-20 text-[#111916] md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-[#8F4A27]">
              Selected Track Record
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#111916] md:text-5xl">
              Past Projects
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-[#535D58]">
            Completed residential acquisitions, structural rehabilitations, and ground-up
            deliveries across Connecticut and North Carolina.
          </p>
        </div>

        <div className={gridClassName}>
          {visibleProjects.map((project, idx) => {
            const fiveGridSpan =
              count === 5
                ? idx < 2
                  ? "md:col-span-3"
                  : "md:col-span-2"
                : "";

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => openProject(project)}
                className={`group flex flex-col overflow-hidden border border-[#24322C]/25 bg-[#F3EFE8] text-left transition-colors hover:border-[#8F4A27] ${fiveGridSpan}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111916]">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F4A27]">
                      <span>{project.location}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#111916]">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-sans text-xs uppercase tracking-[0.14em] text-[#535D58]">
                      {project.scope}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Solid-Surface Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0E0D]/85 p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={closeProject}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#24322C] bg-[#111916] text-[#F3EFE8]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeProject}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center border border-[#24322C] bg-[#0B0E0D] text-[#F3EFE8] transition-colors hover:border-[#B86B43] hover:text-[#D88B63]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Gallery */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#24322C] bg-[#0B0E0D]">
              <img
                src={selectedProject.gallery[activeImageIndex] ?? selectedProject.coverImage}
                alt={`${selectedProject.title} view ${activeImageIndex + 1}`}
                className="h-full w-full object-cover"
              />

              <button
                type="button"
                onClick={handlePrevImage}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-[#24322C] bg-[#0B0E0D] text-[#F3EFE8] transition-colors hover:border-[#B86B43] hover:text-[#D88B63]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNextImage}
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-[#24322C] bg-[#0B0E0D] text-[#F3EFE8] transition-colors hover:border-[#B86B43] hover:text-[#D88B63]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* 4 Thumbnails */}
            <div className="grid grid-cols-4 gap-2 border-b border-[#24322C] bg-[#0B0E0D] p-3">
              {selectedProject.gallery.slice(0, 4).map((imgUrl, idx) => (
                <button
                  key={`${selectedProject.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative aspect-[16/10] overflow-hidden border transition-colors ${
                    idx === activeImageIndex
                      ? "border-[#B86B43]"
                      : "border-[#24322C] opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${selectedProject.title} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Project Metadata & Single Summary */}
            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#D88B63]">
                <span>{selectedProject.scope}</span>
                <span className="h-3 w-px bg-[#24322C]" />
                <span className="text-[#A9B2AC]">{selectedProject.location}</span>
                <span className="h-3 w-px bg-[#24322C]" />
                <span className="text-[#A9B2AC]">{selectedProject.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-serif text-3xl font-medium text-[#F3EFE8] md:text-4xl"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 font-sans text-base leading-relaxed text-[#A9B2AC]">
                {selectedProject.summary}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
