# KNISI Nexus website
Static, responsive, English-language template. No dependencies or build step.

## Preview
Open `index.html` in a browser. All paths are relative; local preview works without a server.

## Publish on GitHub Pages
1. Create a GitHub organization or choose the existing club organization.
2. Create a public repository named `<organization>.github.io` for the root site (or any repository for a project site).
3. Upload the contents of this folder to the root of the repository, including `.nojekyll`.
4. Open Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save.

## Edit content
- `data/content.js`: research areas, publications, people, news. Example schemas are included as comments. Keep the lists empty until verified records are available.
- `index.html`: introduction, navigation, contact, links and affiliation.
- `assets/style.css`: layout and colors (CSS variables at the top).
- `assets/mark.svg`: temporary logo; replace with official branding.

Before publishing, confirm the official English name, research area labels, public contact address, logo and permission to publish member photos and profiles. The current website is a single page with anchor navigation. Publications support search and year filtering. No analytics, cookies, external font services or backend are included.

## Content update (December 2026)

- 49 distinct research records from the 2025 and 2026 reports (18 dated 2025, 29 from the 2026 report, plus two HICSS 2026 entries from the 2025 report). The revised ICAART papers retain their 2026–2027 date range.
- Contributor names are not complete bibliographic author lists. DOI links, publication status at record level, and the current NCN project stage are not verified; no invented links or status claims are included.
- Community directory is based on the Teams roster and confirmed board/supervisor. Check permission for public listing and formal membership before publishing. Private contact details are excluded.
- Only documented news and project details are included; individual research grants are distinguished from funding awarded to the club itself.

## Language and identity
The official logo is stored in `assets/logo.webp`. The PL/EN button switches all interface and editorial content; publication titles and venue names retain their original wording. Use `?lang=pl` or `?lang=en` to link directly to a language. The browser remembers the last choice. Update both `data/content.js` and `data/i18n.js` when adding translated research, projects or news (translation arrays use the corresponding record order).
