import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { UserRole } from "@/types";

export type UserProfile = {
  id: string;
  email: string;
  fullName: string | null;
  role: UserRole;
  agencyId: string | null;
  avatarUrl: string | null;
};

export async function getAuthUser() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  return user;
}

export async function getUserProfile(): Promise<UserProfile | null> {
  const user = await getAuthUser();
  if (!user) return null;

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, agency_id, avatar_url")
    .eq("id", user.id)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return {
    id: data.id,
    email: data.email,
    fullName: data.full_name,
    role: data.role,
    agencyId: data.agency_id,
    avatarUrl: data.avatar_url,
  };
}

export async function requireUserProfile() {
  const profile = await getUserProfile();
  if (!profile) {
    throw new Error("Unauthorized");
  }
  return profile;
}
