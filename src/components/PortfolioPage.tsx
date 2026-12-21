"use client";

import { useState, useEffect, useCallback } from "react";
import { SAMPLE_LISTINGS, FALLBACK_ARCHITECTURAL_SVG, type PropertyListing, type PropertyImage } from "../lib/listings";

// ============= Types =============
type Filter = "All" | "CT Area" | "NC Area";

// ============= Helpers =============
function getSaleListings(filter: Filter) {
  if (filter === "All")
    return SAMPLE_LISTINGS.filter((l) => l.status === "sale" && l.published !== false);
  return SAMPLE_LISTINGS.filter(
    (l) => l.status === "sale" && l.marketArea === filter && l.published !== false
  );
}

function getRentListings(filter: Filter) {
  if (filter === "All")
    return SAMPLE_LISTINGS.filter((l) => l.status === "rent" && l.published !== false);
  return SAMPLE_LISTINGS.filter(
    (l) => l.status === "rent" && l.marketArea === filter && l.published !== false
  );
}

// ============= Market Pills =============
type PillProps = {
  label: string;
  selected: boolean;
  onSelect: () => void;
  variant: "sale" | "rent";
};
function MarketPill({ label, selected, onSelect, variant }: PillProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-selected={selected}
      className={[
        "rounded-full",
        "border",
        "px-4",
        "py-2",
        "text-xs",
        "font-semibold",
        "tracking-wide",
        "transition-colors",
        variant === "sale"
          ? selected
            ? "bg-[#C97346] text-white border-transparent"
            : "bg-[#111916] text-[#F3EFE8] border-[#24322C] hover:bg-[#E59A70]/70 hover:text-white"
          : selected
            ? "bg-[#8F4A27] text-white border-transparent"
            : "bg-[#F3EFE8] text-[#111916] border-[#111916]/15 hover:bg-[#8F4A27]/20 hover:text-[#111916]",
      ]
        .join(" ")
        .trim()}
    >
      {label}
    </button>
  );
}

// ============= Listing Card =============
function ListingCard({
  listing,
  total,
  onOpenModal,
  variant,
}: {
  listing: PropertyListing;
  total: number;
  onOpenModal: (listing: PropertyListing) => void;
  variant: "sale" | "rent";
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [timer, setTimer] = useState<NodeJS.Timeout | null>(null);

  // Auto-cycle slide on hover (1500ms interval)
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isHovering && !manualPaused) {
      setCurrentSlide(0);
      timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % listing.images.length);
      }, 1500);
    }
    setTimer(timer);
    return () => {
      if (timer) clearInterval(timer);
      setCurrentSlide(0);
    };
  }, [isHovering, manualPaused, listing.images.length]);

  const handlePrev = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setCurrentSlide((prev) => (prev - 1 + listing.images.length) % listing.images.length);
    },
    [listing]
  );

  const handleNext = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setCurrentSlide((prev) => (prev + 1) % listing.images.length);
    },
    [listing]
  );

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
    setManualPaused(false);
    if (timer) clearInterval(timer);
  }, [timer]);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
    setManualPaused(true);
    setCurrentSlide(0);
    if (timer) clearInterval(timer);
  }, [timer]);

  const handleCardClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onOpenModal(listing);
    },
    [listing, onOpenModal]
  );

  // Keyboard navigation for the card
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpenModal(listing);
      }
    },
    [listing, onOpenModal]
  );

  return (
    <div
      className={[
        "relative",
        "group",
        "cursor-pointer",
        "rounded-lg",
        variant === "sale" ? "bg-[#0D1411]" : "bg-[#FAF8F4]",
        variant === "sale" ? "border" : "",
        variant === "sale" ? "border-[#24322C]" : "border-[#111916]/15",
      ]
        .filter(Boolean)
        .join(" ")}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Image stack with hover transforms - 4 layers absolute inset-0 */}
      <div
        className="relative w-full aspect-[4/3] overflow-hidden rounded-lg"
        style={{
          transform: isHovering
            ? `scale-[1.08]`
            : "scale-100",
          transition: "transform 1300ms ease-out",
        }}
      >
        <div className="relative w-full h-full overflow-hidden">
          {listing.images.map((img, i) => (
            <img
              key={i}
              src={img.url}
              alt={img.alt}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1300ms] ease-out ${
                i === currentSlide ? "opacity-100" : "opacity-0"
              }`}
              style={{
                transform: isHovering
                  ? i === currentSlide
                    ? "translateX(0)"
                    : i % 2 === 0
                    ? "translateX(-1.5rem)"
                    : "translateX(1.5rem)"
                  : "translateX(0)",
              }}
              onError={(e) => {
                (e.target as HTMLImageElement).src = FALLBACK_ARCHITECTURAL_SVG;
              }}
            />
          ))}
        </div>
      </div>

      {/* Card body: Neighborhood + BRRRR stage row, serif title, price, 3-line summary */}
      <div className="relative z-10 px-3 py-2">
        {/* Neighborhood + BRRRR stage row - no inner highlight boxes, plain text with hairline accents */}
        <div className="flex items-baseline gap-1.5 text-xs tracking-wider uppercase">
          <span className={variant === "sale" ? "text-[#C97346]" : "text-[#8F4A27]"}>{listing.neighborhood}</span>
          {listing.status === "sale" && (
            <span className="text-[0.65rem] opacity-70 border-b border-current border-b-2 border-[#C97346] px-1"> {listing.images[currentSlide].stage} </span>
          )}
          {listing.status === "sale" && (
            <span className="ml-2 text-[0.6rem] tracking-widest opacity-60">BRRRR</span>
          )}
        </div>

        {/* Serif title */}
        <h3 className={[
          "font-serif text-xl font-normal line-clamp-3 -m-1 overflow-hidden",
          variant === "sale" ? "text-[#F3EFE8]" : "text-[#111916]",
        ].join(" ")}>
          {listing.title}
        </h3>

        {/* Price */}
        <p className={[
          "my-1",
          variant === "sale" ? "text-[1.2rem] font-semibold text-[#F3EFE8]" : "text-[1.1rem] font-medium text-[#111916]",
        ].join(" ")}>
          {listing.price}
        </p>
      </div>

      {/* 3-line summary with line clamp */}
      <p className={[
        variant === "sale" ? "text-[#535D58] text-sm" : "text-[#535D58] text-sm",
        "line-clamp-3 overflow-hidden my-2",
      ].join(" ")}>
        {listing.description}
      </p>

      {/* Footer bar: Beds/Baths/Sq Ft + VIEW PROPERTY → with hairline border, no inner highlight boxes */}
      <div
        className={[
          variant === "sale"
            ? "border-t border-[#111916]/20 pt-2"
            : "border-t border-[#111916]/10 pt-2",
        ].join(" ")}
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
          <div className="text-xs">
            <div>Beds: {listing.beds}</div>
            <div>Baths: {listing.baths}</div>
            <div>Sq Ft: {listing.sqFt}</div>
          </div>
          <a
            href="#"
            className={[
              "text-[0.65rem] tracking-widest underline",
              variant === "sale" ? "text-[#C97346]" : "text-[#8F4A27]",
            ].join(" ")}
          >
            VIEW PROPERTY →
          </a>
        </div>
      </div>
    </div>
  );
}

// ============= Property Modal =============
function PropertyModal({
  isOpen,
  onClose,
  listing,
}: {
  isOpen: boolean;
  onClose: () => void;
  listing: PropertyListing;
}) {
  const [currentImage, setCurrentImage] = useState(0);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        setCurrentImage((prev) => (prev - 1 + listing.images.length) % listing.images.length);
      } else if (e.key === "ArrowRight") {
        setCurrentImage((prev) => (prev + 1) % listing.images.length);
      }
    },
    [onClose, listing]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 items-center justify-center bg-black/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-hidden={!isOpen}
    >
      <div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      >
        <div
          className="bg-[#111916] rounded-2xl p-8 max-w-2xl w-full mx-auto relative"
          style={{
            width: "calc(10 * var(--font-sans) / 16)",
          }}
        >
          {/* Main gallery - 16:10 aspect ratio */}
          <div className="relative w-full h-[calc(5rem*16/10)] mb-6 overflow-hidden rounded-lg">
            <img
              key={currentImage}
              src={listing.images[currentImage].url}
              alt={listing.images[currentImage].alt}
              className="object-cover w-full h-full transition-transform duration-1500"
              style={{
                transform: `scale(${1 / (currentImage + 1) * 0.9 + 0.1})`,
              }}
              onError={(e) => {
                (e.target as HTMLImageElement).src = FALLBACK_ARCHITECTURAL_SVG;
              }}
            />
            {/* prev/next buttons for main gallery */}
            <button
              type="button"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#111916]/70 rounded-full p-2 text-[#F3EFE8] hover:bg-[#111916] transition-colors z-30"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImage((prev) => (prev - 1 + listing.images.length) % listing.images.length);
              }}
              aria-label="Previous image"
            >
              ←
            </button>
            <button
              type="button"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#111916]/70 rounded-full p-2 text-[#F3EFE8] hover:bg-[#111916] transition-colors z-30"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImage((prev) => (prev + 1) % listing.images.length);
              }}
              aria-label="Next image"
            >
              →
            </button>
          </div>

          {/* Thumbnail grid - 4 thumbnails */}
          <div className="grid grid-cols-4 gap-2 justify-center">
            {listing.images.map((img, i) => (
              <img
                key={i}
                src={img.url}
                alt={img.alt}
                className={
                  "cursor-pointer rounded-sm hover:opacity-90 transition-opacity border-2 " +
                  (currentImage === i ? "border-[#C97346]" : "border-transparent")
                }
                onError={(e) => {
                  (e.target as HTMLImageElement).src = FALLBACK_ARCHITECTURAL_SVG;
                }}
                onClick={() => setCurrentImage(i)}
              />
            ))}
          </div>

          {/* Status + BRRRR badges */}
          <div className="absolute top-2 right-2 flex space-x-2">
            <div
              className="bg-[#111916]/80 text-xs text-[#F3EFE8] rounded px-2 py-1"
            >
              {listing.images[currentImage].stage}
            </div>
            {/* BRRRR badge - show when appropriate */}
            {listing.status === "sale" && (
              <div
                className="bg-[#C97346]/20 text-[#C97346] text-xs font-semibold rounded px-2 py-1"
              >
                BRRRR
              </div>
            )}
          </div>

          {/* Beds/Baths/Sq Ft grid */}
          <div className="grid grid-cols-3 gap-2 text-xs text-[#535D58] mb-6">
            <div>Beds: {listing.beds}</div>
            <div>Baths: {listing.baths}</div>
            <div>Sq Ft: {listing.sqFt}</div>
          </div>

          {/* Summary and highlights */}
          <p className="text-[#535D58] text-sm mb-6">
            {listing.description}
          </p>

          {/* Inquiry CTAs */}
          <div className="mt-6 space-y-3">
            <a
              href={`mailto:business@trinitygrpinc.com?subject=Inquiry: ${listing.title}`}
              className="text-[#C97346] underline block"
            >
              business@trinitygrpinc.com
            </a>
            <br />
            <a
              href={`tel:${
                listing.marketArea === "CT Area" ? "8602059484" : "9802422204"
              }`}
              className="text-[#C97346] underline block"
            >
              {listing.marketArea === "CT Area" ? "860-205-9484" : "980-242-2204"}
            </a>
          </div>

          <button
            onClick={onClose}
            className="mt-6 w-full rounded-sm bg-[#C97346] text-white py-2.5 text-sm font-semibold transition-colors hover:bg-[#E59A70]/85"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ============= Main PortfolioPage Component =============
export default function PortfolioPage() {
  const [saleFilter, setSaleFilter] = useState<Filter>("All");
  const [rentFilter, setRentFilter] = useState<Filter>("All");

  const saleListings = getSaleListings(saleFilter);
  const rentListings = getRentListings(rentFilter);

  const openModal = useCallback((listing: PropertyListing) => {
    console.log("Open modal for:", listing.title);
  }, []);

  return (
    <div className="relative z-20">
      {/* ============ Top Section: Houses for Sale ============ */}
      <section className="bg-[#111916] py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="font-serif text-3xl font-normal text-[#F3EFE8] mb-6">
            Houses for Sale &amp; Rentals
          </h1>
          <p className="text-[#F3EFE8]/90 text-sm mb-6 max-w-xl leading-relaxed">
            Hover over any residence to preview from floor plan to finished home, or click anywhere on a property card to enter the full detail screen.
          </p>

          <div className="flex gap-2 mb-4">
            <span className="text-[0.6rem] tracking-widest uppercase text-[#C97346] font-semibold">3INITY CURATED PORTFOLIO</span>
            <MarketPill label="All" selected={saleFilter === "All" ? true : false} onSelect={() => setSaleFilter("All")} variant="sale" />
            <MarketPill label="CT Area" selected={saleFilter === "CT Area" ? true : false} onSelect={() => setSaleFilter("CT Area")} variant="sale" />
            <MarketPill label="NC Area" selected={saleFilter === "NC Area" ? true : false} onSelect={() => setSaleFilter("NC Area")} variant="sale" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {saleListings.map((listing, i) => (
              <ListingCard key={listing.id} listing={listing} total={saleListings.length} onOpenModal={openModal} variant="sale" />
            ))}
          </div>
        </div>
      </section>

      {/* ============ Bottom Section: Rentals ============ */}
      <section className="bg-[#F3EFE8] py-12">
        <div className="max-w-7xl mx-auto px-6">

          <div className="flex gap-2 mb-4">
            <MarketPill label="All" selected={rentFilter === "All" ? true : false} onSelect={() => setRentFilter("All")} variant="rent" />
            <MarketPill label="CT Area" selected={rentFilter === "CT Area" ? true : false} onSelect={() => setRentFilter("CT Area")} variant="rent" />
            <MarketPill label="NC Area" selected={rentFilter === "NC Area" ? true : false} onSelect={() => setRentFilter("NC Area")} variant="rent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rentListings.map((listing, i) => (
              <ListingCard key={listing.id} listing={listing} total={rentListings.length} onOpenModal={openModal} variant="rent" />
            ))}
          </div>

          {/* Bottom hairline spec bars */}
          <div className="border-t border-[#111916]/10 mt-6 pt-6 text-xs text-[#535D58]">
            W. Hartford CT & all surrounding areas, plus Charlotte NC & all surrounding areas.
          </div>
        </div>
      </section>
    </div>
  );
}