# Project memory

## Product intent & audience

- Bahasa Indonesia bakery/cake shop website (Supabase + Vite/React), built incrementally via "lanjutkan" flow.
- Public site visitors view content; a single-owner admin manages site content without code changes.
- Admin auth model: no admin exists initially — first registrant at `/admin` becomes admin automatically; writes gated by `is_admin()` RLS policies.
- Content is persisted in Supabase so edits appear live on the site.

## Brand personality & voice

- Warm, local bakery tone; UI copy and admin-facing explanations in Bahasa Indonesia.
- Sections: Hero, About ("Tentang Kami"), Values (3 brand values), Signature, Promo & News, Cara Pesan (how to order), Coming Soon (Cake & Bread), footer.

## Visual design & UX direction

- Promo & News cards: image frame + title; tapping expands detail text that scrolls open downward.
- Section hidden entirely when no active promos exist.
- Admin dashboard uses tabs: Teks (inline-editable text fields, per-field save buttons), Gambar (logo, about photo, coming-soon photos; drag-drop or file picker, JPG/PNG/WEBP, max 5 MB), Promo & News (create with title/date/details/optional image, toggle visibility, delete).
- Nav includes a "Promo" link; navbar/footer display editable logo.

## Decisions, constraints & rationale

- Image uploads capped at 5 MB, JPG/PNG/WEBP only.
- Per-field save buttons in admin (granular saves rather than bulk form submit).
- Revoked extra write grants from `anon` on tables where RLS already restricts writes to admins — privileges now match actual policies (least privilege).
- Editable content stored in Supabase tables, wired into each section (navbar, footer, hero, values, signature, about, order CTA, coming soon).

## Open questions & assumptions

- Build verified, but pages not manually tested in browser — awaiting user error reports if any field doesn't render or uploads fail.
- Assumed single-admin setup is sufficient; multi-admin/roles not yet discussed.
- Storage bucket setup for uploads assumed configured (unverified).