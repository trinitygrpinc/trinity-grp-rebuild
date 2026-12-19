# Trinity Group Inc. Rebuild — Project Instructions

- Scope all edits strictly to this repository (`wix-rebuild`). Do not modify files in `~/.claude/plugins/` or other repos.
- Keep Server Components as thin shells; isolate animations inside small `"use client"` components in `src/motion/`.
- Use CSS custom properties / design tokens in `src/styles/tokens.css` instead of hardcoded hex colors or magic durations.
- Keep copy, redirects, and structured data in `src/data/`; never alter database or SKU conventions during UI work.
- Prefer GPU-composited transitions (`transform`, `opacity`) and respect `MotionConfig reducedMotion="user"`.
