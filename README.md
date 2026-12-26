# André Lukas — Independent Web Engineering & Design Portfolio

**Live Website:** [https://lksolucoestec.github.io/Developerwebsite/](https://lksolucoestec.github.io/Developerwebsite/)

> Premium websites for service brands that need to look established and convert enquiries.

I’m **André Lukas** (LKS Soluções Tecnológicas), a Brazil-based creative developer building fast, art-directed websites and landing pages with **React, Next.js and TypeScript** — collaborating remotely with clients worldwide (async-friendly overlap across US and European time zones).

---

## Positioning & Services

Four fixed-outcome packages focused on authority and lead conversion:

1. **Premium Business Websites** — Institutional flagships designed to establish credibility and generate qualified enquiries.
2. **Sales & Lead-Capture Landing Pages** — Conversion-led pages with sharp copy hierarchy, fast load times, and clear enquiry flows.
3. **Website Redesign** — Strategic visual, UX, and performance overhauls replacing outdated websites.
4. **Motion & Interactive Experiences** — Purposeful 60fps micro-interactions, WebGL/Three.js accents, and scroll choreography.

**Core Stack:** `React / Next.js / TypeScript / Tailwind CSS / Node.js / Supabase / APIs / Technical SEO`

---

## Selected Work

- **[Rogers Miniaturas](https://lksolucoestec.github.io/rogersminiatura/)** — Automotive & collectible storefront concept (Ford Mustang hero, dark crimson/obsidian UI, scale selector & garage storytelling).
- **[AIWebStudio](https://www.aiwebstudio.com.br/)** — Creative technology studio & AI-assisted web presence. Its English positioning serves broader studio, product, and global client acquisition goals.
- **NOVA® Digital Studio** — Explicitly labelled **R&D Concept (Non-Client)**. Independent visual direction & shader/motion study with an interactive case study modal.

---

## Architecture (Zero-Bundler Static Stack)

Designed specifically for reliable, fast subpath hosting on **GitHub Pages** with no build step required:

| Layer | Implementation |
| --- | --- |
| **Markup & SEO** | Semantic HTML5, Open Graph, canonical URL, `Person` & `ProfessionalService` JSON-LD |
| **Styling** | Modular CSS3 (`tokens.css`, `base.css`, `layout.css`, `components.css`, `motion.css`, `responsive.css`) |
| **Visual System** | Obsidian `#09090B`, Elevated Dark `#111115`, Editorial Ivory `#F5F4F0`, restrained single accent `#C7FF00` |
| **Scripts** | Pure Vanilla JS ES Modules (`main.js`, `nav.js`, `scene-3d.js`, `motion.js`, `cases-modal.js`) |
| **3D & Motion** | **Three.js** & **GSAP + ScrollTrigger** loaded via native `<script type="importmap">` CDN |
| **Resilience** | Per-module error boundaries, DPR capped at `1.5`, hidden-tab pause, WebGL context-loss & CSS gradient fallback, `prefers-reduced-motion: reduce` support, safe scroll reveals |

### Directory Structure

```text
.
├── index.html
├── css/
│   ├── tokens.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── motion.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── nav.js
│   ├── scene-3d.js
│   ├── motion.js
│   └── cases-modal.js
├── assets/
│   ├── icons/
│   ├── images/
│   ├── fonts/
│   └── videos/
├── .env.example
├── .gitignore
└── README.md
```

Legacy React/Vite/AI Studio sandbox files and superseded drafts are archived outside deployment in `_archive_sandbox/` (listed in `.gitignore`).

---

## Local Development & GitHub Pages Deployment

### Run Locally

Because this site uses native ES Modules (`<script type="module">`), serve it over HTTP rather than opening `index.html` directly via `file://`:

```bash
# Option A: VS Code Live Server extension (right-click index.html -> Open with Live Server)

# Option B: Node static server
npx serve .
```

### Deploy to GitHub Pages

1. Push the root contents (`index.html`, `css/`, `js/`, `assets/`, `README.md`, `.gitignore`) to the `main` branch of `LkSolucoesTec/Developerwebsite`.
2. In the GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** → branch `main` → folder `/ (root)`.
4. Save and wait for the deployment to finish at:
   **`https://lksolucoestec.github.io/Developerwebsite/`**

All asset, stylesheet, and module paths use relative `./` references so they resolve cleanly under the `/Developerwebsite/` subpath.

---

## Contact

- **WhatsApp:** [wa.me/5511961608885](https://wa.me/5511961608885)
- **Email:** [lkssoltech@gmail.com](mailto:lkssoltech@gmail.com)
- **GitHub:** [github.com/LkSolucoesTec](https://github.com/LkSolucoesTec)
- **Studio:** [aiwebstudio.com.br](https://www.aiwebstudio.com.br/)
- **LinkedIn:** [linkedin.com/in/andrelkstech](https://www.linkedin.com/in/andrelkstech)

---

© 2026 **André Lukas** · **LKS Soluções Tecnológicas**. All rights reserved.
