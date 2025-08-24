# DaylightEstates — Static Landing Site

A fast, responsive static site for a DFW-based real-estate investment company. Built with semantic HTML, vanilla CSS, and minimal JS.

## Local Preview

- Option 1: Double-click `index.html` to open in your browser.
- Option 2: Use a simple local server (recommended for routing/headers):
  - Python 3: `python3 -m http.server 8080` then open `http://localhost:8080`
  - Node (npx): `npx serve .` then open `http://localhost:3000` (port may vary)

## Files

- `/index.html` — main landing page
- `/assets/styles.css` — styles with CSS variables and responsive layout
- `/assets/main.js` — mobile nav, smooth scroll, form validation + simulated submit
- `/de_logo.png` — primary company logo (PNG)
- `/assets/logo.svg` — legacy monogram (unused by default)
- `/favicon.svg` — favicon (reuses logo mark)
- `/privacy.html` — privacy policy
- `/terms.html` — terms of use
- `/sitemap.xml` — sitemap
- `/robots.txt` — robots file

## Lead Form Integrations (Optional)

Simulated success is enabled by default. To integrate:

- EmailJS:
  - In `index.html`, uncomment the EmailJS script and replace:
    - `PUBLIC_KEY`, `SERVICE_ID`, `TEMPLATE_ID`
  - In `assets/main.js`, uncomment the `emailjs.send(...)` call and ensure `templateParams` match your template fields.

- Formspree:
  - Replace the placeholder endpoint `https://formspree.io/f/FORM_ID`
  - Use `fetch` in `assets/main.js` or swap the form `action` and `method` attributes.

## WhatsApp CTA

- The WhatsApp link in the Hero uses a placeholder number.
- Replace the number in `index.html` with your E.164 WhatsApp business number:
  - Example: `https://wa.me/15551234567?text=...`

## SEO

- Update `og:url` and `og:image` in `index.html` to match your domain and preview image.
- JSON-LD covers Organization and LocalBusiness with `areaServed: DFW, TX`.

## Tracking (Optional)

- Google Analytics 4: replace `G-XXXXXXXXXX` and uncomment the script in `index.html`.
- Meta Pixel: replace `000000000000000` and uncomment the snippet.

## Deploy

- Netlify (drag‑and‑drop):
  - Go to https://app.netlify.com/drop
  - Drag the project folder; Netlify will host it automatically.

- GitHub Pages:
  - Push this folder to a GitHub repo.
  - In repo Settings → Pages:
    - Set Source to “Deploy from a branch”
    - Select `main` (or your default) and `/ (root)`
    - Save and wait for build to finish.

- Any static host:
  - Upload the files as‑is. No build step is required.

## License

All rights reserved by DaylightEstates. Replace contact details and numbers as needed.
