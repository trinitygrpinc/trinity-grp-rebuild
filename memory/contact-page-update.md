---
name: contact-page-update
description: Updated Contact page for 3inity Group Inc. with ContactCardSection component and Contact page wrapper fixes
metadata:
  type: project
---

## Updated Files

### 1. `src\app\contact\page.tsx`
- Removed `bg-[#111916] text-[#F3EFE8]` from outer wrapper div — ContactCardSection's section (`#181A19`) now serves as the page background
- Kept `<Header />` and `<main>` chrome structure unchanged
- Both `BACKDROP_IMAGE_SRC` and `INSET_IMAGE_SRC` constants are defined in `ContactCardSection.tsx`

### 2. `src\components\ContactCardSection.tsx`
Fixes applied to match spec exactly:
- **`<h2>` → `<h1>`**: Brand heading now uses `<h1>` as specified ("Left (<h1>): '3inity Group Inc.'")
- **z-10 added to backdrop image layer**: Was missing from `pointer-events-none absolute inset-0`
- **aria-hidden="true" + z-10 added to vignette overlay**: Was missing `aria-hidden` and `z-10` on the radial-gradient div
- **Straight apostrophe in micro-label**: Changed `Let’s` (curly U+2019) to `Let's` (straight `'`) per spec
- **Straight quotes in quote**: Changed `“Keep going. No matter what.”` to `"Keep going. No matter what."` per spec
- **`</h2>` → `</h1>`**: Fixed closing tag mismatch from h2→h1 rename

## Verification Results

| Command | Exit Code | Status |
|---|---|---|
| `pnpm exec next typegen` | 0 | ✅ Types generated successfully |
| `pnpm exec tsc --noEmit` | 0 | ✅ No TypeScript errors |
| `pnpm run build` | 0 | ✅ Build successful, /contact prerendered as static |

### Grep checks
- **BACKDROP_IMAGE_SRC / INSET_IMAGE_SRC**: Defined in ContactCardSection.tsx (lines 7-8, referenced lines 30, 138) ✅
- **backdrop-blur / glassmorphism**: Zero matches in ContactCardSection ✅
- **Wix / Supabase strings**: Zero matches ✅
- **Guardrails**: No changes to `/about`, `/portfolio`, `Footer.tsx`, or `tailwind.config.ts` ✅

### Deliverables
- Contact page body replaced with ContactCardSection component
- Only shared `<header>` (per-page) and `<footer>` (layout-global) chrome kept
- Zero backdrop-blur/glassmorphism, zero Wix/Supabase strings
- No npm/Supabase installs, no pushing to origin/main
- Both image constants defined and images confirmed in `public/images/`