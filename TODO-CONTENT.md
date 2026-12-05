# Content Tarek still needs to provide

Everything below is currently hidden or left empty on purpose. Nothing was invented.

## Project details

- **Years**: the `year` field is empty for every project because no year was confirmed. Add it per project in `src/data/projects.ts`.
- **Natura Tourism** and **Reqa**: technology stack (left empty; it is not visible in the screenshots).
- **Login & Register UI**: technology stack (left empty).
- Optional: more screenshots for Reqa (catalog / product page / checkout) and Barber & Co. (catalog, cart, product page) if the client allows.

## Statistics (`src/config/stats.ts`)

All values are `null`, so the stats row is hidden. Fill in only numbers you can back up:
- Projects delivered
- Solutions developed
- Technologies used

"Years of experience" is intentionally not part of the site.

## Availability (`src/config/profile.ts`)

Set `availability.enabled: true` and choose `'available' | 'limited' | 'unavailable'` to show the hero pill.

## Deployment

- `NEXT_PUBLIC_SITE_URL`: the final domain (canonical URLs, hreflang, sitemap, Open Graph).
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`: required for the contact form to send. Until then the form tells visitors honestly that it is not connected and offers a direct email link.
