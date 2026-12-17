# Webent homepage — current simplified version

## Latest direction (supersedes the historical notes below)

The owner requested less small text and removal of all illustrations and example content. The homepage is now a typography-led layout with the existing warm off-white, charcoal, sage and lime palette. The linked Canva brochure was consulted as a layout reference; no Canva artwork was copied or embedded.

- Active page: `src/pages/SimpleLanding.tsx`.
- Active homepage stylesheet: `src/styles/focus.css` (plus shared global.css).
- Removed from the rendered homepage: illustration gallery, category filters, theme/palette modal, before/after demo, plan finder, decorative seals/notes, tiny kickers and repeated supporting copy.
- Preserved: supplied green logo, all five visible plans, configured prices/registration fees/totals, scope descriptions, new-design availability, design-only terms, one revision, desktop/mobile delivery, editable files/exports, website-link inclusion in WhatsApp inquiry, FAQs and mobile menu.
- Body copy is 18px; fee/terms/footer text is 16px. No timers, discounts, fake projects or client-result claims.
- Hero has one primary action leading directly to pricing. Contact section contains an optional current-website input and WhatsApp action.

## Verification

`npm run typecheck` and `npm run build` passed. Browser checks at 320, 360, 390, 430, 768, 1024, 1440 and 1920px passed component/page overflow, all five plans, only supplied-logo images, plan WhatsApp destinations, website-link inclusion, FAQ expansion and mobile menu navigation. Older check-homepage.cjs tests target the superseded concept-gallery version and are not applicable to this simplified page.

---

## Historical implementation notes (not the current homepage)

# Webent landing page redesign

## Run the landing page

```sh
npm ci
npm run dev:web
```

Open the Vite address shown in the terminal. The landing page uses WhatsApp and email contact links and needs no API server.

## Changed files

- `src/pages/SimpleLanding.tsx`: new homepage and interactive design concepts.
- `src/styles/landing.css`: responsive homepage styling.
- `src/App.tsx`: routes `/` to the new page. Other original routes are preserved.
- `index.html`: updated theme colour and removed the inherited tracking pixel in this local copy.

Business prices and contact information still come from `shared/business.json`. The current repository configuration is used rather than the outdated prices/phone in the original README.

## Build

```sh
npm run typecheck
npm run build
```

The production front end is written to `dist/`. Static hosts need SPA fallback routing to `index.html`. The existing secondary contact/admin pages still need the original backend to submit/store inquiries; the redesigned homepage does not use that backend. See the original README for full server deployment.

## Verified

- TypeScript check and production build
- Desktop and 390px mobile layouts
- Design category filters and preview dialogs, including Escape to close
- All five plan cards visible together, with prices and service-specific WhatsApp links
- FAQ expansion and mobile navigation
- No browser JavaScript errors on the new homepage

The artwork is illustrative design concepts, not claims of completed client work. No testimonials, ratings, guaranteed timelines or discount countdowns were added.

This is a local redesign only. Nothing was pushed to GitHub or deployed to the supplied live site.

The original project's dependency audit reports security advisories. Review/update dependencies and security-test the backend before production deployment. Backend behavior was not tested as part of this landing-page redesign.

## Follow-up update

All five plans now appear as separate visible cards. The website themes section includes preview dialogs, three colour palettes, and a Use this style action. The selected style is included in every plan’s WhatsApp message. Theme selection is for the current page session.

## Creative visual update

Canva-inspired original Webent styling with teal/purple type, a live design-canvas hero, format tabs, floating palette/cursor accents, scroll reveals and interactive hover effects. Includes a Pause motion control, keyboard-operable tabs and prefers-reduced-motion support. All five plan cards and theme/palette selection remain available. New styling is in src/styles/creative.css.

## Original brand colours restored

The creative layout and animations now use the original Webent navy (#101820) and lime (#b0ea48). The colour overrides are in src/styles/brand.css. The illustrative theme concepts retain their own example brand palettes.

## Clear page sections

Seven numbered landmarks, direct section titles, stronger bordered/background sections and a sticky section navigator with active scroll tracking. Mobile navigation scrolls horizontally to keep the current section visible. Styling is in src/styles/sections.css.

## Redesign-first update and palette fix

Homepage copy, hero contact action, five plan card titles, benefits and process now emphasise redesign. The hero has an illustrative Before / Redesigned comparison, clearly labelled as a concept rather than a client result. New websites remain available under the same scopes and prices.

The theme dialog now has a spaced, responsive palette control panel. Palette selection is passed directly into DesignPreview as data-palette; scoped colour tokens update backgrounds, typography, buttons, illustrations and dashboard components. All three themes were browser-tested with Original, Sage and Lavender, including visibly distinct screenshots, restoring the original background, theme selection, WhatsApp message inclusion and mobile dialog layout. See src/styles/redesign.css.

## WhatsApp contact and landing-page price update

All homepage inquiry CTAs, including the style-dialog action and FAQ inquiry link, now open WhatsApp directly. The style action carries the selected theme/palette instead of only scrolling to pricing. Original secondary pricing/services primary plan selections also link to WhatsApp. Native external anchors open a new tab; no popup scripts or backend are needed. The configured domestic number is 0370 4527722, converted to 923704527722 in click-to-chat URLs.

Landing-page price and wasPrice are PKR 9,977 in shared/business.json. Registration remains PKR 500, total PKR 10,477. Other plan prices are unchanged. Browser tests checked native link/new-tab destinations with WhatsApp requests intercepted, not actual sending of messages or WhatsApp account availability.

## Updated larger-plan prices

Multi-page website: PKR 58,999 + PKR 3,000 registration = PKR 61,999. Web app interface: PKR 80,999 + PKR 5,000 registration = PKR 85,999. Both price and wasPrice updated centrally; browser-verified card prices, totals and WhatsApp message amounts.

## Clearly labelled demonstration timer

Plans 02 and 03 now include a 22-hour looping Demo countdown. The timer is explicitly disclosed as a repeating demo that does not affect prices or availability. It starts per page mount, uses elapsed clock time, and is shared between those two cards. No discount, deadline or booking restriction was added; all five prices are unchanged. Browser tests simulated ticking and a complete 22-hour cycle and checked placement, disclosures and mobile width.

## Personal first-visit timer (replaces demo loop)

Plans 02 and 03 now share a personal 22-hour countdown, stored in browser localStorage under webent:visitor-countdown:v1. It starts at first visit on that browser, persists across refreshes and tabs, then disappears permanently while the stored expiry remains. It does not loop. The visible text states that prices stay the same; no price/availability deadline is claimed. If storage is blocked the timer is omitted rather than restarting on each refresh. Clearing site storage or switching browsers creates a new visitor; this is browser-local, not account-based tracking. Tests simulated a full expiry, reload before/after expiry, a separate visitor, and unchanged prices.

## Timers removed

Removed both countdown displays, the timer interval/storage logic and countdown styles. All five plans, prices, WhatsApp links and other features remain unchanged. Previously stored timer timestamps are no longer read or used. TypeScript, production build and browser checks passed.

## Multi-page price updated

Multi-page website price is now PKR 33,399. Registration stays PKR 3,000; total is PKR 36,399. Price and wasPrice updated centrally; card, total and WhatsApp amounts verified. All other prices unchanged.

## Cobalt / cream / lime creative direction

User-selected new palette: cobalt #2949ee, cream #f8f6ed, lime #dcff6b and navy text #17265d. Includes full-width cobalt hero, warm cream background, expressive Syne headings, lime featured plan and call-to-action panel, stronger graphic borders and offset shadows, and alternating section surfaces. New style overrides are in src/styles/studio.css. No services, prices, WhatsApp destinations or timer state were changed. Typecheck, build and desktop/mobile interaction checks passed.

## Supplied logo

Replaced the text-built header/footer logo with the user-uploaded lime transparent wordmark, unchanged at public/brand/webent-wordmark-transparent.png. Navy backing keeps the lime logo legible against the cream page. Verified both images load and mobile layout does not overflow.

## Phone-first layout update

Added src/styles/mobile.css to improve the phone experience without changing desktop composition: larger readable copy, full-width touch-friendly CTAs, horizontal design-format tabs, clear Before/Redesigned controls, simplified decorative hero elements, one-column benefits/plans, larger theme filters, FAQ rows and palette controls. Added a safe-area-aware fixed mobile action bar for plan navigation and WhatsApp, hidden while a preview dialog is open. Mobile menu stacking/anchor clearance fixed. All five prices and WhatsApp number remain unchanged; no timers were reintroduced.

Browser tests passed at 320, 360, 375, 390, 430, 768 and 1440px. Checks included horizontal overflow, all prices, menu navigation, sticky-bar anchor clearance, native WhatsApp destinations with requests intercepted, theme palette dialog/actions, canvas tabs and key touch targets. These are simulated browser viewport tests, not physical-device certification.

## Mobile section bar fits the screen

Replaced the horizontal section-link strip at widths <=1000px with a native Jump-to-section picker labelled ON THIS PAGE. It stays in the viewport, tracks the active section and scrolls selected content below the sticky bar. Desktop links remain unchanged. Browser tests at 320, 360, 390, 430, 768, 1000, 1024 and 1440px verified fitting navigation, section selection and no horizontal page overflow.

## Balanced phone composition

Added src/styles/balance.css to unify the phone type scale, section rhythm, 16px outer gutters, card padding/radii, button sizes, plan hierarchy and footer alignment. Reduced miniature-editor chrome and decorative weight, shortened preview cards without hiding any plans, and kept the section picker and bottom action bar. Desktop is unchanged. Verified responsive layouts/interactions at 320, 360, 375, 390, 430, 768 and 1440px, unchanged prices, WhatsApp links, palette controls and no timers.

## User reference colours restored

Colours sampled from the supplied mobile.png reference: warm off-white #f9f9f4, charcoal #20271f, soft sage #eaf0df, muted sage #f0f1e9 and lime #d4f577. Removed the cobalt scheme from the page chrome and restored light sections, charcoal buttons, sage pricing and a lime closing panel. The current balanced layout, uploaded lime logo, all prices, section picker and WhatsApp functionality remain unchanged. Original/Sage/Lavender concept palettes remain functional. Final colour overrides are in src/styles/reference-colours.css. Mobile/desktop checks passed at 320, 360, 375, 390, 430, 768 and 1440px.

## Dedicated tablet and desktop balance pass

Added src/styles/wide-layout.css with rules scoped to >=761px. Desktop (>=1101px) now uses a compact split hero, a consistent 1200px content width, equal-width plan cards with the final two centered, and readable supporting text. Tablet (761–1100px) uses two-column theme/plan grids with centered final cards and a stacked FAQ. Wider sections have aligned gutters and consistent spacing/type. Phone rules, selected reference colours, uploaded logo, prices, no-timer state and WhatsApp links remain intact.

Typecheck and production build passed. Responsive interaction tests passed at 320–1440px; additional checks at 761, 768, 900, 1000, 1001, 1024, 1101, 1280, 1440 and 1920px verified equal card widths, unclipped action labels, navigation fit and desktop hero proportions.

## Canva-homepage-inspired rebuild

Replaced the layered studio/editor-style homepage with a clean, original homepage composition: centred headline, a website-link field that prepares the WhatsApp inquiry, a four-category selector, large theme previews, explicit large section headings and concise copy. The main page now uses src/styles/homepage.css plus the existing preview illustration and recolouring rules rather than the accumulated layout-override stylesheets. Desktop inline Themes/Pricing/FAQ navigation and the second section navigation bar are not rendered; phones retain a compact menu and bottom action bar. Before/after comparison is in the Why redesign section, not the hero.

The user-selected cream/charcoal/sage/lime palette, uploaded logo, all five plan prices and registration fees, WhatsApp number, functioning Original/Sage/Lavender preview palettes, no-timer state and design-only scope are preserved. No claims of Canva affiliation are made.

Typecheck/build and browser tests passed at 320, 360, 390, 430, 768, 1024, 1440 and 1920px. Tests checked category filtering, all three theme palettes, before/after, unchanged prices, website-link inclusion in WhatsApp inquiries, native external-link destinations with intercepted requests, FAQ expansion, mobile navigation, hidden desktop menu/dock and horizontal overflow.

## Softer homepage hover effects

Replaced rotating category icons and image jumps with subtle desktop hover feedback: soft image outline/shadow, a Preview overlay, a small 2px card lift and gentle button/plan highlights. Keyboard focus reveals the same preview affordance. Pointer hover effects are limited to hover-capable fine pointers; touch preview taps remain unchanged. Reduced-motion preferences suppress movement. Build/typecheck and desktop/keyboard/mobile interaction checks passed.

## Designer-studio direction informed by Canva trends

Reviewed https://www.canva.com/design-trends/ and drew on Rebel by Design (expressive editorial typography), Slow Burn (handcrafted/paper details), and Codebreaking (playful digital accents). This is an original Webent composition, not copied Canva artwork or an affiliation claim. New styles are in src/styles/trends.css.

Updated the homepage from design-tool language to a website design/redesign studio: an oversized GOOD BUSINESS / BETTER WEBSITES headline, a handmade annotation and studio seal, tactile portfolio-style concept cards, clearer numbered sections, and an editorial call-to-action. Category filters now sit with the concept work. Preserved the selected cream/charcoal/sage/lime palette, supplied logo, all five plans/prices/registration fees, WhatsApp messages, functioning colour palettes, before/after comparison and no-timer state. Concept examples remain clearly identified, not passed off as client results.

Build/typecheck and interaction tests passed at 320, 360, 390, 430, 768, 1024, 1440 and 1920px. Additional typography-fit checks caught and fixed the expanded-font headline and narrow FAQ sizing.

## Responsive trend styling, negative space and useful interaction

Added src/styles/interaction.css with responsive spacing to separate sections, cap reading widths, group related controls and leave clear space around primary actions. Kept the editorial/craft/interface trend direction across phone, tablet and desktop.

Added a genuine before/after reveal slider with native range control, keyboard access and Before/Redesigned shortcuts. Added an optional five-scope plan finder that recommends the matching existing scope, shows its configured price and fee, highlights the corresponding card and links to it. It does not hide plans, change prices, claim popularity or create urgency.

Browser interactions/overflow checks passed at 320–1920px, including all original palettes, filters, WhatsApp inquiry links, unchanged prices and no timers. Additional tests covered keyboard/pointer comparison input, native touch input on a phone viewport, plan selection, matched-card anchors and component fitting. No conversion increase is claimed without real-world analytics.
