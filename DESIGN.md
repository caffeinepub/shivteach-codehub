# Design Brief: ShivTeach CodeHub

## Tone & Purpose
Premium, refined, education-focused. Modern coding platform that prioritizes learner focus and trustworthiness. Dark-first aesthetic with vibrant teal accents.

## Color Palette

| Role | Light L | Light C | Light H | Dark L | Dark C | Dark H | Usage |
|------|---------|---------|---------|--------|--------|--------|-------|
| Background | 0.98 | 0 | 0 | 0.12 | 0 | 0 | Page surface |
| Foreground | 0.12 | 0 | 0 | 0.94 | 0 | 0 | Text |
| Card | 1.0 | 0 | 0 | 0.16 | 0 | 0 | Elevated containers |
| Primary (Teal) | 0.58 | 0.14 | 172 | 0.72 | 0.18 | 172 | CTAs, interactive states |
| Accent | 0.65 | 0.17 | 172 | 0.72 | 0.18 | 172 | Highlights, badges |
| Destructive | 0.56 | 0.21 | 25 | 0.62 | 0.24 | 25 | Errors, warnings |
| Border | 0.88 | 0 | 0 | 0.24 | 0 | 0 | Card edges, dividers |

## Typography
- **Display**: General Sans (geometric, modern, confident) — headings, admin dashboard titles
- **Body**: Inter (trusted, readable) — content, labels, descriptions
- **Mono**: Geist Mono (code focus) — code snippets, editor

## Shape & Spacing
- Radius: 12px (iOS standard, generous on cards)
- Density: Relaxed spacing for breathing room; compact in content sections
- Transitions: `cubic-bezier(0.4, 0, 0.2, 1)` for smooth micro-interactions

## Elevation & Depth
- Light: `shadow-card` (0 2px 8px, 8% opacity)
- Dark: `shadow-card-dark` (0 2px 12px, 24% opacity)
- Prominent: `shadow-elevated` (0 12px 24px, 12% opacity)

## Structural Zones

| Zone | Treatment | Light | Dark |
|------|-----------|-------|------|
| Header/Nav | Elevated, bordered | `bg-card` / `border-b` | `bg-card` / `border-b` |
| Main Content | Surface | `bg-background` | `bg-background` |
| Sidebar | Elevated | `bg-sidebar` | `bg-sidebar` |
| Bottom Nav (mobile) | Elevated, bordered | `bg-card` / `border-t` | `bg-card` / `border-t` |
| Admin Stats Cards | Elevated, separated | `bg-card` with `shadow-card` | `bg-card` with `shadow-card-dark` |

## Component Patterns
- **Cards**: Rounded 12px, soft shadow, hover lift effect, smooth transition
- **Buttons**: Teal primary, rounded 8px, state-driven opacity/contrast
- **Inputs**: Border-only, subtle background on focus
- **Code Editor**: Monaco-style inline styling, dark background, syntax highlighting via theme
- **Blog Article Cards**: Cover image, title, metadata, action buttons

## Motion
- Entrance: `fadeIn` / `slideUp` (0.3s, ease-out)
- Interaction: `transition-smooth` (0.3s, cubic-bezier)
- Micro: Opacity shifts on hover (no delay, immediate feedback)

## Anti-Patterns Avoided
- No generic blue or purple defaults
- No flat 2D surfaces (all zones have intentional depth)
- No rainbow palettes (teal + neutrals only)
- No bouncy animations (professional curve emphasis)

## Signature Detail
Teal-dominant accent with ultra-dark backgrounds creates a "luxury tech" feel distinct from ed-tech generics. Admin dashboard card-based layout with clear hierarchy via shadow and spacing.
