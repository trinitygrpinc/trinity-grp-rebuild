# Trinity Group Inc — Site Map & Route Architecture

This document maps out the site structure, page routes, and operational status for the Trinity Group Inc Next.js App Router rebuild based on `SITE_EXTRACTED.md` and captured visual artifacts.

## Route Inventory

| Route | Purpose / Title | Status / Implementation |
| :--- | :--- | :--- |
| **`/`** | Homepage (Welcome) | **Fully Rebuilt**: Split hero with executives and construction assets, terracotta brand banner, overlapping text card ("Revive, Restore, Renew"), and clean navigation. |
| **`/portfolio`** | Portfolio & Asset Classes | **Fully Rebuilt**: Responsive 3-column project grid with hover effects, referencing extracted asset imagery (`portfolio-1.jpg` through `portfolio-4.jpg`). |
| **`/book-online`** | Contact & Booking / Before-&-After | **Fully Rebuilt**: Features prominent hero image, booking status notice ("Nothing to book right now"), and a 3-part Before & After transformation overview. |
| **`/blank`** | Privacy Policy | **Clean Route**: Styled legal policy framework using design system tokens (`--color-sand-light`, `--color-text`). |
| **`/blank-2`** | Terms & Conditions | **Clean Route**: Styled legal terms placeholder consistent with the site's typography and color tokens. |
| **`/blank-3`** | Refund Policy | **Clean Route**: Styled refund policy placeholder consistent with the site's typography and color tokens. |

## Navigation & Layout Standards
- **Header**: Sticky/clean top navigation with unified brand logo (`logo-mark.png`), linking to Welcome (`/`), About (`/blank`), Portfolio (`/portfolio`), and Contact (`/book-online`).
- **Footer**: Consistent footer with copyright notice, brand links, and contact details.
- **Design Tokens**: All colors and spacing adhere strictly to `src/styles/tokens.css` (`#b86346` terracotta, `#e8e3de` sand, `#2d2522` text).
