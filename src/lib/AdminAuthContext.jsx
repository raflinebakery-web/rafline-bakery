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
      return false;
    }
    try {
      const { data, error } = await supabase.rpc("is_admin");
      if (error) throw error;
      const admin = Boolean(data);
      setIsAdmin(admin);
      return admin;
    } catch {
      setIsAdmin(false);
      return false;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!active) return;
        const currentUser = data?.session?.user || null;
        setUser(currentUser);
        return refreshAdminState(currentUser);
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user || null;
      setUser(nextUser);
      (async () => {
        await refreshAdminState(nextUser);
      })();
    });

    return () => {
      active = false;
      sub?.subscription?.unsubscribe?.();
    };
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
    const admin = await refreshAdminState(data.user);
    return { user: data.user, isAdmin: admin };
  };

  const signUp = async (email, password) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
    if (!data.user || !data.session) {
      throw new Error("EMAIL_CONFIRMATION_REQUIRED");
    }
    setUser(data.user);
    const admin = await refreshAdminState(data.user);
    return { user: data.user, isAdmin: admin };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setIsAdmin(false);
  };

  const claimAdmin = async () => {
    const { data, error } = await supabase.rpc("try_claim_admin");
    if (error) throw error;
    const { data: userData } = await supabase.auth.getUser();
    const admin = await refreshAdminState(userData?.user || user);
    await supabase
      .rpc("has_admin")
      .then(({ data: exists }) => setAdminExists(Boolean(exists)))
      .catch(() => {});
    return Boolean(data) && admin;
  };

  return (
    <AdminAuthContext.Provider
      value={{ user, isAdmin, adminExists, loading, signIn, signUp, signOut, claimAdmin }}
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
