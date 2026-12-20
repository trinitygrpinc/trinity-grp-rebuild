# Capture vs. Missing Checklist

Comparing `SITE_EXTRACTED.md` content against current implementation.

## Routes
- [/] (Home): Implemented. Header, Hero, Card, Footer.
- [/portfolio]: Implemented.
- [/book-online]: Implemented.
- [/blank]: Placeholder route.
- [/blank-2]: Placeholder route.
- [/blank-3]: Placeholder route.

## Missing/Flagged Sections
- [ ] Footer copyright year handling (Ensure logic is correct).
- [ ] Newsletter subscription form (Currently not functional, needs extraction).
- [ ] Contact details (phone/email) are currently hardcoded or referenced; need to ensure they match extracted data.
- [ ] Privacy/Terms/Refund pages: Currently missing.
- [ ] "About" page: Extracted data shows a 404 on live site (redirects to /blank?), need to confirm mapping.
- [ ] "Contact" page: Extracted data shows a 404 on live site (redirects to /book-online?), need to confirm mapping.

## Next Steps
- Verify newsletter subscription form data mapping.
- Map footer links for Privacy/Terms/Refund.
- Consolidate "About" and "Contact" logic if they are missing on the live site.
