export interface PastProject {
  id: string;
  title: string;
  location: string;
  year: string;
  scope: string;
  summary: string;
  coverImage: string;
  gallery: string[];
  published?: boolean;
}

export const SAMPLE_PAST_PROJECTS: PastProject[] = [
  {
    id: "fernridge-colonial",
    title: "Fernridge Colonial Restoration",
    location: "West Hartford, CT",
    year: "2025",
    scope: "Full Gut & Structural Addition",
    summary:
      "Acquired after severe fire damage and rebuilt from the foundation up with a re-engineered open-concept kitchen, custom millwork, and high-efficiency mechanicals.",
    coverImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    ],
    published: true,
  },
  {
    id: "myers-park-craftsman",
    title: "Myers Park Craftsman",
    location: "Charlotte, NC",
    year: "2024",
    scope: "Architectural Repositioning",
    summary:
      "Transformed a dated 1930s bungalow into a modern four-bedroom residence while preserving original porch proportions and introducing rift-cut oak cabinetry.",
    coverImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    ],
    published: true,
  },
  {
    id: "elizabeth-park-tudor",
    title: "Elizabeth Park Tudor",
    location: "West Hartford, CT",
    year: "2024",
    scope: "Interior & Envelope Renewal",
    summary:
      "Restored exterior masonry and slate detailing alongside a complete interior reconfiguration featuring radiant stone baths and bespoke brass hardware.",
    coverImage:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80",
    ],
    published: true,
  },
  {
    id: "dilworth-rowhouse",
    title: "Dilworth Corner Residence",
    location: "Charlotte, NC",
    year: "2023",
    scope: "Ground-Up Infill",
    summary:
      "Designed and delivered an energy-efficient infill residence with steel-framed fenestration, private courtyard hardscaping, and durable commercial-grade finishes.",
    coverImage:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1200&q=80",
    ],
    published: true,
  },
  {
    id: "blue-back-georgian",
    title: "Blue Back Georgian",
    location: "West Hartford, CT",
    year: "2023",
    scope: "Multi-Phase Rehabilitation",
    summary:
      "Stabilized settling foundation piers, replaced all MEP infrastructure, and delivered a timeless neutral palette tailored for long-term family living.",
    coverImage:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752734-2a0cd66c42f3?auto=format&fit=crop&w=1200&q=80",
    ],
    published: true,
  },
  {
    id: "plaza-midwood-modern",
    title: "Plaza Midwood Modern",
    location: "Charlotte, NC",
    year: "2022",
    scope: "Complete Structural Rebuild",
    summary:
      "Converted an underutilized corner lot into a high-performing residential asset with vaulted living spaces, custom steel railings, and low-maintenance exterior cladding.",
    coverImage:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    ],
    published: true,
  },
];
