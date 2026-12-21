"use client";

import { useState } from "react";

const OPPORTUNITY_STATUSES = ["Off-Market", "On-Market", "Estate / Rehab"] as const;
const MARKET_AREAS = ["CT Area", "NC Area", "Other"] as const;

type OpportunityStatus = (typeof OPPORTUNITY_STATUSES)[number];
type MarketArea = (typeof MARKET_AREAS)[number];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function PillGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-col gap-1 bg-[#111916] p-1" role="group" aria-label={label}>
      <span className="text-xs font-semibold uppercase tracking-[0.34em] text-[#A9B2AC]">
        {label}
      </span>
      <div className="flex flex-wrap gap-1" role="group" aria-label={label}>
        {options.map((option) => {
          const active = value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              aria-pressed={active}
              className={`rounded-full border px-3 py-1 text-xs font-semibold tracking-wide transition-colors ${
                active
                  ? "bg-[#B86B43] text-white"
                  : "bg-[#111916] text-[#F3EFE8] hover:bg-[#B86B43]/70 hover:text-white"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PropertyIntakeSheet() {
  const [opportunityStatus, setOpportunityStatus] = useState<OpportunityStatus>("Off-Market");
  const [marketArea, setMarketArea] = useState<MarketArea>("CT Area");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName.trim()) {
      setErrorMessage("Please enter your first name.");
      setStatus("error");
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      setErrorMessage("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/property-intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          opportunityStatus,
          marketArea,
          firstName,
          lastName,
          email,
          phone,
          address,
          additionalInfo,
        }),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        const data = (await res.json().catch(() => ({})) as { error?: string });
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMessage("Network error. Please try again.");
      setStatus("error");
    }
  };

  return (
    <div className="pointer-events-auto max-w-xl w-[92vw] max-h-[82vh] overflow-y-auto rounded-sm border border-[#24322C] bg-[#111916]/92 p-5 sm:p-6 z-20">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <PillGroup
          label="Opportunity Status"
          options={OPPORTUNITY_STATUSES}
          value={opportunityStatus}
          onChange={(v) => setOpportunityStatus(v)}
        />
        <PillGroup
          label="Market Area"
          options={MARKET_AREAS}
          value={marketArea}
          onChange={(v) => setMarketArea(v)}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label htmlFor="intake-first-name" className="text-sm text-[#F3EFE8]/85">
              First Name *
            </label>
            <input
              id="intake-first-name"
              type="text"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              placeholder="John"
              className="w-full border-b border-[#F3EFE8]/30 bg-transparent py-1 text-sm text-[#F3EFE8] placeholder:text-[#F3EFE8]/40 focus:border-[#B86B43] focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="intake-last-name" className="text-sm text-[#F3EFE8]/85">
              Last Name
            </label>
            <input
              id="intake-last-name"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Carter"
              className="w-full border-b border-[#F3EFE8]/30 bg-transparent py-1 text-sm text-[#F3EFE8] placeholder:text-[#F3EFE8]/40 focus:border-[#B86B43] focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="intake-email" className="text-sm text-[#F3EFE8]/85">
              Email *
            </label>
            <input
              id="intake-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              placeholder="you@email.com"
              className="w-full border-b border-[#F3EFE8]/30 bg-transparent py-1 text-sm text-[#F3EFE8] placeholder:text-[#F3EFE8]/40 focus:border-[#B86B43] focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="intake-phone" className="text-sm text-[#F3EFE8]/85">
              Phone
            </label>
            <input
              id="intake-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(860) 555-0100"
              className="w-full border-b border-[#F3EFE8]/30 bg-transparent py-1 text-sm text-[#F3EFE8] placeholder:text-[#F3EFE8]/40 focus:border-[#B86B43] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="intake-address" className="text-sm text-[#F3EFE8]/85">
            Property Address
          </label>
          <input
            id="intake-address"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="123 Main Street, West Hartford, CT"
            className="w-full border-b border-[#F3EFE8]/30 bg-transparent py-1 text-sm text-[#F3EFE8] placeholder:text-[#F3EFE8]/40 focus:border-[#B86B43] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="intake-additional-info" className="text-sm text-[#F3EFE8]/85">
            Additional Info
          </label>
          <textarea
            id="intake-additional-info"
            value={additionalInfo}
            onChange={(e) => setAdditionalInfo(e.target.value)}
            placeholder="Condition, timeline, asking price, anything else we should know…"
            rows={3}
            className="w-full border-b border-[#F3EFE8]/30 bg-transparent py-1 text-sm text-[#F3EFE8] placeholder:text-[#F3EFE8]/40 focus:border-[#B86B43] focus:outline-none resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-fit rounded-sm bg-[#B86B43] px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#B86B43]/85 disabled:opacity-60"
        >
          {status === "submitting" ? "Submitting…" : "Submit Property"}
        </button>

        {status === "success" && (
          <p className="text-xs text-[#A9B2AC]">
            Thank you — your property details have been received. We&rsquo;ll be in touch
            shortly.
          </p>
        )}
        {status === "error" && (
          <p className="text-xs text-[#B86B43]">{errorMessage || "Please try again."}</p>
        )}
      </form>

      <p className="mt-4 text-xs text-[#A9B2AC]/70">
        Contact: business@trinitygrpinc.com &bull; 860-205-9484 CT &bull; 980-242-2204 NC
      </p>
    </div>
  );
}

export default PropertyIntakeSheet;
