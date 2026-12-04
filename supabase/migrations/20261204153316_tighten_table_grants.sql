/*
# Tighten grants to match RLS policies

1. Modified Tables (privileges only, no data changes)
- `site_content`, `site_images`, `promos`: remove anon INSERT/UPDATE/DELETE grants —
  anon visitors only ever read these tables; all writes are admin-only via RLS.
- `admins`: remove anon INSERT grant (only the try_claim_admin RPC inserts) and
  authenticated UPDATE/DELETE (admin rows are managed server-side by the RPC).
2. Security
- Privilege-only change; policies unchanged. RLS remains the enforcement layer.
*/

revoke insert, update, delete on public.site_content from anon;
revoke insert, update, delete on public.site_images from anon;
revoke insert, update, delete on public.promos from anon;
revoke insert on public.admins from anon;
revoke insert on public.admins from authenticated;
revoke update, delete on public.admins from authenticated;
