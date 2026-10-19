# Portfolio validation

Validation date: 14 October 2026.

## Automated checks

- npm run typecheck
- npm test: nine tests across three suites
- npm run build
- git diff --check
- The GitHub Pages workflow runs the tests before building.

## Browser checks

The homepage was measured at 1440×900, 768×1024, and 390×844. All headings fit within two lines. No horizontal overflow, broken images, hidden content, or measured contrast failures remained.

Manual checks covered desktop and mobile project filters, the Teknik case-study route and live website link, the project preview carousel, keyboard operation of the capabilities accordion, contact field input, and the theme control. The contact form was not submitted during testing.

Reduced-motion checks passed at 1440px and 390px in both light and dark themes: the name, text, imagery, and project cards remain visible; no project pinning or transform animation runs.

The project-card wrapper keeps GSAP’s pinning changes inside a stable React-owned element. Cycling all desktop filters and navigating to a project after pinning showed no rendering errors.

The home wordmark and footer’s return-to-top link were checked after scrolling. Repeated navigation to the same section query is handled through the router’s location key, and both actions returned the page to scroll position zero.

## Design review

The requested gpt-taste draw used seed 201: cinematic center, Outfit, inline images, a carousel, horizontal accordions, scrubbing words, and stacked cards. The carousel uses project evidence because no client testimonials were supplied.

The supporting design-taste draw selected “Type and nothing else”, seed 1476490164. Its type-led principle guides the composition. The requested gpt-taste architecture and the owner’s monochrome direction take precedence over conflicting blueprint details.

Idea: the connection between movement, data, and useful software runs from the Motion Dynamics report to Teknik’s tennis analysis and the computational neuroscience background.

The live elements are the project-preview carousel, discipline filter, and capabilities accordion, all using real portfolio content.

Three review passes corrected the tablet heading, reduced the number of type sizes, and strengthened the requested motion. Final self-review: design 7.8, usability 8.3, creativity 7.2, content 7.8; weighted score 7.83/10. Real Teknik and Rastaar product captures remain the main opportunity to strengthen the evidence.

The latest browser inspector reported zero failures and one warning. No unrelated stock footage was introduced where authentic product recordings were unavailable. The source linter warns about Outfit; it is the font selected by the explicitly requested gpt-taste skill.

## Final palette and images

The final requested presentation uses a black and white interface with full-color imagery. All interface colors are achromatic, including backgrounds, headings, buttons, links, focus outlines, panels, and the footer in both themes. The established layouts, typography, and motion remain in place. The temporary blue, sage, and sand tokens and category-specific color styles were removed.

The owner-supplied pixel portrait, Motion Dynamics capture, and Rastaar seller-workspace illustration display their full colors. Teknik uses a color edit made with built-in ImageGen, saved as public/project_samples/teknik-serve-color.webp, with the exact prompt in the adjacent teknik-serve-color.prompt.txt. The previous monochrome version is retained.

The final palette passed the production build and git diff --check. Browser checks at 1440px and 390px in both themes found no chromatic interface text or backgrounds, low-contrast text, horizontal overflow, grayscale image filters, hidden motion content, or reduced-motion pinning. The responsive inspector also passed at 768px. The image assets and project content were preserved; the nine content and routing tests passed during the preceding revision.

Palette review, round 1:

- Seen in one second: the owner’s name in monochrome, followed by the colorful Motion Dynamics report.
- Idea: movement and analysis connect the analytics interface, tennis court, and engineering/research background; their natural colors now help carry that connection.
- Live thing: project-preview carousel and project filters.
- Layouts: centered hero, dense profile grid, stacked project stories, experience list, education columns, capabilities accordion, and split footer invitation.
- Self-review: design 7.9, usability 8.3, creativity 7.2, content 7.8; weighted score 7.87/10. No caps applied.
- The neutral interface leaves the portrait, report charts, tennis court, and Rastaar visual as the sources of color. No further palette defects were observed in the screenshots. Authentic Teknik and Rastaar product captures remain the main opportunity to strengthen the project evidence.

## Pixel portrait

The supplied 460×460 PNG was copied unchanged to public/erfan-pixel-portrait.png and verified byte-for-byte against the attachment. It is configured for the profile panel, inline heading avatar, and favicon. The round inline avatar shows the full face; image-rendering: pixelated preserves the artwork’s crisp edges. Both portrait elements have the correct intrinsic dimensions, and the main image has an explicit pixel-art description for screen readers.

The production build passed. Desktop and phone checks at 1440px and 390px in both themes confirmed the new image loads in both portrait locations, the favicon points to it, no grayscale filter is applied, headings remain within two lines, and there are no broken images, horizontal overflow, or measured contrast failures. All four rendered views were inspected.

## Rastaar image update — 16 October 2026

Replaced the generic concept cover with a built-in ImageGen seller-workspace illustration based on the recorded job description: order tracking, digital collectibles, subscriptions, AI artwork generation, and email/SMS account verification. The image uses explicitly labelled sample data, and the shared caption reads “Seller dashboard · Illustrative interface” in the carousel, project card, and case study. The 1586×992 WebP is 133,776 bytes; its exact prompt is saved beside it. The previous image remains available.

The nine content and routing tests, production build, and git diff --check passed. Browser checks at 1440px and 390px confirmed the correct asset and caption, no grayscale filter, no broken images or horizontal overflow, and no measured text-contrast failures. The desktop case-study cover now retains the entire interface instead of cropping its top and bottom. The filtered project card and preview-carousel image were also inspected in the live preview.

## Floating voxel guide — 16 October 2026

This initial appearance was replaced by the rounded character described below after the owner's visual feedback.

Added a real Three.js voxel bust derived from public/erfan-pixel-portrait.png. The rendered model contains 4,860 voxel instances, preserving the reference portrait’s colors, glasses, hair, beard, and shirt, with depth added to the head and facial features. The guide uses a separate lazy-loaded scene and keeps all conversation on the site, as selected by the owner.

The visible-section tracker was checked through the profile, work experience, education, skills, footer, and each of the three featured project cards. Manual scrolling changed the guide correctly to Motion Dynamics, Teknik, Rastaar, studies, skills, and contact while the URL remained on the experience query. Typed “What did Erfan personally build here?” returned Rastaar’s implementation details. On the Teknik page, “Did he build the analysis model?” correctly credited AIMOCAP and described the mobile app and backend integration. Conversation history survived navigation, and current-context text and suggestions updated independently.

Browser interaction checks covered dragging without opening the conversation, keyboard Home position reset, pause/resume, minimizing and restoring the voxel scene, and the phone conversation layout. A 390×430 short viewport kept the viewing label, message history, suggested questions, and input visible. Desktop and phone screenshots were captured in both themes. The six-scene inspector verified actual WebGL rendering, voxel style, correct contextual text, visible default movement, static reduced motion, no horizontal overflow, no broken images, no measured contrast failures, and no runtime exceptions.

Screenshot frames independently verified motion: the animated avatar changed pixels within a 124×136 region between captures; the reduced-motion avatar’s two frames were identical. Screenshots and the detailed inspection output are saved under /home/md/.codex/visualizations/2026/10/14/01a13add-7e61-70c3-8d5c-e89995ebfbab/ as guide-*.jpg, guide-*-frame-*.png, and guide-verification.json.

All 20 tests, TypeScript compilation, the production build, and git diff --check passed. The guide tests cover viewport selection, pinned-card ordering, section prompts, project-specific contributions, follow-up context, contact/résumé links, AIMOCAP attribution, unsupported information, and ordinary question phrasing. Image loading or unavailable WebGL falls back to the supplied portrait; reduced motion and pause stop automatic animation. Scene cleanup disposes instanced meshes, shared geometry/materials, and the WebGL context.

Final phone conversation checks also passed at 390×740, 390×568, and 390×430: the panel and input stayed within the viewport; the visible avatar stayed below navigation, and compact views kept the current viewing label. Internal answer links opened the appropriate project and returned the phone guide to its compact presentation. Clearing the conversation removed all test messages. The viewport override was reset before leaving the homepage preview ready for review.

## Rounded guide character — 16 October 2026

Replaced the extruded pixel bust with a stylized character made from complete rounded shapes in src/lib/guideCharacter.ts. The portrait informs its curls, glasses, beard, shirt, and warm skin color. Simple eyes, a fixed smile, matte surfaces, softer lighting, and smaller head movements give the figure a gentler expression. The old voxel generator was removed; the conversation and positioning controls remain in place.

Desktop (1440×900, dark), phone (390×844, light), and reduced-motion desktop views were inspected. All three rendered the new 43-part model through WebGL, with the correct contextual text, no horizontal overflow, no broken images, no measured text-contrast failures, and no runtime exceptions. Full viewport frame captures confirmed visible character movement during normal use and identical character pixels with reduced motion. Live interaction checks verified a Python-experience answer and pause/resume; test messages were cleared and the conversation closed afterward.

All 20 tests, TypeScript compilation, the production build, and git diff --check passed. The new screenshots and inspection records are saved under /home/md/.codex/visualizations/2026/10/14/01a13add-7e61-70c3-8d5c-e89995ebfbab/ as guide-friendly-*.jpg, guide-friendly-*-frame-*.png, guide-friendly-verification.json, and guide-friendly-motion-check.json.

## Publishing checks

- Confirm that resume.pdf is the current résumé; the portfolio text now reflects the updated Motion Dynamics title and Teknik project.
- Replace project illustrations with authentic product captures when available.
- Rotate the legacy API key that was previously embedded in the repository.
