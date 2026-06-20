"use client";

import Link from "next/link";
import { useActionState } from "react";

import { AuthFormShell } from "@/components/auth/auth-form-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  signInAction,
  type AuthActionState,
} from "@/features/auth/actions";

type LoginFormProps = {
  next?: string;
  errorMessage?: string;
};

export function LoginForm({ next, errorMessage }: LoginFormProps) {
  const [state, formAction, pending] = useActionState<
    AuthActionState | null,
    FormData
  >(signInAction, errorMessage ? { error: errorMessage } : null);

  return (
    <AuthFormShell
      title="Welcome back"
      description="Sign in to your travel agent account"
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Register
          </Link>
        </>
      }
    >
      <form action={formAction} className="space-y-4">
        {next ? <input type="hidden" name="next" value={next} /> : null}
        {state?.error ? (
          <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {state.error}
          </p>
        ) : null}
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            minLength={8}
            required
          />
        </div>
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </AuthFormShell>
  );
}
