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
