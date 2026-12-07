# Nay Min Thar — Portfolio

A responsive, static portfolio built with HTML, CSS, and a small amount of JavaScript. No build step or package installation is required.

## Pages

- `index.html`: introduction, selected projects in order (TuteeDex, CoMatch, AI-Connect), background, experience, contact.
- `tuteedex.html`: completed CS2103T case study, AB3 foundation credit, individual contributions, team credit, application screenshots, engineering decisions, and evidence links.
- `comatch.html`: project case study, individual contributions, team credit, screenshot gallery, expandable engineering notes.
- `ai-connect.html`: released NUS IT project case study with a live website link, project role, earlier light/dark design iterations, member benefits, example event cards, and a manual empty state.
- `assets/Nay-Min-Thar-Resume.pdf`: the owner's supplied FlowCV résumé, copied unchanged. All résumé links open or download this PDF.
- `resume.html`: forwards older bookmarks to the same current PDF, with open/download fallback links.

## Preview

Run `python serve.py`, then open http://127.0.0.1:4173. The preview binds only to your computer and exposes only website files. You can also open `index.html` directly; email copying may need a local server or HTTPS.

## Editing

- Update written content in the HTML pages using verified project dates. Résumé content and the downloadable PDF are maintained separately.
- Edit colours, spacing, typography, and responsive layouts in `styles.css`.
- The portfolio uses a dark-only charcoal and electric-blue theme. Shared background, surface, text, border, and accent colours are defined in `styles.css` under `:root`.
- Homepage project cards use a 40/60 information/preview split on desktop and stack below 900px. Screenshots retain their original colours and fit inside the preview without cropping.
- To update the résumé, replace `assets/Nay-Min-Thar-Resume.pdf` with the approved PDF and update its content-hash query suffix in all four portfolio pages and `resume.html`. This refreshes cached downloads without modifying the supplied document. `resume.css` is retained from the former printable HTML résumé; the current download does not depend on it.
- Update the stylesheet, script, and favicon version suffixes together across the homepage and case studies when publishing a design update, so returning visitors fetch current assets.
- Add screenshots under `assets/`. TuteeDex's unmodified application screenshots and full-size links are in `index.html` and `tuteedex.html`. `.desktop-preview` preserves the desktop screenshot's natural proportions. CoMatch's interactive gallery labels and sources are in `script.js`; AI-Connect's figures and captions are in `ai-connect.html` and its homepage cover is in `index.html`.
- AI-Connect's opening screenshots share an equal-width comparison in the case-study header. `.opening-comparison` in `styles.css` gives both images the same aspect ratio without cropping; the existing gallery rule stacks them below 700px.
- Add future project articles under the selected-work section when ready, and include each new page in `serve.py`'s `PUBLIC` set for local preview.
- AI-Connect's role is a project contribution description, not a confirmed employment title. The owner confirmed release on December 8, 2026 and authorized the live link https://nusitintranet.nus.edu.sg/gen-ai/ai-connect/ on the homepage and case study. Six user-provided screenshots show earlier design iterations. Do not include editing links or internal source files. Do not infer a launch date from the confirmation date.
- Google Fonts supplies Manrope and DM Sans, with local font fallbacks if unavailable.

## Live site

The current portfolio is published at https://naymin-gif.github.io/portfolio/ through GitHub Pages.

## Publishing updates

Upload only these public files to a new portfolio repository or static host:

- `index.html`, `tuteedex.html`, `comatch.html`, `ai-connect.html`, `resume.html`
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


## TuteeDex provenance

Completed five-member CS2103T brownfield project, September–November 2026. The team adapted [SE-EDU AddressBook-Level3](https://github.com/se-edu/addressbook-level3); AB3's foundation and teammates' features are credited separately from Nay's extensions. The requested role is **Software Developer & Scheduling and Tracking Coordinator**. The project About Us page lists Nay as Developer with Scheduling and Tracking and Testing responsibilities.

Verified on 13 November 2026 against local Git history, source/tests, project documentation, and GitHub's repository, release, PR/review, issue, and milestone APIs:

- [Team repository](https://github.com/AY2627S1-CS2103T-F13-2/tp), created 14 September 2026; [v1.6 release](https://github.com/AY2627S1-CS2103T-F13-2/tp/releases/tag/v1.6), published 3 November 2026.
- [User Guide](https://ay2627s1-cs2103t-f13-2.github.io/tp/UserGuide.html), [Developer Guide](https://ay2627s1-cs2103t-f13-2.github.io/tp/DeveloperGuide.html), and [Nay's contribution page](https://ay2627s1-cs2103t-f13-2.github.io/tp/team/naymin-gif.html). All returned HTTP 200 during verification.
- Edit extensions: PRs [#50](https://github.com/AY2627S1-CS2103T-F13-2/tp/pull/50), [#60](https://github.com/AY2627S1-CS2103T-F13-2/tp/pull/60), and [#94](https://github.com/AY2627S1-CS2103T-F13-2/tp/pull/94). Tags and tag filtering: [#87](https://github.com/AY2627S1-CS2103T-F13-2/tp/pull/87) and [#93](https://github.com/AY2627S1-CS2103T-F13-2/tp/pull/93).
- Sorting and integration: [#131](https://github.com/AY2627S1-CS2103T-F13-2/tp/pull/131). This owns presentation sorting, printed-index integration, and preserving stored/CSV order; original grouping, weekly scheduling, and saved-view restoration were teammates' work.
- Coordination: [closed milestones](https://github.com/AY2627S1-CS2103T-F13-2/tp/milestones?state=closed) v1.1–v1.6 identify `naymin-gif` as creator. Shared Add/Edit contract [#47](https://github.com/AY2627S1-CS2103T-F13-2/tp/issues/47), alpha-testing plan [#102](https://github.com/AY2627S1-CS2103T-F13-2/tp/issues/102), and the review on [#143](https://github.com/AY2627S1-CS2103T-F13-2/tp/pull/143#pullrequestreview-5692132948) support coordination/review claims.
- Repository workflow: Nay opened/merged [setup PR #1](https://github.com/AY2627S1-CS2103T-F13-2/tp/pull/1), integrating the upstream MarkBind migration. The underlying migration commit was authored by `damithc`; the case study does not claim Nay authored it or created AB3.
- Additional fixes: mixed filters #178, summary positioning #174, subject spacing #177, null JSON #175, and CSV formula-cell encoding #226. Logic UML #118 and landing page #186 support documentation claims.
- No test totals, coverage percentages, performance metrics, adoption figures, or awards are claimed. The case study describes tests that exist in the repository, rather than presenting a historical full-suite count as a current result.

Screenshots are genuine application captures, copied without edits:

| Portfolio asset | Local source in the TuteeDex workspace | Caption scope |
| --- | --- | --- |
| `assets/tuteedex-overview.png` | `final-audit-74563917/docs/images/Ui.png` | Team application overview with six sample students; 960 × 680. |
| `assets/tuteedex-subjects.png` | `final-audit-74563917/docs/images/ListSubjects.png` | Team's default subject-grouped view; 960 × 760. Does not claim that sorting is active in this capture. |
| `assets/tuteedex-sorted.png` | `pe-response-20261110/run/issue-16-sorted-list.png` | v1.6 application after `sort o/desc` then `list`; 986 × 603. `PeIssueProbe.java` verifies the leading balance order and unchanged student data before capturing it. |

All screenshots show sample data. Homepage and case-study links open the original images at full size. No generated app mockups or cropped screenshots are used.
