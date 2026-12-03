# Japan Auto Imports — Static Website

Minimal one-page site for importing JDM cars and kei trucks from Japan to Canada.

## Files

- `index.html` — full page structure
- `styles.css` — all styling
- `script.js` — cost calculator + mobile nav + contact form (mailto)

No build step. No dependencies. No external images, fonts, or trackers — works offline after download.

## What was fixed from the first local-AI version

- **Photos:** the three "placeholder" photos were actually a Mercedes-AMG GT, a Porsche Panamera, and a Chevrolet Camaro — wrong cars for kei trucks and a Lapin. Removed all Unsplash hotlinks. Cards now use an honest built-in grey placeholder ("Photo coming soon") until you add real photos.
- **Prices:** the cards said $8,900 / $9,400 / $7,200 with no basis — those numbers did not match the calculator. They are now calculator-derived landed estimates from the real Japan prices: Clipper ¥350,000 → $6,727, Hijet ¥390,000 → $7,134, Lapin ¥198,000 → $5,180. Labelled as estimates, not asking prices.
- **Calculator hint:** it claimed typical kei trucks are ¥700,000–¥1,200,000, about 2–3× the actual cars on the page. Replaced with the three real Japan prices, plus quick-fill buttons on each card and under the calculator. Default is now ¥350,000 (Clipper) instead of an unrelated ¥950,000.
- **15-year rule example:** was March 2011 → March 2026. Now March 2012 → March 2027, matching the 2012 cars on the page.
- **Footer:** removed the unfinished "since [year]".
- **Small fixes:** calculator now ignores negative JPY input; added an inline SVG favicon (no file needed); mobile menu button now has `aria-controls`; visible focus outlines on links/buttons/inputs.

Left alone: hero text, 5 steps, FAQ content, calculator formula, colours, fonts, layout, mailto contact form — all matched the brief and were verified.

## Calculator formula (as specified)

Car price JPY ÷ 111 = car price CAD, + $2,100 RoRo shipping + $100 AC tax + $600 port/broker = subtotal, then 5% GST + 8% Ontario RST on the subtotal.

Check: ¥350,000 → $3,153 + $2,800 = $5,953 subtotal + $298 GST + $476 RST = **$6,727**. ¥390,000 → **$7,134**. ¥198,000 → **$5,180**.

## Publish free on GitHub Pages

1. Create a new GitHub repository (public).
2. Upload these three files to the root of the repo.
3. Go to **Settings → Pages**.
4. Under "Source", choose **Deploy from a branch** → branch `main` → folder `/ (root)`.
5. Save. Your site will be live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## Publish free on Netlify Drop (fastest, no account setup for a preview)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the folder containing `index.html`, `styles.css`, and `script.js` onto the page.
3. Site is live instantly on a `*.netlify.app` address. Claim it / add a custom domain later from the free Netlify dashboard.

## What to replace later

- **Photos:** in `index.html`, replace each grey `.car-photo-placeholder` div with an `<img>`, e.g. `<img src="images/clipper.jpg" alt="2012 Nissan Clipper" loading="lazy" width="600" height="400">`, and put the file in an `images/` folder. Remove the "Photo coming soon" badge on that card when you do.
- **Prices:** when a car is landed, replace the "Estimated landed" line with your asking price, and update the Japan price if it changed.
- Email address (`hello@japanautoimports.ca`) in the contact section and in `script.js`.
- Business name if you change it (search-and-replace "Japan Auto Imports").

## Notes

- Exchange rate in the calculator is fixed at 1 CAD = 111 JPY (as specified).
- Taxes: 5% GST + 8% Ontario RST on the subtotal (car + shipping + fees).
- Contact form uses `mailto:` — no backend required.
