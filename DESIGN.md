# Design Brief: FastFix

**Purpose:** Modern 3D appliance repair service website — showcase reliability, technical precision, and hands-on expertise.

## Direction
Bold tech-forward aesthetic. Deep teal primary (trust, precision) + warm amber secondary (energy, craftsmanship) + minimal neutral palette. 3D hero canvas with animated repair tools. Sharp geometric language with smooth transitions.

## Palette (OKLCH)
| Token            | Light              | Dark               | Purpose                     |
|------------------|--------------------|--------------------|-----------------------------|
| primary          | 48 0.15 260        | 68 0.16 265        | CTAs, trust elements, hero  |
| secondary        | 72 0.18 50         | 78 0.19 48         | Warm accents, energy        |
| accent           | 75 0.16 270        | 82 0.18 275        | Interactive highlights      |
| background       | 0.98 0.01 260      | 0.14 0.03 255      | Page background             |
| foreground       | 0.12 0.02 260      | 0.94 0.01 260      | Text, primary copy          |
| card             | 0.995 0.005 260    | 0.18 0.025 255     | Service cards, containers   |
| muted            | 0.92 0.01 260      | 0.25 0.015 260     | Subtle backgrounds, borders |

## Typography
| Layer    | Font              | Usage                          |
|----------|-------------------|--------------------------------|
| Display  | Space Grotesk 700 | Hero heading, main title       |
| Body     | Nunito 400/600    | Service cards, form inputs     |
| Mono     | JetBrains Mono    | Technical details, code        |

## Structural Zones
| Zone      | Treatment                                    | Rationale                      |
|-----------|----------------------------------------------|--------------------------------|
| Header    | bg-card border-b shadow-subtle              | Elevated, subtle separation    |
| Hero      | gradient-primary 3D canvas overlay          | Visual impact, brand showcase  |
| Services  | bg-card shadow-elevated rounded-md          | Depth, approachability         |
| CTA       | gradient-primary text-white rounded-0       | Bold, direct action signals    |
| Footer    | bg-muted text-muted-foreground border-t     | Grounded, secondary            |

## Spacing & Rhythm
- Padding: 1rem (base), 1.5rem (sections), 2rem (hero)
- Gap: 1rem (cards), 2rem (sections)
- Radius: 0px (sharp CTAs), 8px (input), 16px (cards)

## Component Patterns
- **CTA Buttons:** gradient-primary, no border, shadow-elevated on hover
- **Service Cards:** bg-card shadow-elevated, hover:scale-105 transition-smooth
- **Badges:** accent-foreground on accent background, rounded-full
- **Inputs:** bg-input border-border placeholder-muted-foreground

## Motion
- Default transition: cubic-bezier(0.4, 0, 0.2, 1) 0.3s
- Float animation: 3s ease-in-out infinite (3D elements)
- Fade-in: 0.6s ease-out (entrance)

## Constraints
- No rainbow colors, no generic purple/pink
- OKLCH values only, no hex/rgb literals
- All font-faces via @font-face declarations
- 3D canvas uses inline color values (exception to token rule)

## Signature Detail
Layered elevation + smooth 3D transitions on hero tools. Trust badge "100% Guarantee" anchors premium positioning.
