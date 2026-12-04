import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminExists, setAdminExists] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshAdminState = async (currentUser) => {
    if (!currentUser) {
      setIsAdmin(false);
      setLoading(false);
      return;
    }
    try {
      const { data, error } = await supabase.rpc("is_admin");
      if (error) throw error;
      setIsAdmin(Boolean(data));
    } catch {
      setIsAdmin(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => {
        setUser(data?.session?.user || null);
        return refreshAdminState(data?.session?.user || null);
      })
      .catch(() => setLoading(false));

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user || null;
      setUser(nextUser);
      refreshAdminState(nextUser);
    });

    return () => sub?.subscription?.unsubscribe?.();
  }, []);

  useEffect(() => {
    supabase
      .rpc("has_admin")
      .then(({ data, error }) => {
        if (error) throw error;
        setAdminExists(Boolean(data));
      })
      .catch(() => setAdminExists(null));
  }, []);

  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    setUser(data.user);
    await refreshAdminState(data.user);
    return data.user;
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setIsAdmin(false);
  };

  const claimAdmin = async () => {
    const { data, error } = await supabase.rpc("try_claim_admin");
    if (error) throw error;
    await refreshAdminState(user);
    await supabase
      .rpc("has_admin")
      .then(({ data: exists }) => setAdminExists(Boolean(exists)))
      .catch(() => {});
    return Boolean(data);
  };

  return (
    <AdminAuthContext.Provider
      value={{ user, isAdmin, adminExists, loading, signIn, signOut, claimAdmin }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
}
