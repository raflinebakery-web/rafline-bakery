# Project memory

## Product intent & audience

- Bahasa Indonesia bakery/cake shop website (Vite/React + Supabase), built incrementally via "lanjutkan" flow.
- Public visitors browse content; a single-owner admin manages all site content without code changes.
- Admin auth: no admin exists initially — first registrant at `/admin` becomes admin automatically; writes gated by `is_admin()` RLS policies.
- Fully on Supabase; all Base44 remnants (SDK, plugin, old auth pages/files) removed.

## Brand personality & voice

- Warm, local bakery tone; all UI copy and admin-facing explanations in Bahasa Indonesia.
- Sections: Hero, About ("Tentang Kami"), Values (3 brand values), Signature, Promo & News, Cara Pesan, Coming Soon (Cake & Bread), product catalog, footer.

## Visual design & UX direction

- Promo & News cards: image frame + title; tapping expands detail text that scrolls open downward; section hidden entirely when no active promos.
- Admin dashboard tabs: Teks (inline-editable fields, per-field save), Gambar, Promo & News (create with title/date/details/optional image, visibility toggle, delete).
- Admin Gambar tab now mirrors every image slot used on the landing page (11 total), each with its own upload box, grouped under descriptive headings:
  - Logo (navbar & footer), foto Tentang Kami, 2× Coming Soon photos.
  - "Katalog Produk" group with 7 slots: Choco Roll tanpa/dengan topping, Cheese Roll tanpa/dengan topping, Roll Cake dipotong 10 pcs, Brownies 10×20 cm, Brownies 20×20 cm.
- Slot keys/names in admin match exactly those rendered on the homepage so uploads appear in place immediately.
- Coming Soon section is rendered on the homepage (previously only its admin slots existed).
- Uploads: drag-drop or file picker, JPG/PNG/WEBP, max 5 MB.
- Nav includes "Promo" link; navbar/footer display editable logo.

## Decisions, constraints & rationale

- Base44 removed entirely (its Vite plugin caused startup errors); `@/` path alias defined directly in Vite config.
- Admin login fixed: `AdminAuthProvider` was not wrapping the app and first-run form performed login instead of account creation; both fixed, redirect to panel after login/registration.
- Admin check always fetches the latest Supabase session (avoids stale user data before React state updates).
- Database inspected: no stale admin rows or structural issues.
- Product photos stored in Supabase; per-field save buttons in admin (granular saves over bulk submit).
- Revoked extra write grants from `anon` on tables where RLS already restricts writes to admins (least privilege).
- Editable content stored in Supabase tables, wired into every section.
- Admin image slots must stay in 1:1 sync with homepage image usage; when new homepage sections/slots are added, corresponding admin upload slots are added too (user explicitly requested this alignment).

## Open questions & assumptions

- Admin image-slot alignment (11 slots) implemented, lint/build pass; user has not yet confirmed uploads render on homepage in preview.
- Earlier admin login/first-account-creation fix still awaiting real-world verification (email + password min 6 chars).
- Single-admin assumed sufficient; multi-admin/roles not discussed.
- Supabase storage bucket for uploads assumed configured (unverified).