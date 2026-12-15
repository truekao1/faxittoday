# Adding a city page (FaxItToday)

1. Pick a city not yet in `data/cities/`. Good candidates are cities where people post "where can I fax" questions on Reddit or X.
2. Use first-party sources only:
   - The UPS Store pages (locations.theupsstore.com). Only include a store whose page lists "Fax Services". Copy hours from JSON-LD openingHoursSpecification, plus the store's faxNumber and phone.
   - FedEx Office pages (local.fedex.com). Only include a page that lists self-service faxing. Prices are in the FAQ; hours load by JS, so say so.
   - The public library's own branch page and its fax/print fee page.
   - Helper scraper: /workspace/sites/_newbatch/2026-12-15/fax/fax.py (`python3 fax.py ups st/city/slug ...` or `python3 fax.py fedex st/city/office-NNNN ...`).
3. Never invent a business, hours, phone or price. Write prices as "as listed <date>".
4. Create `data/cities/<st>-<city-slug>.json` from `scripts/city.template.json`. Each listing needs https `sources`, `lastChecked`, and `address` or `locationNote`.
5. `npm run check` must pass. Commit as `FaxItToday <editor@faxittoday.example>`, push `main`, then run `npm run indexnow`.
