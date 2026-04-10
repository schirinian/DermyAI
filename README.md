# Acne Routine Builder

A self-contained front-end app that guides users through:

- taking or uploading a photo of the acne region
- answering detailed skin and routine questions
- generating a tailored AM / PM / body routine
- viewing real over-the-counter product recommendations with official buy links

## What it includes

- Multi-step intake flow with live profile summary
- Local photo preview that stays in the browser
- Safety guardrails for severe acne, scarring, pregnancy, and prescription use
- Rules-based product matching for acne type, climate, sensitivity, and ingredient avoids
- Copyable routine output

## Files

- `index.html` - app structure
- `styles.css` - responsive UI and visual design
- `app.js` - intake logic, recommendation engine, and rendering

## Open the app

Because this version has no backend requirement, you can either open `index.html` directly in a browser or use a simple static server.

For a local server, run:

```bash
cd "/Users/stefani/Documents/New project"
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Notes

- This is a front-end prototype, not a medical diagnosis tool.
- The recommendation engine is intentionally conservative for pregnancy and prescription-acne-use cases.
- Product links point to official brand pages, but formulas and availability can change over time.
- Recommendation framing is informed by American Academy of Dermatology acne-care guidance and current official product pages checked on April 9, 2026.
