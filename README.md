# Q-AI Website — Visual Update

A responsive static website for Q-AI. Includes:
- Expanded explanation of Q-AI and the Quora AI experimental multi-agent research prototype.
- Updated founders and contact email.
- Multi-tone visual system: violet, blue, aqua, pink, and amber.
- Responsive layout and image-led sections.
- Micro-interactions, animated buttons, hover-responsive cards, and image skeleton shimmer.
- GSAP, Motion for JavaScript, and Lenis smooth scrolling.
- Reduced-motion fallback for accessibility.

## Files
- `index.html` — page content and structure
- `style.css` — design system, layout, responsive styles, shimmer and hover effects
- `script.js` — navigation, image loading, GSAP, Motion, Lenis, and micro-interactions

## Deploy to the existing Vercel project
1. Extract this ZIP.
2. Open your GitHub repository: `pratamavivo2025-hub/qai-initiative.github.io`.
3. Replace the existing `index.html`, `style.css`, and `script.js` with these three files.
4. Commit the changes to `main`.
5. Vercel should automatically start a new deployment from the connected GitHub repository.
6. Wait until the deployment is marked **Ready**, then open `https://q-ai-one.vercel.app`.

No build command, database, environment variables, or API keys are needed. The animation libraries and stock photos are loaded from external CDNs, so visitors need an internet connection to load those assets.

## Notes
- The Quora AI section is described as an experimental prototype, not as a live AI chat hosted by this informational website.
- Public contact email: `Pratamavivo2025@gmail.com`.
- Founders displayed: `Gugu & Xfixcy`.
- The photo URLs point to Unsplash image assets and are loaded remotely.
