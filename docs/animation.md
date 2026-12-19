# Animation & Motion

Motion is a core part of the site's craft — playful where appropriate, quiet where visitors are reading.

## Core principles

1. **Purposeful, not decorative.** Motion communicates state, guides attention, or adds Miso's personality.
2. **Fast and responsive.** UI feedback feels crisp (no sluggish 800ms transitions blocking clicks).
3. **GPU-composited only.** Animate `transform`, `opacity`, and `clip-path`. Avoid animating `width`, `height`, `top`, `left`, or large expensive filters on scroll.
4. **Always interruptible & accessible.** Every interaction works instantly via keyboard and respects `prefers-reduced-motion: reduce`.

## Timing & easing baseline (to refine in Phase 02)

- **Micro-feedback (hover, press, copy confirmation):** `120–200ms`, snappy ease-out or light spring.
- **State transitions (funnel stage switch, accordion, theme/mode toggle):** `220–360ms`.
- **Ambient / character loops (rain/snow, Miso breathing, tail wag):** gentle, low-contrast, paused or subtle when off-screen.
- **Reduced motion:** disable continuous loops, parallax, and bouncy physics; keep crisp `opacity` fades (`≤ 150ms`) or instant state swaps so every interactive demo remains 100% functional.

## Current implementation

Miso tilts on hover, responds to taps with text, and displays a dozing cue after 45 seconds. Snow mode changes the palette and swaps in a winking illustration with lavender boots. It also moves snow inside her frame when motion is enabled. The richer poses below remain design references.

The fictional DashOS walkthrough can play, pause, or advance manually. City postcards can be opened with a click or Enter and browsed with the arrow keys. The burger stacker uses a keyboard-operable position slider.

## Cartoon Miso state machine

| State | Trigger | Motion |
| --- | --- | --- |
| `greeting` | First load (once per session, non-blocking) | Looks up, raises paw, quick wink |
| `idle` | Default | Subtle breathing, occasional blink |
| `curious` | Cursor nearby or hovering key interactive element | Gentle head tilt, ear perk |
| `attention` | User clicks/taps or brief playful nudge | Paw tap + small expressive bark/speech cue (visual only unless sound opted in) |
| `satisfied` | User pets Miso (increments pet counter) | Eyes close happily, tail wag |
| `sleepy` | Extended idle / late-night dark mode | Curls up, pink plushie / colorful blanket |
| `snow` | Snowboard / snow mode active | Wears purple boots, happy bounce |

- **Sound rule:** Muted by default. If Miso voice clips are ever added, they require explicit opt-in with a clear mute toggle.

## Key interactive motions

- **DoorDash funnel explorer:** Shared-element indicator across *Discover → Evaluate → Customize → Purchase → Onboard* with smooth panel transitions and simulated walkthrough playback.
- **Places I've called home:** Smooth card flip / stack transition with keyboard support (Enter/Space to flip, arrows to step).
- **Snow toggle:** Coordinated palette + rain-to-snow transition and Miso prop swap.
- **Copy email:** Button morphs to checkmark confirmation and announces to screen readers (`aria-live="polite"`).

## Performance target

- Smooth **60 FPS** on representative laptop and mobile hardware.
- Keep hero content visible immediately on first paint (never gate the page behind a blocking loader).
