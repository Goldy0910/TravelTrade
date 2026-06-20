"use client";

import * as React from "react";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { UserProfile } from "@/lib/auth/session";
import type { UserRole } from "@/types";

type ProfileRow = {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
  agency_id: string | null;
  avatar_url: string | null;
};

function mapProfile(row: ProfileRow): UserProfile {
  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    role: row.role,
    agencyId: row.agency_id,
    avatarUrl: row.avatar_url,
  };
}

export function useUser() {
  const [profile, setProfile] = React.useState<UserProfile | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const supabase = createSupabaseBrowserClient();

    async function loadProfile(userId: string) {
      const { data } = await supabase
        .from("profiles")
        .select("id, email, full_name, role, agency_id, avatar_url")
        .eq("id", userId)
        .maybeSingle();

      setProfile(data ? mapProfile(data) : null);
      setLoading(false);
    }

    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        void loadProfile(data.user.id);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        void loadProfile(session.user.id);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return { profile, loading };
}
