/**
 * Portfolio verification check.
 * 1. Confirms every listing image URL in src/lib/listings.ts returns HTTP 200 (following redirects).
 * 2. Confirms the rendered /portfolio HTML contains all 6 listing titles, prices, and bed/bath/sqft specs.
 *
 * Usage: node scripts/verify-portfolio.mjs (requires dev server on http://localhost:3005)
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const listingsSrc = readFileSync(join(__dirname, "..", "src", "lib", "listings.ts"), "utf8");

const PORTFOLIO_URL = "http://localhost:3005/portfolio";

const EXPECTED_TITLES = [
  "Modern Farmhouse in West Hartford",
  "Victorian Estate West Hartford",
  "Contemporary House in Charlotte",
  "West Hartford Rental - Modern Farmhouse",
  "Charlotte Rental - Victorian Townhome",
  "West Hartford Rental - Contemporary",
];

const EXPECTED_PRICES = ["$750,000", "$1,250,000", "$980,000", "$3,200", "$2,800", "$2,600"];

const EXPECTED_SPECS = [
  "Beds: 4", "Baths: 3", "Sq Ft: 2,900",
  "Baths: 4", "Sq Ft: 3,400",
  "Sq Ft: 2,700",
  "Beds: 3", "Baths: 2", "Sq Ft: 1,950",
  "Sq Ft: 1,650",
];

const imageUrls = [...new Set(listingsSrc.match(/https:\/\/picsum\.photos\/seed\/\d+\/640\/480/g) || [])];

let failures = 0;

console.log(`\n== 1. Image URL audit: ${imageUrls.length} distinct listing image URLs ==`);
for (const url of imageUrls) {
  const res = await fetch(url, { redirect: "follow" });
  const ok = res.status === 200;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"} HTTP ${res.status} ${url}`);
}

console.log(`\n== 2. Rendered /portfolio HTML content ==`);
const html = await (await fetch(PORTFOLIO_URL)).text();

for (const title of EXPECTED_TITLES) {
  const ok = html.includes(title);
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"} title: ${title}`);
}
for (const price of EXPECTED_PRICES) {
  const ok = html.includes(price);
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"} price: ${price}`);
}
for (const spec of EXPECTED_SPECS) {
  const ok = html.includes(spec);
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"} spec: ${spec}`);
}

console.log(`\n${failures === 0 ? "ALL CHECKS PASSED" : `${failures} CHECK(S) FAILED`}`);
process.exit(failures === 0 ? 0 : 1);
