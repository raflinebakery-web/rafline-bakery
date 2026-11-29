import { createContext, useContext, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { DEFAULT_CONTENT, mergeContent } from "@/lib/content-defaults";

export const CONTENT_QUERY_KEY = ["site-content"];

export async function fetchSavedContent() {
  const response = await fetch("/api/content", { cache: "no-store" });
  if (!response.ok) throw new Error("Gagal memuat konten");
  return response.json();
}

export function useSavedContent() {
  return useQuery({ queryKey: CONTENT_QUERY_KEY, queryFn: fetchSavedContent, retry: 1, staleTime: 60_000 });
}

const ContentContext = createContext(DEFAULT_CONTENT);

export function ContentProvider({ children }) {
  const { data, isPending } = useSavedContent();
  const content = useMemo(() => mergeContent(DEFAULT_CONTENT, data), [data]);

  // Holding the first paint avoids flashing default text before edited text arrives.
  if (isPending) return <div className="min-h-screen bg-[#FDFBF7]" aria-busy="true" />;

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export const useContent = () => useContext(ContentContext);
