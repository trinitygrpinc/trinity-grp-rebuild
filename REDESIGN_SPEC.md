# REDESIGN_SPEC.md — Trinity Group Inc (Skill Handoff)

## Mode
- Local only on branch `redesign/claude-v2`. Do NOT push to `origin/main` until visual sign-off.

## Source Elements to Preserve (from Old Site Capture)
- Routes: `/`, `/portfolio`, `/book-online` (evaluate `/blank`, `/blank-2`, `/blank-3` for merge/redirect rather than keeping dead pages).
- Copy, headings, CTAs, and section order: pull from `SITE_EXTRACTED.md`, `SITE_MAP.md`, and `src/data/*`.
- Brand tokens: `#b86346` (terracotta), `#e8e3de` (sand), `#2d2522` (ink).

## Media Pool (Legacy Photos to Reuse)
- Clean/aliased assets in `public/images/` (`hero-construction.jpg`, `banner-bg.jpg`, `expertise-bg.jpg`, `portrait.jpg`, `executives.jpg`, `logo-mark.png`, `portfolio-1.jpg`–`4.jpg`).
- Do NOT pull from `public/images/quarantine/` unless explicitly promoted and renamed without spaces/encoding.

## Target Direction for New Claude Skill
- Re-architect layout, scroll choreography, section transitions, and motion (`MotionProvider` / Framer-style reveals) from scratch.
- Keep `next/image` containers strictly bounded (`relative overflow-hidden`, explicit aspect/height) with zero `400`/`404`s.
