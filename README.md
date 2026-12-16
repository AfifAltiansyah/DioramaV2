# DioRamaStudio

Vite + TypeScript implementation of the DioRamaStudio website plan.

## Run locally

```sh
npm install
npm run dev
```

Create the static production bundle with `npm run build`; serve `dist/` with a static host that supports SPA-style route fallback.

## Included

- Responsive studio homepage with a custom Three.js miniature studio, CSS fallback, reduced-motion behavior, and native anchor navigation.
- Photography gallery using the supplied `assets/` images, with a keyboard-operable fullscreen viewer.
- Work, packages, about, contact, and order pages.
- Package links that carry the selected package into the project enquiry form.
- Accessible labels, image descriptions, responsive layouts, page metadata, and a contact form that opens an email draft.

## Before launch

The current package names, feature lists, prices, photo captions/categories, expected response time, and `hello@dioramastudio.com` address are starter content. Replace them with approved business details. The workspace did not include project case-study material, client quotes, brand files, or a real contact address.

The contact form currently creates a `mailto:` draft; it does not store or deliver submissions on a server. There is no CMS, order database, payment provider, webhook, admin panel, template shop, or photo booking flow yet. The plan leaves several decisions open (payment provider, final package scope/pricing, language, and content management), and payment processing requires provider credentials plus a server-side implementation before taking deposits. Prices shown are illustrative and must not be treated as checkout prices.

The interface is currently English-only. Change the site locale and copy before launch if Bahasa Indonesia or bilingual support is required.

## Admin content dashboard

The owner dashboard is available at `/admin`. Create a `.env` file from `.env.example` with the Supabase project URL and publishable key, then apply `supabase/migrations/202612160001_site_content.sql` in the Supabase SQL Editor. The migration creates the content row table and public media bucket with RLS policies. No service-role key belongs in the browser.

Create the owner account in Supabase Auth with signups disabled for public users, then set `app_metadata.role` to `admin` for that account using the Supabase dashboard or trusted server-side tooling. The dashboard uses Supabase email/password login; RLS rejects content writes and uploads for any account without that trusted app metadata claim. On first save, the dashboard writes the bundled default content into the single content row. Until then, the public site uses its bundled defaults if Supabase is unavailable or no content row exists.
