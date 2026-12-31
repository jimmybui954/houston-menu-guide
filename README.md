# Houston Menu Guide

Build a clean, bug-free, WCAG 2.2 Level AA conforming restaurant menu directory web app starting in Houston, TX, using React, TypeScript, Tailwind CSS, and shadcn/ui.

CRITICAL STABILITY & ANTI-BUG RULES:
- Keep the initial build 100% client-side with zero external API keys, zero server routes, and zero unconfigured database dependencies so it compiles cleanly on the first run with zero runtime errors.
- Use standard Lucide icons and existing shadcn/ui components only. Ensure strict TypeScript types with zero `any` errors and wrap browser-only APIs (`localStorage`, `window.speechSynthesis`) inside safe `typeof window !== "undefined"` checks with graceful fallbacks.

1. Modular Data Layer (`src/data/houstonMenus.ts`):
- Define a strict `RestaurantMenu` TypeScript interface and export 4 Houston, TX sample restaurants across Chinatown/Bellaire (77036), Montrose (77006), The Heights (77008), and Midtown (77002).
- Mark all 4 entries `isPlaceholder: true` and display a clear "Sample Menu — Pending Verification" badge. Support `price: number | null` (rendering "Price not listed" when null) so real prices can be imported cleanly later.
- Include: `id`, `name`, `city`, `state`, `neighborhood`, `zip`, `address`, `phone`, `openingHours`, `lastVerified`, `sourceUrl`, `isPlaceholder`, and `categories` -> `items` (`id`, `name`, `description`, `price`, `dietaryTags`, `imageUrl`, `imageAlt`).

2. Programmatic 5-Language Switching (`en`, `es`, `zh-CN`, `vi`, `tl`):
- Add a keyboard-accessible language dropdown in the top header for English (`en`), Spanish (`es`), Chinese Simplified (`zh-CN`), Vietnamese (`vi`), and Tagalog (`tl`).
- Create a clean translation dictionary (`src/data/translations.ts`) so switching languages immediately updates `document.documentElement.lang`, persists in `localStorage`, translates all UI labels/filters/navigation/ARIA messages, and renders localized menu text with an automatic English fallback if a dish translation is blank.

3. Multi-Way Navigation & Filtering:
- Include a "Skip to main content" link, top header navigation (`Directory`, `Submit Menu`, `Accessibility`), breadcrumb trail (`Home > Texas > Houston > [Neighborhood] > [Restaurant]`), and category jump links on each restaurant view.
- Provide instant filters for State, City (defaulting to Houston, TX), Neighborhood/ZIP, Dietary Tags (Vegetarian, Vegan, Gluten-Free, Halal), and Restaurant/Dish search.

4. Menu View, Food Photos & Web Speech Read-Aloud:
- Display verified address, click-to-call phone link, daily opening hours, source link, last-verified date, and categorized dish cards with optional food images and descriptive `alt` text.
- Include a "Read Menu Aloud" toolbar using `window.speechSynthesis` matched to the active language (`en-US`, `es-MX`, `zh-CN`, `vi-VN`, `tl-PH`) with Play, Pause, Resume, Stop buttons, an `aria-live="polite"` status region, and a fallback message if the browser does not support speech synthesis.
- Include a High-Contrast Mode toggle in the header.

5. Blurry Photo-to-Menu Review Queue & JSON Importer (`Submit Menu` view):
- Allow uploading a blurry menu photo (previewed via `URL.createObjectURL`) side-by-side with a structured dish form, plus a "Paste Verified JSON" tab that validates and appends new Houston restaurants into `localStorage` under a "Needs Verification" queue.

6. Accessible Weekly Newsletter Signup:
- Add a weekly Houston menu updates signup form on the homepage/footer with explicit `<label>` elements, inline validation, `aria-live` confirmation message, and privacy/unsubscribe disclosure.

7. Strict WCAG 2.2 Level AA Compliance:
- Use semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and strict heading order (`h1` -> `h2` -> `h3`).
- Guarantee ≥4.5:1 text contrast, visible keyboard focus rings not obscured by sticky headers (`scroll-margin-top`), ≥44x44px interactive targets, zero keyboard traps, and full Escape/Enter/Space keyboard handling.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4d2e22d6-1075-5dc4-94bf-e3d7d21c40d3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
