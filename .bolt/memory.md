# Project memory

## Product intent & audience

- Bahasa Indonesia bakery/cake shop website (Vite/React + Supabase), built incrementally via "lanjutkan" flow.
- Public visitors browse content; a single-owner admin manages all site content without code changes.
- Admin auth: no admin exists initially — first registrant at `/admin` becomes admin automatically; writes gated by `is_admin()` RLS policies.
- Original Base44 platform fully removed (SDK, plugin, old Login/Register/MFA pages); site now runs purely on Supabase.

## Brand personality & voice

- Warm, local bakery tone; all UI copy and admin-facing explanations in Bahasa Indonesia.
- Sections: Hero, About ("Tentang Kami"), Values (3 brand values), Signature, Promo & News, Cara Pesan, Coming Soon (Cake & Bread), footer.

## Visual design & UX direction

- Promo & News cards: image frame + title; tapping expands detail text that scrolls open downward; section hidden entirely when no active promos.
- Admin dashboard tabs: Teks (inline-editable fields, per-field save), Gambar (logo, about photo, coming-soon photos; drag-drop or file picker, JPG/PNG/WEBP, max 5 MB), Promo & News (create with title/date/details/optional image, visibility toggle, delete).
- Nav includes "Promo" link; navbar/footer display editable logo.
- Old routes (`/login`, `/admin/foto`, etc.) redirect to correct locations.

## Decisions, constraints & rationale

- Base44 removed entirely: its Vite plugin caused startup errors blocking all pages including `/admin`. The `@/` path alias it provided is now defined directly in Vite config.
- Product photos moved from Base44 to Supabase.
- Image uploads capped at 5 MB, JPG/PNG/WEBP only.
- Per-field save buttons in admin (granular saves over bulk form submit).
- Revoked extra write grants from `anon` on tables where RLS already restricts writes to admins (least privilege).
- Editable content stored in Supabase tables, wired into every section (navbar, footer, hero, values, signature, about, order CTA, coming soon).

## Open questions & assumptions

- Build verified post-Base44 removal, but `/admin` login flow not yet confirmed working by user in preview — awaiting error reports.
- First-admin signup (email + password min 6 chars) needs real-world verification.
- Single-admin assumed sufficient; multi-admin/roles not discussed.
- Supabase storage bucket for uploads assumed configured (unverified).