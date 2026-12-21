export interface ReelSlide {
  id: string;
  stageNumber: string;
  label: string;
  title: string;
  caption: string;
  imageUrl: string;
  durationMs: number;
}

export const REEL_STAGE_DURATION_MS = 1000;
export const REEL_TOTAL_DURATION_MS = 8000;

export const REEL_SLIDES: ReelSlide[] = [
  {
    id: "assess",
    stageNumber: "01",
    label: "ASSESS",
    title: "Structural & Site Assessment",
    caption: "Evaluating distressed framing, foundation integrity, and neighborhood upside.",
    imageUrl: "/images/reel/02-fire-exterior.jpg",
    durationMs: REEL_STAGE_DURATION_MS,
  },
  {
    id: "blueprint",
    stageNumber: "02",
    label: "BLUEPRINT",
    title: "Architectural Planning",
    caption: "Re-engineering floor plans for modern sightlines, daylight, and code compliance.",
    imageUrl: "/images/reel/blueprint.jpg",
    durationMs: REEL_STAGE_DURATION_MS,
  },
  {
    id: "gut",
    stageNumber: "03",
    label: "GUT",
    title: "Selective Demolition",
    caption: "Stripping compromised finishes down to clean structural bones.",
    imageUrl: "/images/reel/03-charred-stairs.jpg",
    durationMs: REEL_STAGE_DURATION_MS,
  },
  {
    id: "framing",
    stageNumber: "04",
    label: "FRAMING",
    title: "Structural Framing & Excavation",
    caption: "New load-bearing beams, subfloors, and exterior grade stabilization.",
    imageUrl: "/images/reel/04-trench-crew.jpg",
    durationMs: REEL_STAGE_DURATION_MS,
  },
  {
    id: "utilities",
    stageNumber: "05",
    label: "UTILITIES",
    title: "MEP & Rough-In Systems",
    caption: "Upgrading electrical panels, PEX plumbing, and high-efficiency HVAC.",
    imageUrl: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1400&q=80",
    durationMs: REEL_STAGE_DURATION_MS,
  },
  {
    id: "finish",
    stageNumber: "06",
    label: "FINISH",
    title: "Millwork & Stone Surfaces",
    caption: "Custom cabinetry, quartz countertops, and architectural tile installation.",
    imageUrl: "/images/reel/05-finished-bath.jpg",
    durationMs: REEL_STAGE_DURATION_MS,
  },
  {
    id: "craftsmanship",
    stageNumber: "07",
    label: "CRAFTSMANSHIP",
    title: "Interior Detailing",
    caption: "Precision trim, lighting calibration, and warm natural-wood finishes.",
    imageUrl: "/images/reel/06-finished-kitchen.jpg",
    durationMs: REEL_STAGE_DURATION_MS,
  },
  {
    id: "deliver",
    stageNumber: "08",
    label: "DELIVER",
    title: "Turnkey Delivery",
    caption: "Restored residential asset ready for immediate occupancy and long-term value.",
    imageUrl: "/images/reel/07-completed-exterior.jpg",
    durationMs: REEL_STAGE_DURATION_MS,
  },
];
