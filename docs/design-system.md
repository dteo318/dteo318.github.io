# Design System

The first implementation lives in `portfolio-app/src/app/portfolio.css`. Use these tokens when extending it.

## Creative direction

**Work-first design-engineer portfolio with warm Pacific Northwest charm.**

- Structure, whitespace, typography, and case studies carry the professional credibility.
- **Cartoon Miso** provides warmth, memorability, and expressive micro-interactions without competing with the engineering story.
- The hero stays clean and work-first (not a full-bleed heavy illustration scene that buries the headline).

## Color direction

| Token | Pacific Northwest | Midnight Seattle |
| --- | --- | --- |
| Paper | `#faf7ef` | `#171e26` |
| Panel | `#fffdf7` | `#202c35` |
| Ink | `#202b27` | `#f6f1e7` |
| Muted ink | `#505d56` | `#bbc8c8` |
| Evergreen | `#245743` | `#a7d7bf` |
| Rust | `#a34429` | `#f5af86` |
| Slate | `#405c6a` | `#b3cbdc` |
| Hairline | `#d7d7cb` | `#43514f` |

### Snow mode

- Adds gentle snow to Miso’s portrait
- Shifts secondary accent toward crisp icy blue / alpine slate
- Gives Miso her **purple boots**

## Miso art direction — **Cartoon**

Selected for crisp readability at small sizes and expressive articulated animation.

- Consistent golden-wheat fur, floppy ears, dark expressive eyebrows, warm brown nose/eyes, slightly scruffy contour.
- Signature pose: **raised paw** (expressive, welcoming, slightly opinionated).
- The current illustration uses the approved cartoon study with a short tap response. Future animation can use modular layers (body, head, ears, brows, eyes/wink, mouth/awoo, raised paw, tail, props) so animations stay lightweight and crisp across light, dark, and snow modes.
- Pixel-art variant may be used sparingly for micro Easter eggs/loading states, never as the main companion.

## Layout & responsiveness

- Verified across **320px** mobile, **390px** phone, **768px** tablet, **1280px–1440px** desktop, and wide desktop.
- Zero unexpected horizontal overflow at any viewport.
- Readable line lengths (`~60–70ch` for prose).
- Sticky/floating navigation stays unobtrusive, accessible by keyboard, and clear of content.

## Typography & elevation

- Use Geist for headings and body, Geist Mono for location and section labels, and italic Georgia for Miso’s caption.
- Favor flat layering, subtle hairlines, and soft ambient shadows over loud drop shadows or generic Haikei blob backgrounds.

## Patterns to avoid

- Generic full-screen SVG blob backgrounds separating sections.
- Floating skill-badge walls divorced from real work.
- Neon/cyberpunk glows or cluttered bento grids with no hierarchy.
- Animations or mascots that block text, trap focus, or delay initial content readability.
- Unreadable low-contrast muted text (must pass WCAG AA contrast in both light and dark modes).
