# SmartWise

SmartWise is a Hebrew-first shopping assistant for the Israeli market.

## Current stage
This first version is a responsive front-end prototype. It uses clearly labelled demo products and prices; it does **not** fetch live store prices yet.

## Planned features
- Compare product prices across Israeli retailers
- Track prices and notify about drops
- AI shopping advice and review summaries
- Suspicious-deal signals
- Personal shopping budget
- Compare shipping costs
- Barcode scanning

## Free-first architecture
- Front end: static HTML, CSS and JavaScript
- Hosting: GitHub Pages
- Future API: Cloudflare Workers
- Initial data: JSON
- Future collection: official APIs and product feeds where available

## Run locally
Open `index.html` in a browser.

## Next milestones
1. Build and refine the responsive interface.
2. Add a product catalogue and comparison data model.
3. Connect permitted retailer feeds/APIs.
4. Add price history and alerts.
5. Add optional AI shopping guidance.

Never commit passwords, API keys, access tokens, or other secrets. Store future secrets in the relevant hosting provider's secret settings.
