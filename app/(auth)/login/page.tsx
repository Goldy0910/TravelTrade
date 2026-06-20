import type { Metadata } from "next";

import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in",
};

type LoginPageProps = {
  searchParams: Promise<{
    next?: string;
    error?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const errorMessage =
    params.error === "auth_callback_failed"
      ? "Email confirmation failed. Please try signing in again."
      : undefined;

  return <LoginForm next={params.next} errorMessage={errorMessage} />;
}
