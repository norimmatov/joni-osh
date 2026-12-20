# Joni Osh №1 — Technical Specification & MVP Roadmap

> **"Mehr Muhabbat ila"** — Samarkand Plov Center since 2014.
> High-performance, 100% static, mobile-first tourist web application built with React, Vite, TypeScript, and Tailwind CSS.

---

## 1. Project Overview & Brand Identity

### Brand Palette & Typography
- **Primary / Emerald:** `#06402B` / `#0A5C36` (Rich Uzbek/Samarkand Islamic tile green & traditional hospitality)
- **Accent / Amber:** `#E67E22` / `#F59E0B` (Saffron, golden rice, carrots, and warm hearth fire)
- **Background / Cream:** `#FAF9F6` (Warm neutral paper/linen vibe, avoiding stark sterile white)
- **Typography:** Sans-serif (Inter / System UI stack for lightning-fast mobile loading and readability).

### Core Value Proposition
- Instant recognition for international tourists and locals visiting Samarkand.
- Lightning-fast static delivery via GitHub Pages / Vercel / Netlify.
- Multi-lingual experience (`EN` default, `RU`, `UZ`) backed by lightweight local JSON dictionaries.
- Strict adherence to mobile-first UX with high-thumb-zone sticky conversion actions (`Get Directions`, `Call Now`).

---

## 2. Architecture & File Tree

```
joni-osh/
├── index.html                  # Root HTML with pre-configured SEO meta, Schema.org JSON-LD, hreflang
├── package.json                # Dependencies: React 18/19, Vite, Tailwind CSS, Lucide icons, Vitest
├── tsconfig.json
├── tailwind.config.js          # Custom brand colors (#06402B, #E67E22, #FAF9F6)
├── vite.config.ts
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/                 # Optimized WebP assets with robust fallbacks
│       ├── hero-plov.webp
│       ├── kazan-fresh.webp
│       ├── combo-meal.webp
│       └── branches/
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css               # Tailwind directives & custom utilities
    ├── types/
    │   └── index.ts            # TypeScript definitions (Menu, Branch, Review, Translation keys)
    ├── i18n/
    │   ├── index.ts            # Language switcher context / hook
    │   └── translations/
    │       ├── en.json
    │       ├── ru.json
    │       └── uz.json
    ├── data/
    │   ├── menu.ts             # Exact pricing, 6 kazans, signature combo (98,000 UZS)
    │   ├── branches.ts         # 4 real locations (Sokola 3, Galaba 56, Samarkand branch 3, Konigil)
    │   └── reviews.ts          # Real guest feedback (Sergey ai, Str Br, Inna Li, Дмитрий Колодаев)
    ├── components/
    │   ├── Navbar.tsx          # Brand header + Lang selector + Mobile menu
    │   ├── Hero.tsx            # High-conversion hero with hours (11:00–23:00) & CTA
    │   ├── KazansLive.tsx      # Daily 6 Kazans showcase & Halal badge
    │   ├── SignatureCombo.tsx  # Real combo showcase (0.7 plov + tea + non + salad ≈ 98k UZS)
    │   ├── MenuSection.tsx     # Full menu with search & category filters
    │   ├── Locations.tsx       # 4 branches with interactive Google Maps / Yandex links
    │   ├── Reviews.tsx         # Verified tourist & local reviews slider/grid
    │   ├── FAQ.tsx             # Tourist FAQs (Cash/Card/Transfer, capacity 300 seats)
    │   ├── StickyBar.tsx       # Sticky mobile bottom bar: [Get Directions] & [Call Now]
    │   └── Footer.tsx          # Socials (@joni_osh001), contact info, copyright
    └── tests/
        ├── App.test.tsx        # Vitest unit tests for rendering & i18n
        └── seo.test.ts         # Verification tests for meta tags & JSON-LD
```

---

## 3. Phased MVP Roadmap

### Phase 1: Planning & Governance (Current)
- [x] Create `SPEC.md`
- [x] Configure `CLAUDE.md` conventions

### Phase 2: Scaffold, SEO & Static Assets (Next Prompt)
- Initialize Vite + React + TypeScript + Tailwind CSS project structure.
- Configure `index.html` with robust SEO meta tags, Open Graph, `hreflang` (`en`, `ru`, `uz`), and `Restaurant` JSON-LD Schema.org markup.
- Set up local JSON i18n structure and types.
- Establish robust image fallback utilities.

### Phase 3: Core UI & Multi-language Experience
- Build responsive Navbar with instant language switcher (`EN` / `RU` / `UZ`).
- Implement Hero section highlighting Samarkand plov traditions since 2014, daily `11:00–23:00` hours, and 100% Halal guarantee.
- Build Kazans showcase (6 active kazans) and Signature Combo feature (`0.7 plov + lemon tea + half non + carrot salad ≈ 98,000 UZS`).
- Implement Menu section (~65,000 UZS avg check).

### Phase 4: Social Proof, Locations & Sticky Conversion Bar
- Integrate 4 real branches (`Sokola 3`, `Galaba 56`, Samarkand branch 3, `Konigil`) with maps and directions.
- Render verified reviews (`Sergey ai`, `Str Br`, `Inna Li`, `Дмитрий Колодаев`).
- Build sticky mobile bottom bar with `Get Directions` and `Call Now` (`+998 90 434 99 99`).
- Footer with Instagram (`@joni_osh001`), email (`jonibekktl@mail.ru`), and payment methods (Cash/Card/Transfer).

### Phase 5: Testing, Security Audit & Refinement
- Write comprehensive Vitest unit tests for components, i18n switching, and data consistency.
- Perform security and secret scan (verify no hardcoded API keys or external backends).
- Refine accessibility (ARIA labels, keyboard navigation, contrast ratios).
- Finalize git commit instructions and wrap-up.
