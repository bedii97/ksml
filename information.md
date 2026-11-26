Build an award-winning (Awwwards / FWA caliber), visually bold, motion-rich, mobile-first single-page showcase website with a working weekly blog section for **KSMileStudio**, an international **Health Tourism & Medical Concierge** brand, using **Astro (with TypeScript and Tailwind CSS)**, ready to deploy on **Vercel**, and engineered to scale into a multi-language platform (4+ languages) and eventually a moderated patient-experience / community module.

### 1. Brand Identity, Business Model & Positioning (Crucial Context)

- **Brand Name:** **KSMileStudio** (use "KSMileStudio" across the navbar wordmark, meta tags, copy, blog author attribution, legal footer, and pre-filled WhatsApp concierge messages).
- **Not a Single Clinic:** KSMileStudio is an elite **medical tourism facilitator & private concierge agency** that connects international and domestic patients with vetted, internationally accredited partner clinics and top surgeons, orchestrating the entire patient journey from initial medical evaluation and clinic matching to VIP airport transfers, 5-star accommodation, treatment coordination, and post-care follow-up.
- **Multi-Vertical Treatment Architecture:**
  - **Phase 1 Core Verticals:** **Dental Treatments** (implantology, aesthetic/digital smile design, porcelain veneers, full-mouth rehabilitation) and **Eye / Ophthalmology Treatments** (LASIK/SMILE laser vision correction, smart lens / trifocal cataract surgery).
  - **Future-Ready Expansion:** Architect the treatments/verticals TypeScript data schema cleanly so new medical branches—specifically **Plastic & Reconstructive Surgery**, hair transplantation, or aesthetic medicine—can be added solely by appending new data entries without refactoring layouts or components.
- **Aesthetic & Tone:** **Ultra-luxury, architectural minimalism, high-editorial sophistication**—resembling a Swiss private wealth firm or bespoke boutique hospitality rather than a sterile hospital brochure. High editorial restraint, dramatic negative space, crisp hairline borders (`1px`), premium contrast, and reassuring, authoritative copy.

### 2. Localization & Future Scaling (i18n)

- Implement active localization for **Turkish (`tr`)** and **English (`en`)** right now (defaulting to Turkish or clean locale switching, with an unobtrusive, refined language switcher in the header).
- Architect the i18n dictionary, Astro Content Collections, and routing/state helpers so expanding to **4+ languages** later (e.g., German `de`, Russian `ru`, Arabic `ar` with RTL readiness, French `fr`) requires only adding locale dictionaries and localized content entries.

### 3. Light & Dark Theme + Luxury Visual Identity

- Support **both Light and Dark modes** with a smooth, tactile theme toggle (`light` / `dark`), respecting `prefers-color-scheme` initially without FOUC (flash of unstyled content) and persisting user selection in `localStorage`.
- Curate an **editorial luxury color palette and typography pairing** tailored to both modes:
  - **Light Mode:** Warm Alabaster / Silk Ivory (`#F8F6F2`), Deep Obsidian ink (`#111215`), Warm Champagne Gold (`#B5945B`) and Mineral Slate accents.
  - **Dark Mode:** Deep Void Obsidian (`#0A0B0E`), Elevated Charcoal glass (`#13151B`), Brushed Champagne Gold (`#D4B475`) and Platinum highlights.
  - **Typography:** High-contrast editorial display serif (e.g., *Cormorant Garamond* or *Playfair Display*) paired with a geometric, ultra-clean modern sans-serif (e.g., *Plus Jakarta Sans* or *Inter*) and monospace accents (*JetBrains Mono*) for technical/medical metrics.

### 4. Patient Inquiry Form & Floating WhatsApp Concierge

- Include a **consultation / treatment inquiry form** tailored to KSMileStudio (allowing patients to select their interested vertical—Dental, Eye Care, or General Concierge Inquiry—preferred language, full name, phone/WhatsApp number, and medical notes) with real-time validation, subtle focus animations, and polished submission confirmation states.
- Include a **floating WhatsApp concierge button** across mobile and desktop with a pre-filled localized message referencing **KSMileStudio** (adapting dynamically to the active language) and sleek glassmorphic styling.

### 5. Phase 1 Scope: Single-Page Showcase + Weekly Blog (Community Later)

- **Single-Page Showcase Sections:**
  1. **Minimalist Sticky Glassmorphic Header:** Custom **KSMileStudio** typographic logo/monogram, clean anchor links (`Tedaviler / Treatments`, `Süreç / How It Works`, `Neden Biz / Why Us`, `Blog`, `İletişim / Contact`), theme toggle, language switcher, and a magnetic primary CTA (`Ücretsiz Ön Görüşme / Free Consultation`).
  2. **3D-Enhanced Editorial Hero with Interactive Showcase Carousel:** Full-bleed luxury hero anchored by an interactive **Three.js / WebGL 3D centerpiece** alongside a smooth vertical/horizontal interactive carousel showcasing core medical verticals (Dental & Eye Care) and VIP concierge privileges, paired with split-text masked headlines and consultation CTAs.
  3. **Medical Verticals & Treatments Showcase:** Interactive, filterable bento/editorial showcase for **Dental** and **Eye** treatments with 3D-tilt hover cards and expandable treatment detail drawers/modals, built from a modular schema ready for future **Plastic Surgery** additions.
  4. **The Concierge Journey (How It Works):** A scroll-driven, pinned or progress-line interactive timeline illustrating the 4-stage patient journey (1. Online Medical Assessment & Clinic Matching → 2. Tailored Treatment & Travel Plan → 3. VIP Arrival, Transfer & Partner Clinic Care → 4. Aftercare & Follow-up).
  5. **Partner Standards & Trust Highlights:** Why discerning patients trust KSMileStudio's curated network (JCI/ISO-accredited partner clinics, transparent all-inclusive packages, dedicated multilingual medical coordinators, end-to-end VIP logistics) with animated counter metrics.
  6. **Weekly Blog Preview ("Haftalık Blog"):** Editorial grid of recent articles on dental aesthetics, laser eye surgery guides, and medical travel insights.
  7. **Consultation & Contact Section + Minimalist Footer:** Inquiry form, direct concierge contact channels, Istanbul/Antalya medical hub context, and architectural footer with legal/privacy placeholders.
- **Weekly Blog (Included in Phase 1):** Full working blog system (`/blog` index + `/blog/[slug]` detail pages) powered by Astro Content Collections (Markdown/MDX) with localized support, category tags (`Dental`, `Eye Care`, `Medical Travel`), dynamic reading time, table of contents, and refined editorial typography. Include clean TypeScript interfaces/hooks for a future moderated patient-experience / community platform and optional headless CMS integration.

### 6. High-Craft 3D Graphics, Motion Choreography & Interactive Physics (Critical Requirement)

Do **not** rely on basic CSS `opacity` fades alone. Engineer a tactile, kinetic, high-craft motion system using **Three.js (WebGL)**, **GSAP (with ScrollTrigger)**, and **Lenis (smooth inertial scrolling)** while maintaining silky **60fps performance on mobile (`375px`+)** and strictly honoring `prefers-reduced-motion`:

1. **Interactive 3D WebGL Ambient Scene (Three.js):**
   - Build a lightweight, GPU-accelerated **Three.js** canvas in the Hero background featuring an abstract, sculptural **iridescent/frosted glass & brushed gold organic torus/ribbon or crystalline prism mesh** (symbolizing precision, clarity of vision, and aesthetic harmony).
   - Bind the 3D object to subtle **mouse/gyroscope parallax** and **scroll-linked camera/rotation choreography** (morphing angle, refraction/lighting, and position as the user scrolls past the Hero), adapting material lighting seamlessly between Light and Dark modes. Automatically pause rendering when offscreen (`IntersectionObserver`) and cap pixel ratio (`Math.min(window.devicePixelRatio, 2)`) for battery and mobile performance.
2. **Inertial Smooth Scrolling & Scroll Choreography (Lenis + GSAP ScrollTrigger):**
   - Integrate **Lenis** for buttery, weighted inertial scrolling across desktop and mobile.
   - Use **GSAP ScrollTrigger** for masked line-by-line typography reveals (`overflow: hidden` clip-path/translateY), scrubbed horizontal marquee/ticker bands (e.g., *"JCI ACCREDITED • VIP TRANSFERS • DIGITAL SMILE DESIGN • PRECISION OPHTHALMOLOGY"*), and a dynamic **SVG/Canvas scroll-progress laser line** that draws itself down "The Concierge Journey" timeline as the user scrolls.
3. **3D Perspective Tilt Cards & Magnetic Micro-Interactions:**
   - Implement hardware-accelerated **3D perspective tilt (`rotateX` / `rotateY`) with dynamic specular light sheen** on treatment cards and partner standard cards on pointer hover.
   - Add **magnetic pull physics** on primary CTAs, the language/theme toggles, and the floating WhatsApp concierge button.
4. **Hero Interactive Showcase Carousel:**
   - Fluid crossfade + scale/parallax transitions between slides, touch/swipe gesture support, animated SVG ring/bar progress indicators, and keyboard/button controls.
5. **Cursor-Following Ambient Glow & Custom Interactive Reticle:**
   - A refined radial champagne-gold aura following the cursor on desktop, paired with a subtle contextual cursor badge (e.g., *"Explore"*, *"View"*) over interactive cards (gracefully disabled on touch devices).
6. **Kinetic Crypto / Character-Scramble Text Reveal:**
   - Sleek character-scramble reveal animations triggered on scroll/viewport entry for editorial eyebrows, step numbers (`01`–`04`), and key statistical metrics that resolve cleanly into crisp typography.

### 7. Code Organization & Deliverables

- Structure the codebase cleanly (`src/layouts/`, `src/components/three/`, `src/components/ui/`, `src/components/sections/`, `src/content/blog/`, `src/data/`, `src/i18n/`, `src/scripts/`, `src/styles/`, `src/pages/`).
- Provide complete setup instructions, list all installed packages (`three`, `@types/three`, `gsap`, `lenis`, etc.), explain how the Three.js WebGL scene, GSAP/Lenis motion engine, theme system, i18n, modular treatment verticals, and weekly blog operate, and include a concise guide on adding new weekly blog posts or new medical verticals (like Plastic Surgery) later.
