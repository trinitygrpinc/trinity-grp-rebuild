export type StageTag = "Finished" | "Upscaling" | "Construction" | "Floor Plan";

export type Status = "sale" | "rent";

export type MarketArea = "CT Area" | "NC Area";

export type PropertyImage = {
  url: string;
  alt: string;
  stage: StageTag;
};

export type PropertyListing = {
  id: string;
  title: string;
  neighborhood: string;
  description: string;
  price: string | null;
  beds: string;
  baths: string;
  sqFt: string;
  marketArea: MarketArea;
  status: Status;
  images: PropertyImage[];
  published: boolean;
};

/**
 * Inline SVG placeholder used as the onError fallback for listing images.
 * This is a minimal architectural silhouette that matches our design language.
 */
export const FALLBACK_ARCHITECTURAL_SVG =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 40" fill="none" stroke-width="1.5"><rect width="64" height="40" rx="2" fill="#1E2C26"/><path d="M8 32h48v8H8z" stroke="#F3EFE8"/><path d="M8 8h48v24H8z" stroke="#F3EFE8"/><path d="M10 12h44" stroke="#E59A70"/><path d="M10 20h44" stroke="#E59A70"/></svg>`
  );

function makeImages(urls: [string, string, string, string], alts: [string, string, string, string]): PropertyImage[] {
  const stages: StageTag[] = ["Finished", "Upscaling", "Construction", "Floor Plan"];
  return urls.map((url, i) => ({ url, alt: alts[i], stage: stages[i] }));
}

export const COLLAGE_PHOTOS: string[] = [
  "https://picsum.photos/seed/25/640/480",
  "https://picsum.photos/seed/26/640/480",
  "https://picsum.photos/seed/27/640/480",
  "https://picsum.photos/seed/28/640/480",
];

export const SAMPLE_LISTINGS: PropertyListing[] = [
  {
    id: "prop-01",
    neighborhood: "West Hartford, CT",
    title: "Modern Farmhouse in West Hartford",
    description: "A beautifully restored farmhouse featuring original hardwood floors, a chef's kitchen, and four bedrooms.",
    price: "$750,000",
    beds: "4",
    baths: "3",
    sqFt: "2,900",
    marketArea: "CT Area",
    status: "sale",
    images: makeImages(
      ["https://picsum.photos/seed/1/640/480", "https://picsum.photos/seed/2/640/480", "https://picsum.photos/seed/3/640/480", "https://picsum.photos/seed/4/640/480"],
      ["Exterior at dusk", "Chef's kitchen detail", "Modern living room", "Floor plan overview"]
    ),
    published: true,
  },
  {
    id: "prop-02",
    neighborhood: "West Hartford, CT",
    title: "Victorian Estate West Hartford",
    description: "A meticulously restored Victorian estate with period details and modern amenities.",
    price: "$1,250,000",
    beds: "4",
    baths: "4",
    sqFt: "3,400",
    marketArea: "CT Area",
    status: "sale",
    images: makeImages(
      ["https://picsum.photos/seed/5/640/480", "https://picsum.photos/seed/6/640/480", "https://picsum.photos/seed/7/640/480", "https://picsum.photos/seed/8/640/480"],
      ["Victorian facade", "Grand parlor", "Kitchen detail", "Bedroom interior"]
    ),
    published: true,
  },
  {
    id: "prop-03",
    neighborhood: "Charlotte, NC",
    title: "Contemporary House in Charlotte",
    description: "A sleek contemporary residence with open-concept living and city views.",
    price: "$980,000",
    beds: "4",
    baths: "3",
    sqFt: "2,700",
    marketArea: "NC Area",
    status: "sale",
    images: makeImages(
      ["https://picsum.photos/seed/9/640/480", "https://picsum.photos/seed/10/640/480", "https://picsum.photos/seed/11/640/480", "https://picsum.photos/seed/12/640/480"],
      ["Contemporary exterior", "Open-concept living room", "Minimalist kitchen", "Architectural detail"]
    ),
    published: true,
  },
  {
    id: "prop-04",
    neighborhood: "West Hartford, CT",
    title: "West Hartford Rental - Modern Farmhouse",
    description: "Spacious modern farmhouse available for lease, freshly renovated.",
    price: "$3,200",
    beds: "4",
    baths: "3",
    sqFt: "2,900",
    marketArea: "CT Area",
    status: "rent",
    images: makeImages(
      ["https://picsum.photos/seed/13/640/480", "https://picsum.photos/seed/14/640/480", "https://picsum.photos/seed/15/640/480", "https://picsum.photos/seed/16/640/480"],
      ["Exterior daylight", "Living room interior", "Kitchen view", "Bathroom vanity"]
    ),
    published: true,
  },
  {
    id: "prop-05",
    neighborhood: "Charlotte, NC",
    title: "Charlotte Rental - Victorian Townhome",
    description: "Charming Victorian townhome in the heart of Charlotte, NC.",
    price: "$2,800",
    beds: "3",
    baths: "2",
    sqFt: "1,950",
    marketArea: "NC Area",
    status: "rent",
    images: makeImages(
      ["https://picsum.photos/seed/17/640/480", "https://picsum.photos/seed/18/640/480", "https://picsum.photos/seed/19/640/480", "https://picsum.photos/seed/20/640/480"],
      ["Victorian facade", "Parlor interior", "Dining area", "Master bedroom"]
    ),
    published: true,
  },
  {
    id: "prop-06",
    neighborhood: "West Hartford, CT",
    title: "West Hartford Rental - Contemporary",
    description: "Bright contemporary rental with modern finishes and city access.",
    price: "$2,600",
    beds: "3",
    baths: "2",
    sqFt: "1,650",
    marketArea: "CT Area",
    status: "rent",
    images: makeImages(
      ["https://picsum.photos/seed/21/640/480", "https://picsum.photos/seed/22/640/480", "https://picsum.photos/seed/23/640/480", "https://picsum.photos/seed/24/640/480"],
      ["Architectural detail", "Exterior daylight", "Living room interior", "Kitchen view"]
    ),
    published: true,
  },
];