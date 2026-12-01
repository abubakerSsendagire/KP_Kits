# KP Kits Collection — website

Static site: plain HTML, CSS and JavaScript. No build step, no server code, no database.

| File | Purpose |
|------|---------|
| `index.html` | Home, catalogue with filters (club, year, size, price), size guide, FAQ |
| `designer.html` | Live jersey preview, quote calculator, WhatsApp order hand-off |
| `js/data.js` | **Owner content:** jerseys, prices, price rules, WhatsApp number |
| `js/common.js` | Jersey artwork (SVG), quote calculation, WhatsApp link |
| `js/catalogue.js` | Catalogue and filters |
| `js/designer.js` | Preview canvas, design image, design link, order message |
| `img/` | Owner's own jersey photos (optional) |

## Run locally

```bash
python -m http.server 8765 --directory website
```

Then open http://localhost:8765

## Before going live

1. Put the owner's real WhatsApp number in `js/data.js` (`whatsapp: "2567XXXXXXXX"`).
2. Replace the sample prices and price rules with the owner's confirmed values.

## Deploy for free

- **Netlify Drop:** drag the `website` folder onto https://app.netlify.com/drop
- **GitHub Pages:** push this folder to a repository, then Settings → Pages → deploy from the main branch.

The design link stores the whole design in the URL, so no customer data is saved anywhere.
