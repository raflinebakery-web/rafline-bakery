import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

// Product photo slots (choco-tanpa-topping, roll-potongan, …) live in the
// site_images table. Returns a { slot: url } map; empty while loading.
export default function useProductPhotos() {
  const [photos, setPhotos] = useState({});

  useEffect(() => {
    let active = true;

    supabase
      .from("site_images")
      .select("slot, image_url")
      .then(({ data }) => {
        if (!active) return;
        const map = {};
        (data || []).forEach((row) => {
          if (row.image_url) map[row.slot] = row.image_url;
        });
        setPhotos(map);
      })
      .catch(() => {
        // Foto belum tersedia: website tetap tampil dengan slot kosong.
      });

    return () => {
      active = false;
    };
  }, []);

  return photos;
}
