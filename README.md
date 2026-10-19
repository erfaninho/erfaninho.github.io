# Erfan Echresh’s portfolio

A personal portfolio for Python and full-stack engineering roles, built with React, TypeScript, Vite, and GSAP. It deploys as a static site on GitHub Pages.

## Local development

Use Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open http://127.0.0.1:3000/. The public identity, portrait, and contact defaults are already configured. Copy .env.example to .env only to override them.

## Portfolio structure

- A wide typographic hero and manually controlled project-preview carousel.
- A four-panel profile grid with the owner-supplied pixel portrait and engineering/research background.
- Motion Dynamics, Teknik by Rally Form, and Rastaar as the three featured projects.
- Separate project pages with contribution, implementation, technology, outcome, and live website links.
- An index for the earlier commerce, reservation, and medical-data projects.
- Work history, education, a keyboard-accessible capabilities accordion, and contact.
- A black and white interface across light and dark themes, full-color imagery, visible keyboard focus, and a static reduced-motion experience.
- A floating, rounded 3D character that follows the visible section and answers questions from the portfolio.

The motion includes masked name reveals, an image entrance, scroll-linked preview movement, word reveals, and stacked project cards. GSAP effects revert when their component unmounts or a media query changes.

## Editing content

Edit src/content.ts. Each project has a featured flag, category, image caption, role, outcome, highlights, and links. Its name creates its case-study URL. Images belong in public/ and should use a compressed format.

Keep project illustrations labelled as illustrations or concepts. The Motion Dynamics cover is a real interface capture; the Teknik cover is a generated tennis illustration; Rastaar’s cover is a generated seller dashboard illustrating order tracking, subscriptions, AI artwork generation, and account security from the project description. It uses sample data and is not an authentic product capture. Real Teknik and Rastaar product captures can replace these covers.

The owner-supplied avatar is public/erfan-pixel-portrait.png. It appears in the profile panel, inline heading portrait, and favicon. Its curly hair, glasses, beard, and colors also inform the stylized 3D guide. Pixelated rendering keeps the original artwork crisp, and the previous portrait is retained in public/icon2.jpg.

The Teknik image-generation prompt is in public/project_samples/teknik-serve-color.prompt.txt. The generated cover is public/project_samples/teknik-serve-color.webp. The earlier monochrome version is retained beside it. Rastaar’s built-in ImageGen cover is public/project_samples/rastaar-seller-workspace.webp, with its exact prompt in the adjacent rastaar-seller-workspace.prompt.txt; the earlier concept image is retained. Outfit is hosted locally through Fontsource, with its license in public/licenses/outfit-font.txt.

## Interactive portfolio guide

The guide is a local portfolio conversation, not a live chat or a general AI service. Typed questions and follow-ups use the project, experience, and education data in src/content.ts. Nothing is sent to a chat service. Its short prompts and intent handling live in src/lib/portfolioGuide.ts; usePortfolioContext tracks the visible section and the front project card, including GSAP-pinned cards. Scrolling updates the guide even when the section query in the URL stays unchanged.

The Three.js scene loads separately. src/lib/guideCharacter.ts builds a friendly toy-style figure from rounded geometry, with soft curls, round glasses, simple eyes, and a fixed smile. The guide gently floats, turns toward the pointer, blinks, and gestures during conversation. Visitors can drag it, move it with arrow keys, reset its position with Home, pause animation, minimize it, or clear the conversation. Reduced motion freezes the model; unavailable WebGL falls back to the existing portrait. The render loop stops in hidden tabs, and minimizing releases GPU resources.

## Validation

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

The tests cover the requested project selection, contribution wording, live destinations, image assets, unique case-study paths, GitHub Pages asset paths, visible-section selection, and grounded portfolio conversations. TESTING.md records visual checks and the design review.

## GitHub Pages

The workflow in .github/workflows/deploy.yml runs tests, builds, and deploys dist/ when main is pushed. In the repository’s Settings → Pages, select GitHub Actions as the source.

Hash routing keeps home, contact, project, and API pages working when refreshed on static hosting. The Vite base is relative so the site also supports repository subpaths.

## Contact and the optional API tool

Contact opens a draft in the visitor’s email app. It does not claim to submit a message to a server.

The retained /api route loads separately from the portfolio. Its API key is entered at runtime and is never saved. Do not put credentials into VITE_ variables: they are included in public client bundles. Rotate the previously embedded API key before publishing.

## License

MIT for the project. The font retains its own bundled license.
