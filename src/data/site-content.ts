export interface RouteContent {
  route: string;
  sourceFound: boolean;
  sectionsBuilt: string;
  imagesWired: string;
  pendingText?: boolean;
}

export const ROUTE_PARITY_DATA: RouteContent[] = [
  {
    route: "/",
    sourceFound: true,
    sectionsBuilt: "Terracotta Banner, Split Hero, Expertise & Form, 2x2 Projects Grid, Split Footer",
    imagesWired: "hero-construction.jpg, portrait.jpg, banner-bg.jpg"
  },
  {
    route: "/portfolio",
    sourceFound: true,
    sectionsBuilt: "Portfolio Header, Diverse Assets Grid, Project Photos",
    imagesWired: "portfolio-1.jpg, portfolio-2.jpg, portfolio-3.jpg, portfolio-4.jpg"
  },
  {
    route: "/book-online",
    sourceFound: true,
    sectionsBuilt: "Booking Status Banner, Before & After Section",
    imagesWired: "hero-construction.jpg"
  },
  {
    route: "/blank",
    sourceFound: true,
    sectionsBuilt: "Privacy Policy Header & Legal Disclaimer",
    imagesWired: "None",
    pendingText: true
  },
  {
    route: "/blank-2",
    sourceFound: true,
    sectionsBuilt: "Terms & Conditions Header & Disclaimer",
    imagesWired: "None",
    pendingText: true
  },
  {
    route: "/blank-3",
    sourceFound: true,
    sectionsBuilt: "Refund Policy Header & Policy Text",
    imagesWired: "None",
    pendingText: true
  }
];
