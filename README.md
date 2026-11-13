# Nay Min Thar — Portfolio

A responsive, static portfolio built with HTML, CSS, and a small amount of JavaScript. No build step or package installation is required.

## Pages

- `index.html`: introduction, CoMatch and AI-Connect projects, background, experience, contact.
- `comatch.html`: project case study, individual contributions, team credit, screenshot gallery, expandable engineering notes.
- `ai-connect.html`: visual NUS IT project case study with project role, saved-draft status, light/dark openings, member benefits, example event cards, and a manual empty state.
- `resume.html`: updated, printable résumé. Use **Print / Save as PDF** for a PDF copy.

## Preview

Run `python serve.py`, then open http://127.0.0.1:4173. The preview binds only to your computer and exposes only website files. You can also open `index.html` directly; email copying may need a local server or HTTPS.

## Editing

- Update written content in the HTML pages. Keep résumé and portfolio dates in sync.
- Edit colours, spacing, typography, and responsive layouts in `styles.css`.
- The portfolio uses a dark-only charcoal and electric-blue theme. Shared background, surface, text, border, and accent colours are defined in `styles.css` under `:root`.
- Homepage project cards use a 40/60 information/preview split on desktop and stack below 900px. Screenshots retain their original colours and fit inside the preview without cropping.
- `resume.css` explicitly keeps the printable résumé light with green accents. When changing shared typography, check its print layout as well as the three portfolio pages.
- Update the stylesheet, script, and favicon version suffixes together across the homepage and case studies when publishing a design update, so returning visitors fetch current assets.
- Add screenshots under `assets/`. CoMatch's interactive gallery labels and sources are in `script.js`; AI-Connect's figures and captions are in `ai-connect.html` and its homepage cover is in `index.html`.
- AI-Connect's opening screenshots share an equal-width comparison in the case-study header. `.opening-comparison` in `styles.css` gives both images the same aspect ratio without cropping; the existing gallery rule stacks them below 700px.
- Add future project articles under the selected-work section when ready, and include each new page in `serve.py`'s `PUBLIC` set for local preview.
- AI-Connect's role is a project contribution description, not a confirmed employment title. Keep its saved-draft status until launch is confirmed. Six user-provided screenshots are included at the portfolio owner's request. Do not include intranet URLs, editing links, or internal source files.
- Google Fonts supplies Manrope and DM Sans, with local font fallbacks if unavailable.

## Live site

The current portfolio is published at https://naymin-gif.github.io/portfolio/ through GitHub Pages.

## Publishing updates

Upload only these public files to a new portfolio repository or static host:

- `index.html`, `comatch.html`, `ai-connect.html`, `resume.html`
- `styles.css`, `resume.css`, `script.js`
- `assets/`

GitHub Pages publishes the repository's `main` branch from the root folder. Pushing a new commit to `main` updates the live site automatically. Relative asset paths work under the project repository URL.

Do not publish `tmp/`, which contains local reference extraction and QA files. It is excluded by `.gitignore`. No credentials are required by this website. No analytics or contact-form backend are included; the email link opens the visitor's email application.

## Content provenance and review notes

Content is based on the supplied résumé, the 45-page CoMatch project document, and the user's date corrections. CoMatch screenshots were supplied by the owner on November 13, 2026 and copied unchanged to assets/comatch-*.png, replacing the earlier document extracts. The homepage gallery and case study show Spaces, Posts, Chat, and Profile. The live deployment redirected to sign-in during review; authenticated workflows were not independently tested.

- Orbital: May–August 2026. CCAs: August 2025–May 2026.
- Contributions follow the project log's **Nay** column, with explicit credit for the teammate's authentication, dashboard, and UI work.
- Apollo 11 was described as a proposed achievement level, so it is not claimed as an award.
- GPA is omitted because the supplied résumé was described as outdated.
- The printable résumé omits the phone number and adds documented project technologies and completed contributions. The original PDF is unchanged.
- The email is from the résumé. The personal GitHub profile uses the owner account from the CoMatch repository, and the LinkedIn profile was provided by the portfolio owner.
- Reflection and introductory copy are drafted for owner review. No user counts, performance metrics, or unverified awards are claimed.
- AI-Connect screenshots were provided by the owner on November 13, 2026 and copied unchanged to `assets/ai-connect-*.png`. Captions identify draft example events and the manual empty-state workflow. No NUS page was accessed or modified to obtain them.
