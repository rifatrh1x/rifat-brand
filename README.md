# RIFAT — Living Machine

Brand site for **RIFAT**, the software and AI lab founded by Rifat Hosen in
Tangail, Bangladesh. Home of Rifav, Milr AI and RIFOI. Live: https://rifat-hosen.vercel.app

Plain HTML/CSS/JS, no build step. Open `index.html` or deploy the folder to
any static host (Vercel project: rifat-brand).

## How to customize
1. **Text, products, stats, links, AI demo answers** — edit `js/config.js` only.
2. **Colors** — CSS variables at the top of `css/style.css` (`--accent`, `--accent2`, …), light theme included.
3. **Sections / copy** — `index.html`; **animations** — `js/main.js`; **3D hero** — `js/three-scene.js`.
4. **Real Milr API** — replace `mockReply()` in `js/main.js` (marked in code) with a fetch to the Milr endpoint.
5. **Numbers** — `stats` in `js/config.js`. Real counts only, update by hand.
6. **Images** — `founder.jpg`, `og-image.png`, icons in the root folder.
7. Keep `google3e9e218e721e26ad.html` (Search Console verification) when deploying.
