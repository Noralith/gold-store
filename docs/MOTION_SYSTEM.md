# Gold Store — Motion System (FT08.1)

Status: foundation implemented; Windows lint/build and browser verification
pending. Based on UI_UX_Interaction_Spec.md section 10 and the design guide.
Motion additions must preserve the approved RTL layout, color palette,
focus states, disabled/loading behavior, and underlying user flows.

## Motion tokens

| Token | Value | Role |
|---|---|---|
| --motion-duration-fast | 150ms | small control feedback |
| --motion-duration-control | 200ms | button/control color transitions |
| --motion-duration-content | 250ms | future short content emphasis |
| --motion-duration-panel | 320ms | future panel transitions |
| --motion-ease-standard | ease | existing visual control timing |
| --motion-ease-enter | cubic-bezier(.22, 1, .36, 1) | short entrance |
| --motion-ease-exit | cubic-bezier(.4, 0, 1, 1) | short exit |
| --motion-distance-small | 4px | reserved subtle movement |
| --motion-distance-medium | 12px | reserved entrance movement |
| --motion-scale-hover | 1.02 | reserved subtle emphasis |
| --motion-scale-press | .98 | reserved press feedback |

The original Design Guide uses 200ms ease for buttons. Do not edit the
palette or tokens.css: .gold-motion-root bridges --transition to
--motion-transition-control. Motion timing and distance values live
in src/styles/motion.css. Prefer transform/opacity for future movement;
avoid transition: all, large parallax, layout animation and auto-running
decorative loops. Hover effects should be pointer-aware (hover/fine).
Do not delay actual actions, change focus order or hide essential feedback.
Durations, offsets and scale become zero/neutral in reduced motion mode.

## Integration in FT08.1

- MainLayout loads the single motion stylesheet.
- Shared ActionButton/ActionLink and NavigationArrow transitions use
  the common tokens for background, border and text. Existing color
  values and all button sizes remain unchanged.
- Legacy product/checkout button color transitions are attached without
  changing their markup or hover styles.
- getMotionScrollBehavior() in src/utils/motion.js reads reduced motion
  preference at each explicit smooth-scroll action.
- Header home-scroll and WebsiteGuide instructional jump use that helper.
- Explicit route-change scroll-to-top remains instant; filter/query
  changes retain their current scroll position.

## Intentionally not implemented yet

FT08.2 card/image/hover and press feedback; FT08.3 reveal on scroll;
FT08.4 menu/drawer/modal transitions; FT08.5 carousel/page transitions;
FT08.6 audit all pre-existing hard-coded durations, Tailwind transitions,
spinners, keyboard interactions and performance. The content/panel
tokens are reserved for these phases. No new packages.
