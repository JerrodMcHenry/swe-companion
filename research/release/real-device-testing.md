# Real-device testing checklist (internal, 2026-11-28)

Browser emulation already done (LP6): headless Chrome at 320/390/768/1440 px in light and dark themes, keyboard Tab checks, overflow sweep of all 307 pages. **No physical-device testing has been performed.** Record device, OS and browser versions, date, tester and result for each row.

Devices: iPhone (current iOS, Safari); Android phone (current Android, Chrome); desktop Chrome; desktop Safari (macOS) where available.

| Check | iPhone Safari | Android Chrome | Desktop Chrome | Desktop Safari |
|---|---|---|---|---|
| Header and bottom tab bar (four tabs fit, active state, safe-area padding on notched phones) | | | | |
| Navigation between all four sections and back button behaviour | | | | |
| Search: open (button and ⌘K/Ctrl+K on desktop), type, arrow keys, Enter, tap a result, Escape closes and returns focus | | | | |
| Theme switching and persistence across pages; follows system theme on first visit | | | | |
| Learning path Entry-level / Advanced switch; choose-one alternatives tappable | | | | |
| Topic page: external video links open in a new tab/app (YouTube app hand-off on phones), no autoplay | | | | |
| Question accordions open/close, expand all, filter input (no iOS zoom on focus) | | | | |
| Coding problems: company and pattern selects, difficulty chips, URL keeps filters, Core tags | | | | |
| Long content: long titles wrap, code blocks scroll inside their box, no sideways page scroll | | | | |
| Scrolling smoothness on long pages (Resource Library, question sets) | | | | |
| Touch targets comfortable (role buttons, chips, tabs, rows); no accidental taps | | | | |
| Text size: readable at default and at the largest accessibility text setting | | | | |
| Screen reader spot check (VoiceOver / TalkBack): headings, link names, search dialog | | | | |
