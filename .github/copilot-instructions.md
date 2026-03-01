<!-- .github/copilot-instructions.md - guidance for AI coding agents -->

# Copilot / AI Agent Instructions

Purpose: orient AI coding agents to be productive in this Vite + React + TypeScript project (manufacturing company website with multi-language support).

## 1. Quick Commands

```bash
npm install              # Install dependencies
npm run dev             # Start dev server (Vite)
npm run build           # Production build
npm run preview         # Preview built dist/
npm run test            # Run vitest once
npm run test:watch      # Run vitest in watch mode
npm run lint            # Run ESLint
```

## 2. Architecture Overview

**Core Stack:** Vite + React 18 + TypeScript + Tailwind CSS + shadcn/ui (Radix primitives)

**Folder Structure:**

- `src/main.tsx` — App bootstrap with provider hierarchy
- `src/pages/` — Route pages (Index, About, Products, Gallery, Contact, NotFound)
- `src/components/` — Layout, Navbar, Footer, LanguageToggle
- `src/components/ui/` — 55+ shadcn/ui primitives (button, dialog, tabs, etc.)
- `src/contexts/` — LanguageContext (EN/AM translations + localStorage)
- `src/hooks/` — Custom hooks (use-mobile, use-toast)
- `src/lib/` — Data layer (siteData, translations, utils)
- `src/asset/` — Product & gallery images

**Provider Hierarchy** (src/App.tsx):

```
QueryClientProvider → LanguageProvider → TooltipProvider → BrowserRouter
```

## 3. Key Data & Content Patterns

**All content lives in `src/lib/siteData.ts`:**

- `companyInfo` — phone, email, map embed URL
- `navLinks` — navigation with i18n keys
- `socialLinks` — TikTok, Facebook (placeholders)
- `homeProducts` — 4 featured products with icons (uses Lucide icons)
- `whyUsItems` — 4 value propositions
- `products` — 13 products with fields: titleKey, descKey, category, icon, materials
- `productCategories` — filtering categories (all, machines, products, gears, spareparts)
- `galleryImages` — 8 gallery items with title/desc keys and image paths
- `aboutCapabilities` — 4 capability items

**Data-driven pattern:** All strings use i18n keys (e.g., `"home.product1.title"`), resolved at render via `useLanguage().t(key)`.

## 4. Internationalization (i18n) Pattern

**Implementation:**

- `LanguageContext.tsx` — stores language state (en/am), saves to localStorage
- `translations.ts` — nested object: `translations["en"]["key"]` / `translations["am"]["key"]`
- `useLanguage()` hook — returns `{ language, toggleLanguage(), t(key) }`

**Usage in components:**

```tsx
const { t } = useLanguage();
<h1>{t("hero.title1")}</h1>;
```

**When adding content:** Add keys to `siteData.ts` and translation strings to both language objects in `translations.ts`.

## 5. Styling & Theming

**Color System:**

- CSS variables in `index.css` define a dark blue theme (220° hue) with orange primary accent
- Font families: `--font-heading` (Fraunces), `--font-ui` (Montserrat), `--font-body` (Space Grotesk)

**Custom Utilities:**

- `.glass` class — glass morphism effect (backdrop blur, border, shadow)
- `.glass-glow` — adds subtle glow effect to glass containers
- `.text-gradient` — applies orange text gradient
- `cn()` helper (`src/lib/utils.ts`) — merge Tailwind classes conditionally

**Component Pattern:**

```tsx
// Combine cva variants with cn for conditional styling
import { cva } from "class-variance-authority";
const buttonVariants = cva("px-4 py-2", { variants: { ... } });
<div className={cn(buttonVariants({ variant: "primary" }), customClass)} />
```

## 6. Animation Pattern (GSAP)

**Pattern used in all pages:**

```tsx
import gsap from "gsap";
const { useRef, useEffect } = require("react");

const MyPage = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Direct animations
      gsap.from(".hero-title", { y: 60, opacity: 0, duration: 1 });

      // Scroll-triggered animations
      gsap.from(".card", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
      });
    });
    return () => ctx.revert(); // Cleanup
  }, []);

  return <section ref={sectionRef}>...</section>;
};
```

**Key points:** Always use `gsap.context()` for cleanup, use `ScrollTrigger` for scroll animations, apply `.stagger` for card animations.

## 7. Common Development Tasks

**Add a new page:**

1. Create `src/pages/NewPage.tsx`, export named component
2. Import in `src/App.tsx`, add Route: `<Route path="/path" element={<NewPage />} />`
3. Add nav link to `siteData.ts` navLinks
4. Add translations to both language objects in `translations.ts`

**Add data to homepage:**

1. Add object to appropriate array in `src/lib/siteData.ts`
2. Add translation keys to `translations.ts`
3. Map/render in the page component with `useLanguage().t(key)`

**Add UI primitive:**

1. Create `src/components/ui/<name>.tsx`, use Radix + cva pattern
2. Export named component and `nameVariants` from cva
3. Copy pattern from `src/components/ui/button.tsx`

**Update styling:** Tailwind config in `tailwind.config.ts` (color tokens, fonts). CSS variables in `index.css`.

## 8. Important Files for Reference

- `src/App.tsx` — routing config, provider hierarchy
- `src/pages/Index.tsx` — exemplary page with GSAP animations, i18n, data binding
- `src/components/Layout.tsx` — wraps all pages with Navbar + Footer
- `src/contexts/LanguageContext.tsx` — i18n provider pattern
- `src/lib/siteData.ts` — single source of truth for all content
- `src/lib/utils.ts` — `cn()` helper and utilities
- `src/components/ui/button.tsx` — component pattern (Radix + cva + forwarded ref)
- `test/setup.ts`, `vitest.config.ts` — test configuration

## 9. External Dependencies to Know

- `@tanstack/react-query` — server state (included but not actively used)
- `gsap` — animations with ScrollTrigger
- `embla-carousel-react` — carousel component
- `sonner` — toast notifications
- `lucide-react` — SVG icons
- `react-hook-form` + `zod` — forms (Contact page)

## 10. What Not to Do

- Don't hardcode strings; use translation keys from `siteData.ts`
- Don't modify `package.json` scripts; use provided npm commands
- Don't add new providers without updating `App.tsx` hierarchy
- Don't skip GSAP cleanup (use `gsap.context()` + cleanup function)
- Don't import images directly in data files; import at top and assign to constant
