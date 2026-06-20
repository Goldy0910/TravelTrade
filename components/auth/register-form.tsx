"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

import { AuthFormShell } from "@/components/auth/auth-form-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  signUpAction,
  type AuthActionState,
} from "@/features/auth/actions";
import type { SignupRole } from "@/lib/validations/auth";
import { cn } from "@/lib/utils";

const roleOptions: { value: SignupRole; label: string; description: string }[] =
  [
    {
      value: "agent",
      label: "Travel agent",
      description: "Book inventory and manage clients",
    },
    {
      value: "supplier",
      label: "Supplier",
      description: "Publish products to the marketplace",
    },
  ];

export function RegisterForm() {
  const [role, setRole] = useState<SignupRole>("agent");
  const [state, formAction, pending] = useActionState<
    AuthActionState | null,
    FormData
  >(signUpAction, null);

  return (
    <AuthFormShell
      title="Create your account"
      description="Join the B2B travel marketplace"
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form action={formAction} className="space-y-4">
        {state?.error ? (
          <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {state.error}
          </p>
        ) : null}
        {state?.success ? (
          <p className="rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-sm text-foreground">
            {state.success}
          </p>
        ) : null}

        <div className="space-y-2">
          <Label htmlFor="fullName">Full name</Label>
          <Input id="fullName" name="fullName" autoComplete="name" required />
        </div>

        <div className="space-y-2">
          <Label>Account type</Label>
          <div className="grid gap-2 sm:grid-cols-2">
            {roleOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setRole(option.value)}
                className={cn(
                  "rounded-lg border p-3 text-left transition-colors",
                  role === option.value
                    ? "border-primary bg-primary/5"
                    : "border-border hover:bg-muted/50",
                )}
              >
                <p className="text-sm font-medium">{option.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {option.description}
                </p>
              </button>
            ))}
          </div>
          <input type="hidden" name="role" value={role} />
        </div>

        {role === "agent" ? (
          <div className="space-y-2">
            <Label htmlFor="agencyName">Agency name</Label>
            <Input id="agencyName" name="agencyName" required />
          </div>
        ) : null}

        <div className="space-y-2">
          <Label htmlFor="email">Work email</Label>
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
            autoComplete="new-password"
            minLength={8}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirm password</Label>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </div>

        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthFormShell>
  );
}
