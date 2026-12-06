/*
# Seed editable Promo & News samples

1. Data added
- Three sample rows in `public.promos` provide a visible template for the new
  `/promo` page and the admin Promo & News tab.
- Each sample has an editable title, detail body, date, active status, and an
  empty optional image URL so the admin can replace the content and upload a
  photo later.
2. Ordering and archive behavior
- The website already orders promos by `created_at` descending.
- The public page will show only the three newest active rows in the main list.
- Older active rows are shown in the archive section; hidden rows remain admin-only.
3. Safety
- Inserts are guarded with `NOT EXISTS` checks by title so this migration is
  safe to apply again and does not duplicate the samples.
- No existing rows are deleted or changed.
- Existing RLS policies and grants remain unchanged.
*/

insert into public.promos (title, body, promo_date, image_url, active)
select
  'Promo Minggu Ini',
  'Nikmati momen manis bersama Choco Crunchy Roll Cake. Hubungi RAFLINE BAKERY untuk mendapatkan informasi ketersediaan dan pemesanan terbaru.',
  current_date,
  '',
  true
where not exists (
  select 1 from public.promos where title = 'Promo Minggu Ini'
);

insert into public.promos (title, body, promo_date, image_url, active)
select
  'Kabar dari Dapur Rafline',
  'Setiap roll cake dibuat dengan perhatian pada rasa, tekstur, dan detail. Terima kasih sudah menemani perjalanan kecil RAFLINE BAKERY.',
  current_date - 1,
  '',
  true
where not exists (
  select 1 from public.promos where title = 'Kabar dari Dapur Rafline'
);

insert into public.promos (title, body, promo_date, image_url, active)
select
  'Cake & Bread Segera Hadir',
  'Lini cake dan bread sedang kami siapkan. Sampaikan kebutuhan Anda lebih dulu melalui WhatsApp dan kami akan mengabari saat sudah tersedia.',
  current_date - 2,
  '',
  true
where not exists (
  select 1 from public.promos where title = 'Cake & Bread Segera Hadir'
);
