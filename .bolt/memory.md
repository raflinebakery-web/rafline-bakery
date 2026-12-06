# Project memory

## Product intent & audience

- Bahasa Indonesia bakery/cake shop website (Vite/React + Supabase), built incrementally via "lanjutkan" flow.
- Public visitors browse content; a single-owner admin manages all site content without code changes.
- Admin auth: no admin exists initially — first registrant at `/admin` becomes admin automatically; writes gated by `is_admin()` RLS policies.
- Fully on Supabase; all Base44 remnants (SDK, plugin, old auth pages/files) removed.

## Brand personality & voice

- Warm, local bakery tone; all UI copy and admin-facing explanations in Bahasa Indonesia.
- Sections: Hero, About ("Tentang Kami"), Values (3 brand values), Signature, Promo & News, Cara Pesan, Coming Soon (Cake & Bread), footer.

## Visual design & UX direction

- Promo & News cards: image frame + title; tapping expands detail text that scrolls open downward; section hidden entirely when no active promos.
- Admin dashboard tabs: Teks (inline-editable fields, per-field save), Gambar (logo, about photo, coming-soon photos; drag-drop or file picker, JPG/PNG/WEBP, max 5 MB), Promo & News (create with title/date/details/optional image, visibility toggle, delete).
- Nav includes "Promo" link; navbar/footer display editable logo.
- Old routes (`/login`, `/admin/foto`, etc.) redirect to correct locations.

## Decisions, constraints & rationale

- Base44 removed entirely (its Vite plugin caused startup errors); `@/` path alias now defined directly in Vite config. Old auth files no longer referenced.
- Admin login fixed (user reported blank/login page not showing): root cause was `AdminAuthProvider` not wrapping the app, and the first-run form performing login instead of account creation. Both fixed; redirect to panel after login/registration.
- Admin check now always fetches the latest Supabase session (avoids stale user data before React state updates).
- Database inspected: no stale admin rows or structural issues; nothing needed deleting/recreating.
- Product photos stored in Supabase; uploads capped at 5 MB, JPG/PNG/WEBP only.
- Per-field save buttons in admin (granular saves over bulk form submit).
- Revoked extra write grants from `anon` on tables where RLS already restricts writes to admins (least privilege).
- Editable content stored in Supabase tables, wired into every section (navbar, footer, hero, values, signature, about, order CTA, coming soon).

## Open questions & assumptions

- Admin login/first-account-creation fix implemented and build passes, but user has not yet confirmed the flow works in preview — awaiting verification.
- First-admin signup (email + password min 6 chars) needs real-world verification.
- Single-admin assumed sufficient; multi-admin/roles not discussed.
- Supabase storage bucket for uploads assumed configured (unverified).