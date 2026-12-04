"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Package,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";
import { signIn } from "@/lib/auth-client";
import { getBackendToken } from "@/lib/auth-token";

/**
 * Demo logins. Selecting a role fills the form, so a reviewer can get into any
 * dashboard in one click while still being able to type other credentials.
 */
const DEMO_ACCOUNTS = [
  {
    role: "customer",
    label: "Customer",
    hint: "Rent gear",
    icon: ShoppingBag,
    email: "customer@rentforge.io",
    password: "Customer@123",
  },
  {
    role: "owner",
    label: "Owner",
    hint: "List gear",
    icon: Package,
    email: "owner@rentforge.io",
    password: "Owner@123",
  },
  {
    role: "admin",
    label: "Admin",
    hint: "Moderate",
    icon: ShieldCheck,
    email: "admin@rentforge.io",
    password: "Admin@123",
  },
];

function safeCallback(value) {
  if (!value) return "/dashboard";
  return value.startsWith("/") && !value.startsWith("//") ? value : "/dashboard";
}

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = safeCallback(searchParams.get("callbackUrl"));
  const [form, setForm] = useState({ email: "", password: "", remember: true });
  const [selectedRole, setSelectedRole] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { error: authError } = await signIn.email({
        email: form.email.trim(),
        password: form.password,
        rememberMe: form.remember,
      });
      if (authError) {
        setError(authError.message || "Invalid email or password.");
        return;
      }
      await getBackendToken({ force: true }).catch(() => {});
      toast.success("Welcome back to RentForge.");
      // /dashboard resolves the real role server-side, so a customer signing in
      // from the owner panel still lands on the dashboard they can access.
      router.push(callbackUrl);
      router.refresh();
    } catch (err) {
      setError(err.message || "Could not sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const google = async () => {
    setError("");
    setGoogleLoading(true);
    try {
      await signIn.social({ provider: "google", callbackURL: callbackUrl });
    } catch (err) {
      setError(err.message || "Google sign-in is not available right now.");
      setGoogleLoading(false);
    }
  };

  const pickRole = (account) => {
    setSelectedRole(account.role);
    setForm((current) => ({ ...current, email: account.email, password: account.password }));
    setError("");
  };

  return (
    <div>
      <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-primary">Welcome back</p>
      <h1 className="display mt-2 text-[2rem] leading-none">Sign in to RentForge</h1>
      <p className="mt-2 text-[12.5px] leading-5 text-muted-foreground">
        Choose the account you want to explore, or sign in with your own details.
      </p>

      {error && (
        <div className="mt-5 rounded-lg border border-destructive/25 bg-destructive/8 px-3.5 py-2.5 text-[12px] text-destructive">
          {error}
        </div>
      )}

      <fieldset className="mt-6">
        <legend className="field-label">Sign in as</legend>
        <div className="grid grid-cols-3 gap-2">
          {DEMO_ACCOUNTS.map((account) => {
            const active = selectedRole === account.role;
            return (
              <button
                key={account.role}
                type="button"
                onClick={() => pickRole(account)}
                aria-pressed={active}
                className={`group relative flex flex-col items-center gap-1 rounded-lg border px-2 py-2.5 text-center transition ${
                  active
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-card text-foreground/75 hover:border-primary/45 hover:text-foreground"
                }`}
              >
                <account.icon className="size-4" aria-hidden="true" />
                <span className="text-[11.5px] font-semibold leading-none">{account.label}</span>
                <span
                  className={`font-mono text-[8px] uppercase tracking-[0.12em] ${
                    active ? "text-primary/70" : "text-muted-foreground"
                  }`}
                >
                  {account.hint}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[10px] leading-4 text-muted-foreground">
          {selectedRole ? (
            <>
              Demo credentials filled in:{" "}
              <span className="font-mono text-foreground/80">
                {DEMO_ACCOUNTS.find((a) => a.role === selectedRole)?.email}
              </span>{" "}
              — submit below to open that dashboard.
            </>
          ) : (
            "Pick a role to autofill its demo credentials, or type your own."
          )}
        </p>
      </fieldset>

      <form onSubmit={submit} className="mt-5 space-y-4">
        <label className="block">
          <span className="field-label">Email address</span>
          <input
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(event) => {
              setForm((current) => ({ ...current, email: event.target.value }));
              setSelectedRole(null);
            }}
            placeholder="you@example.com"
            className="field-input"
          />
        </label>

        <label className="block">
          <span className="field-label flex items-center justify-between">
            <span>Password</span>
            <span className="text-[10px] font-normal text-muted-foreground">Min. 6 characters</span>
          </span>
          <span className="relative block">
            <input
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              value={form.password}
              onChange={(event) => {
                setForm((current) => ({ ...current, password: event.target.value }));
                setSelectedRole(null);
              }}
              placeholder="Your password"
              className="field-input pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-muted-foreground transition hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </span>
        </label>

        <label className="flex cursor-pointer items-center gap-2 text-[11.5px] text-muted-foreground">
          <input
            type="checkbox"
            checked={form.remember}
            onChange={(event) => setForm((current) => ({ ...current, remember: event.target.checked }))}
            className="size-3.5 accent-[var(--primary)]"
          />
          Remember me on this device
        </label>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[13px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
        >
          {loading ? <Loader2 className="size-4 animate-spin" /> : <LockKeyhole className="size-4" />}
          {loading ? "Signing in…" : "Sign in"}
          {!loading && <ArrowRight className="size-3.5" />}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />
        <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted-foreground">or</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <button
        type="button"
        onClick={google}
        disabled={googleLoading}
        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-border bg-card text-[12.5px] font-medium transition hover:border-primary/40 disabled:opacity-60"
      >
        {googleLoading ? <Loader2 className="size-4 animate-spin" /> : <FcGoogle className="size-4" />}
        Continue with Google
      </button>

      <p className="mt-5 text-center text-[12px] text-muted-foreground">
        New to RentForge?{" "}
        <Link href="/register" className="font-semibold text-primary hover:underline">
          Create an account
        </Link>
      </p>

      <p className="mt-4 text-center text-[9.5px] leading-4 text-muted-foreground">
        Demo accounts need the seed script. See the README for the credentials.
      </p>
    </div>
  );
}
