# DioRamaStudio — Implementation Plan

A photography studio website with an immersive 3D experience (Three.js) that also **sells website design services** (packages, ready-made templates, custom projects), built on Vite.

---

## 1. Project Overview

| Item | Detail |
|---|---|
| **Brand** | DioRamaStudio |
| **Business** | Photography studio + website design services (sold online) |
| **Core experience** | A 3D "diorama" world: a miniature studio the visitor explores by scrolling and clicking. The same world shows both photography work and website design work |
| **Build tool** | Vite |
| **3D engine** | Three.js |
| **Primary goals** | 1) Wow-factor brand impression 2) Showcase photography and web design portfolio 3) Turn visitors into web design clients (and photo clients) |

### Assumptions (please confirm — see Section 14)
- The main thing being **sold is website design**: fixed-price packages, optional ready-made templates, and custom project quotes.
- Photography stays as the studio's origin and credibility: a photo portfolio plus optional photo session booking.
- Main audience is in Indonesia (IDR, local payment methods), with the site ready for international visitors.
- The 3D experience must never block contacting, ordering, or paying — a lightweight 2D fallback is always available.

---

## 2. Goals & Success Metrics

**Goals**
1. Make the brand memorable through a signature 3D diorama scene.
2. Prove web design skill by making the site itself the best portfolio piece.
3. Provide a frictionless path: browse → choose a package → brief → pay deposit.
4. Stay fast and usable on mid-range mobile phones.

**Metrics**
- Largest Contentful Paint (LCP) < 2.5 s on 4G mobile
- 3D scene stable at 60 FPS desktop / 30+ FPS mid-range mobile
- Initial JS bundle < 250 KB gzipped (3D code lazy-loaded)
- Lighthouse: Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95
- Tracked from launch: package page views, brief-form completion, deposit payments, WhatsApp/contact clicks

---

## 3. Tech Stack

### Frontend
| Layer | Choice | Reason |
|---|---|---|
| Bundler / dev server | **Vite** | Fast HMR, simple config, great asset handling |
| Language | **TypeScript** | Safer 3D and state code |
| 3D | **Three.js** | Core requirement |
| Animation | **GSAP** (+ ScrollTrigger) | Scroll-driven camera and UI choreography |
| Smooth scroll | **Lenis** | Smooth, 3D-friendly scroll |
| Post-processing | **postprocessing** (pmndrs) | Depth of field, vignette, bloom — photography feel |
| Styling | **Tailwind CSS** or CSS modules | Fast UI for non-3D pages |
| Routing | Lightweight router (Path A) or React Router (Path B) | See note below |

> **Framework note:** Two valid paths.
> - **Path A (recommended for focus):** Vite + vanilla TypeScript + Three.js. Lightest and most control.
> - **Path B:** Vite + React + React Three Fiber (R3F) + Drei. Faster for complex UI (configurator, dashboard), slightly heavier.
>
> This plan is written for **Path A**.

### Backend / Commerce (decoupled, headless)
| Need | Suggested option |
|---|---|
| Portfolio, packages, templates, orders | **Supabase** (Postgres + Storage) or **Sanity** / **Strapi** |
| Payments (Indonesia) | **Midtrans** or **Xendit** (QRIS, VA, e-wallets, cards) |
| Payments (international) | **Stripe** (optional) |
| Serverless API | **Vercel/Netlify Functions** or **Cloudflare Workers** |
| Email | **Resend** or **Brevo** (inquiry, invoice, order confirmations) |
| Image/video hosting | **Cloudinary** or **Cloudflare Images/Stream** |
| Analytics | **Plausible** or **GA4** |

### Tooling
ESLint, Prettier, Vitest (unit), Playwright (E2E), Husky + lint-staged, GitHub Actions (CI).

### Hosting
**Cloudflare Pages** or **Vercel** (static frontend + serverless functions), with a CDN for 3D assets.

---

## 4. Creative Concept: "The Diorama"

The brand name suggests a miniature world — use it.

**Hero scene:** A floating miniature studio on a dark, softly lit stage: backdrop paper roll, softbox lights, a camera on a tripod, a framed-photo shelf, and a desk with a monitor/laptop. The camera orbits gently; light follows the cursor. The idea: *"We capture the image — and build the website that shows it."*

**Scroll journey (single continuous camera path; full detail in Section 4.1):**
1. **Intro** — Studio diorama, logo reveal, "Enter the studio".
2. **Photo portfolio wall** — Camera glides to a curved wall of floating framed photos. Hover = tilt + zoom; click = fullscreen viewer.
3. **Web design desk** — Camera moves to the desk where monitors/laptops show website projects (screenshots or video textures). Click a screen = case study.
4. **Packages** — Floating 3D "package cards" (e.g., Landing Page, Company Profile, Photographer Portfolio, E-commerce) with price and "Choose package".
5. **Templates (optional, post-MVP)** — Shelf of ready-made website templates as small monitor mockups, each linking to a normal product page with demo and checkout.
6. **About** — Behind-the-scenes corner with the team.
7. **Contact / Start a project** — Camera pulls back; the project brief form appears as an overlay.

**Photography-inspired effects:**
- Depth-of-field focus pulls when hovering a photo or screen
- Camera "shutter flash" transition between sections
- Film grain + subtle vignette (toggleable)
- Light-beam / dust particles from studio lights

**Design tokens (draft):** dark neutral base (#0B0B0C), warm accent (#F2B66D), off-white text (#F4F1EA). Display font + clean sans-serif body. To be finalized in design phase.

### 4.1 Homepage Sections (Detailed)

Each section has a 3D layer (canvas) and an HTML overlay (text, buttons, forms). Every section also needs a Lite-mode equivalent that works with no 3D.

#### Section 1 — Intro (Hero)
- **Purpose:** Explain the brand in 5 seconds: a photography studio that also builds websites.
- **3D:** Miniature studio floating on a dark stage (camera, softbox lights, desk with monitor). Slow camera sway; light follows the cursor (device tilt or gentle auto-drift on mobile).
- **Overlay:** Logo, headline (e.g., "We capture the image. We build the website."), buttons **Enter the studio** and **Start a project**.
- **Interaction:** Logo reveal during loading; first scroll starts the camera journey.
- **Fallback:** Static hero image with the same text and buttons.

#### Section 2 — Photo Portfolio Wall
- **Purpose:** Show photography skill as proof of quality.
- **3D:** Curved wall of floating framed photos (instanced). Hover tilts the frame and pulls focus (depth of field); neighbors blur slightly.
- **Overlay:** Category label (Wedding, Portrait, Product) and a "View all photography" link to `/photography`.
- **Interaction:** Click opens a fullscreen viewer with next/previous, arrow keys, and close.
- **Content needed:** 12–20 best photos with alt text.
- **Mobile:** Fewer frames; tap instead of hover.

#### Section 3 — Web Design Desk
- **Purpose:** The main business section — show website design work.
- **3D:** Camera moves to a desk with 3–5 monitors/laptops showing looping previews (screenshots or short videos as textures).
- **Overlay:** Project name, type (company profile, store, portfolio), and a short result line.
- **Interaction:** Hover brings a screen forward; click opens the case study (`/work/:slug`) or the live site.
- **Content needed:** At least 3 projects with screenshots or short screen recordings.
- **Note:** 3D shows previews only; the real site opens in a normal page.

#### Section 4 — Packages
- **Purpose:** Convert interest into an order.
- **3D:** One floating card per package (e.g., Landing Page, Company Profile, Photographer Portfolio, Online Store); the card under the cursor lifts and glows.
- **Overlay:** Price, inclusions, delivery time, and revisions for the focused package, plus **Choose package**.
- **Interaction:** Choosing a package goes to `/order` with it preselected; "Compare all packages" opens `/packages`.
- **Rule:** Displayed prices must come from the same data the server uses at checkout.

#### Section 5 — Templates (optional, post-MVP)
- **Purpose:** Passive income from ready-made designs.
- **3D:** Shelf of small monitor mockups, one per template.
- **Overlay:** Template name, price, license type, "Live demo" link.
- **Interaction:** Click leads to the template product page (demo, cart, checkout).
- **Plan:** Excluded from the MVP; if skipped, the camera goes from Packages straight to About.

#### Section 6 — About
- **Purpose:** Build trust by showing who is behind the studio.
- **3D:** Behind-the-scenes corner (workbench, tripod, mood board).
- **Overlay:** Story, 3–4 key numbers (years, projects, clients), the 4-step process (Brief → Design → Review → Delivery), and 2–3 testimonials.
- **Content needed:** Photo of you/the team and real client quotes.

#### Section 7 — Contact / Start a Project
- **Purpose:** Final conversion point.
- **3D:** Camera pulls back to show the full diorama; "shutter" flash on entry.
- **Overlay:** Short brief form (name, email, package, budget, message), WhatsApp and email buttons, social links.
- **Interaction:** Submit sends the inquiry and shows a thank-you state. The full multi-step brief lives on `/order`.
- **Fallback:** Fully functional with no 3D.

#### Across all sections
- Sticky **Start a project** button always visible.
- Progress indicator showing position in the journey.
- Section anchors (`/#packages`, `/#contact`) so links and bookmarks work.
- Reduced-motion users and low-end devices get Lite mode: a normal scrolling page with the same content.

---

## 5. Site Map & Pages

| Route | Purpose | 3D? |
|---|---|---|
| `/` | Immersive scroll experience | Full 3D |
| `/work` | Web design case studies (filter by type) | Light 3D hover |
| `/work/:slug` | Case study: problem, design, result, live link | Minimal |
| `/photography` | Photo portfolio grid (Wedding, Portrait, Product…) | Light 3D hover |
| `/packages` | Website design packages, features, pricing, comparison | Optional |
| `/packages/:slug` | Package detail + "Order / Request quote" | No |
| `/templates` & `/templates/:slug` | Ready-made templates with demo preview (optional) | Small mockup viewer |
| `/order` | Package choice → brief form → deposit payment | **No 3D** |
| `/cart` & `/checkout` | Only if templates are sold | **No 3D** |
| `/booking` | Photo session booking (optional) | No 3D |
| `/about` | Story, team, process | Light |
| `/contact` | Contact + WhatsApp | No |
| `/legal/*` | Terms, privacy, refund, revision policy | No |

**Principle:** Order, payment, and contact pages are plain, fast, and accessible. 3D is for storytelling and previews.

---

## 6. Architecture

### 6.1 Folder structure

```
dioramastudio/
├─ public/
│  ├─ models/            # .glb (Draco/Meshopt compressed)
│  ├─ textures/          # .ktx2 / .webp
│  ├─ hdr/               # small environment maps
│  └─ draco/             # decoder files
├─ src/
│  ├─ main.ts
│  ├─ app/
│  │  ├─ router.ts
│  │  ├─ store.ts        # order/cart, UI, quality settings
│  │  └─ config.ts
│  ├─ three/
│  │  ├─ Experience.ts   # singleton: renderer, scene, camera, loop
│  │  ├─ Renderer.ts
│  │  ├─ Camera.ts       # camera rail / path controller
│  │  ├─ World/
│  │  │  ├─ Studio.ts
│  │  │  ├─ PhotoWall.ts
│  │  │  ├─ WebDesignDesk.ts   # monitors showing projects
│  │  │  ├─ PackageCards.ts
│  │  │  ├─ TemplateShelf.ts
│  │  │  └─ Lights.ts
│  │  ├─ effects/        # postprocessing, particles, grain
│  │  ├─ utils/          # Resources loader, Sizes, Time, Debug
│  │  └─ shaders/        # .glsl files
│  ├─ ui/                # HTML overlay components
│  ├─ pages/             # non-3D pages
│  ├─ api/               # client for serverless endpoints
│  ├─ styles/
│  └─ types/
├─ functions/            # serverless: create-payment, webhook, inquiry
├─ tests/
├─ vite.config.ts
├─ tsconfig.json
└─ implementationPlan.md
```

### 6.2 Key technical decisions
- **Single `Experience` class** owns renderer, scene, camera, and render loop; modules subscribe to `tick` and `resize` events.
- **HTML overlay for UI** (text, buttons, forms) on top of the canvas — better accessibility and SEO than in-canvas text.
- **Scroll → progress (0..1)** drives a camera spline (`CatmullRomCurve3`) and section timelines via GSAP.
- **Website previews in 3D:** use optimized screenshots or short looping video as textures on monitor meshes (`VideoTexture`). Avoid live iframes inside WebGL; link out to the real site or case study page instead.
- **Lazy loading:** page shell loads first; 3D chunk loads dynamically (`import()`) with a branded loader.
- **Asset pipeline:** `.glb` with Draco/Meshopt, textures as KTX2/WebP, `gltf-transform` in an npm script.
- **Quality tiers:** detect device and set `low | medium | high` (pixel ratio cap, shadows, post-processing on/off).
- **State:** small store for order selection (and cart if templates are sold), persisted in `localStorage`.

---

## 7. Commerce Design (Selling Website Design)

### What is sold
1. **Fixed-price packages** (primary) — e.g., Landing Page, Company Profile, Photographer Portfolio Site, Online Store. Each lists pages, revisions, delivery time, hosting/domain options, and add-ons.
2. **Custom project quote** — for requirements outside packages, via a detailed brief form.
3. **Ready-made templates** (optional) — digital products with demo, license, and download after payment.
4. **Add-ons** — extra pages, SEO setup, maintenance plan, product photography bundle (cross-sell with the studio).

### Order flow (packages)
1. Visitor picks a package (3D scene or `/packages`).
2. **Brief form:** business info, goals, reference sites, page list, deadline, budget, file/logo upload.
3. Server validates and creates an **order/project** with a price computed server-side (package + add-ons).
4. Customer pays a **deposit** (e.g., 30–50%) via Midtrans/Xendit; remaining balance invoiced at delivery.
5. Webhook confirms payment → order marked paid → confirmation email to customer + notification to the studio.
6. Studio manages the project (status: *Brief received → Design → Review → Revisions → Delivered*). MVP: manage in the CMS/dashboard; later: a client portal with status and file sharing.

### Order flow (custom quote)
Brief form → studio receives inquiry (email + dashboard) → quote sent → customer accepts → invoice/deposit payment link.

### Order flow (templates, optional)
Cart → checkout → payment → webhook → signed, expiring download link + license key by email.

### Data model (draft)
- `packages` (id, name, slug, description, price, deposit_percent, delivery_days, revisions, features[])
- `addons` (id, name, price)
- `templates` (id, title, slug, price, demo_url, preview_media, license, file_ref)
- `projects` (id, customer, package_id, addons[], brief{}, total, status, notes)
- `orders` / `payments` (id, project_id or items, amount, type: deposit|balance|template, status, payment_ref)
- `inquiries` (id, customer, message, budget, status)
- `work_items` (id, title, type, images/video, tech, live_url, featured)
- `photo_items` (id, title, category, images, tags, featured)
- `bookings` (optional photo sessions: id, date, time, customer, status)

### Security
- Never trust client-side prices — recompute totals server-side.
- Verify webhook signatures; make handlers idempotent.
- Validate and virus-scan uploads; restrict file types and size.
- Rate-limit order/inquiry endpoints; add bot protection (Turnstile).
- Secrets only in server environment variables.

---

## 8. Performance Plan

**Budgets**
- Draw calls < 150, triangles < 300k (desktop), < 120k (mobile)
- Total 3D assets < 8 MB desktop / < 4 MB mobile (compressed)
- Textures max 2048px (hero), 1024px (props); preview videos short, muted, compressed

**Tactics**
- Compress meshes and textures; reuse materials; `InstancedMesh` for repeated frames
- Bake lighting/AO into textures; limit real-time shadows
- Cap device pixel ratio (`Math.min(devicePixelRatio, 2)`, lower on low tier)
- Pause rendering when tab is hidden or canvas is offscreen
- Dispose geometries/materials/textures when leaving a scene
- Lazy-load portfolio images/videos with responsive `srcset` and blur-up placeholders
- `stats.js` / `lil-gui` in dev only

---

## 9. Accessibility, SEO & Fallbacks

- **`prefers-reduced-motion`:** disable camera auto-motion, scroll-jacking, and flashes.
- **Keyboard navigation:** section skip links; order and contact fully keyboard-operable.
- **Fallback mode:** if WebGL is unsupported or the device is very low-end, show a static 2D version with the same content; users can also toggle "Lite mode".
- **Alt text and captions** for all images; text alternatives for video previews.
- **SEO:** real HTML content for each section (not only in canvas), semantic headings, meta/Open Graph tags, `sitemap.xml`, structured data (`LocalBusiness`, `Service`/`Offer`, `Product` for templates). Pre-render key pages (e.g., `vite-ssg`) for packages, work, and photography.
- Sound (ambient/shutter click): off by default with a clear toggle.

---

## 10. Phased Roadmap

> Timeline assumes one developer full time plus part-time design. Adjust to your team.

### Phase 0 — Discovery & Design (Week 1)
- [ ] Confirm scope, packages and pricing, payment provider, content inventory
- [ ] Moodboard, logo usage, color/typography
- [ ] Wireframes for all pages; storyboard of the 3D scroll journey
- [ ] Define package structure and brief-form questions
- [ ] Decide Path A vs Path B
- **Deliverable:** approved design direction + storyboard

### Phase 1 — Project Setup (Week 1–2)
- [ ] `npm create vite@latest dioramastudio -- --template vanilla-ts`
- [ ] Install: `three`, `gsap`, `lenis`, `postprocessing`, `@types/three`
- [ ] ESLint/Prettier/Husky, path aliases, env handling
- [ ] CI pipeline (lint, type-check, build) + preview deploys
- [ ] Base layout, router, global styles
- **Deliverable:** deployed empty shell with CI

### Phase 2 — 3D Foundation (Week 2–3)
- [ ] `Experience` class: renderer, camera, resize, render loop
- [ ] Resource loader (GLTF + Draco + KTX2) with progress events
- [ ] Lighting, environment map, tone mapping, color space
- [ ] Debug tools (lil-gui, stats) — dev only
- [ ] Branded loading screen
- **Deliverable:** placeholder studio scene at 60 FPS

### Phase 3 — Hero Studio Diorama (Week 3–4)
- [ ] Model/optimize the studio diorama (Blender → glTF), including camera and desk/monitor
- [ ] Idle animations (camera sway, light flicker, particles)
- [ ] Cursor-reactive lighting and parallax
- [ ] Logo reveal and intro timeline
- **Deliverable:** polished hero section

### Phase 4 — Scroll Journey & Portfolios (Week 4–6)
- [ ] Camera spline + scroll binding (Lenis + GSAP ScrollTrigger)
- [ ] Photo wall with instanced frames; hover/click via raycaster
- [ ] Web design desk: monitors with screenshot/video textures; click opens case study
- [ ] Fullscreen viewer (HTML overlay) with keyboard support
- [ ] Depth-of-field focus effect and shutter transition
- [ ] Portfolio data from CMS
- **Deliverable:** end-to-end scroll experience for both portfolios

### Phase 5 — Packages & Templates (Week 6–8)
- [ ] 3D package cards and `/packages` pages with comparison table
- [ ] Add-on selector and live price summary
- [ ] (Optional) Template shelf, demo preview, license info
- [ ] CMS integration for packages, add-ons, templates
- **Deliverable:** browsable packages (and templates)

### Phase 6 — Order, Brief & Payments (Week 8–10)
- [ ] Multi-step brief form with file upload and validation
- [ ] Serverless functions: create project/order, create payment, webhook, inquiry
- [ ] Midtrans/Xendit (optional Stripe) integration, sandbox testing
- [ ] Deposit + balance invoicing; email notifications
- [ ] Custom quote flow
- [ ] Admin: manage inquiries, projects, and status (CMS or protected panel)
- [ ] (Optional) Template checkout with signed download links
- **Deliverable:** working order and payment flow in sandbox

### Phase 7 — Polish, QA & Optimization (Week 10–11)
- [ ] Performance pass against budgets; device testing (low/mid/high; iOS Safari, Chrome Android)
- [ ] Accessibility audit, reduced-motion, Lite mode
- [ ] SEO, structured data, OG images, sitemap, analytics
- [ ] Cross-browser fixes; error monitoring (Sentry)
- [ ] E2E tests for brief → deposit payment
- **Deliverable:** release candidate

### Phase 8 — Launch & Post-launch (Week 12)
- [ ] Switch payment to production, final webhook verification
- [ ] DNS, SSL, redirects, caching headers, CDN config
- [ ] Soft launch → monitor → public launch
- [ ] Backlog: client portal, blog, testimonials, multi-language, maintenance subscriptions
- **Deliverable:** live DioRamaStudio website

---

## 11. Testing Strategy

| Type | Tool | Scope |
|---|---|---|
| Unit | Vitest | Price calculation (package + add-ons), validation, utils |
| E2E | Playwright | Browse → choose package → brief → deposit (sandbox); inquiry |
| Visual/perf | Lighthouse CI, manual FPS profiling | Budgets in Section 8 |
| Device | Real devices + BrowserStack | iOS Safari, Android Chrome, low-end phones |
| Accessibility | axe, keyboard-only walkthrough | All non-3D pages + overlays |

---

## 12. Risks & Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Heavy 3D hurts mobile performance | High | Quality tiers, budgets, Lite mode, lazy loading |
| 3D hurts SEO/accessibility | Medium | HTML overlay content, pre-rendering, semantic markup |
| Visitors admire the 3D but don't order | High | Clear package CTAs in every section, sticky "Start a project" button, plain `/packages` page |
| Scroll-jacking annoys users | Medium | Natural scroll bound to camera, skip links, reduced-motion |
| 3D asset creation delays | High | Start modeling early; stylized low-poly + baked lighting |
| Scope creep from custom client requests | Medium | Clear package definitions, revision limits, written brief and quote approval |
| Payment edge cases (webhooks, duplicates) | High | Idempotent handlers, sandbox E2E tests, logging |
| Large images/videos slow the site | Medium | CDN optimization, responsive sizes, short compressed previews |

---

## 13. MVP vs Later

**MVP**
- Hero diorama + scroll journey
- Photo portfolio and web design case studies
- Packages pages + brief form + deposit payment
- Custom quote inquiry
- Lite mode, SEO basics, analytics

**Later**
- Ready-made template store with license delivery
- Client portal (project status, feedback, file sharing)
- Maintenance/hosting subscription plans
- Photo session booking and print sales
- Blog and stories; multi-language (Bahasa Indonesia / English)

---

## 14. Open Questions

1. Is website design the **only** thing sold online, or do you also want photo sessions/prints sold on the site?
2. Do you sell **fixed packages**, **custom quotes**, **ready-made templates**, or a mix?
3. Which **package types and price ranges** (e.g., landing page, company profile, e-commerce)?
4. Do you take a **deposit** upfront? What percentage?
5. Do you have a **3D modeler/designer**, or should the scene use a simple stylized look with baked textures?
6. Preferred **payment provider** (Midtrans, Xendit, Stripe, manual bank transfer/WhatsApp)?
7. Who will **manage content and orders** — do you need a dashboard for non-developers?
8. **Languages:** Bahasa Indonesia, English, or both?
9. **Vanilla Three.js (Path A)** or **React Three Fiber (Path B)**?
10. Do you already have a **logo, brand colors, domain, portfolio (photos and websites)**?
11. Target launch date and budget range?

---

## 15. Quick Start Commands

```bash
# 1. Create project
npm create vite@latest dioramastudio -- --template vanilla-ts
cd dioramastudio

# 2. Install core dependencies
npm install three gsap lenis postprocessing
npm install -D @types/three lil-gui vitest playwright eslint prettier

# 3. Run dev server
npm run dev

# 4. Build for production
npm run build
npm run preview
```

---

*Document version: 1.2 — DioRamaStudio sells website design services; homepage sections detailed in 4.1. Update the checklists and open questions as decisions are made.*
