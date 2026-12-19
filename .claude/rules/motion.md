---
paths:
  - "src/motion/**"
  - "src/components/**"
---
- Wrap root layouts in `<MotionProvider>` (`MotionConfig reducedMotion="user"`).
- Centralize springs, durations, and viewport thresholds in `src/motion/presets.ts`.
- Avoid `transition-all` on layout properties; reserve shared-element morphing for explicit seams.
