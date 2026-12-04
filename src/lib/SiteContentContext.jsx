import { createContext, useContext } from "react";
import { useAsyncData } from "@/hooks/useAsyncData";
import { loadSiteText, loadSiteImages } from "@/lib/content";

const SiteContentContext = createContext(null);

export function SiteContentProvider({ children }) {
  const text = useAsyncData(() => loadSiteText(), []);
  const images = useAsyncData(() => loadSiteImages(), []);

  return (
    <SiteContentContext.Provider
      value={{
        text: text.data,
        images: images.data || {},
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

// Editable text + images for the current page load; null text means still loading.
export function useSiteContent() {
  return useContext(SiteContentContext);
}
