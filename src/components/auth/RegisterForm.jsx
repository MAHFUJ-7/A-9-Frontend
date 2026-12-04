"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowRight, Check, Eye, EyeOff, Loader2, Package, ShoppingBag, UserPlus, X } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";
import { signIn, signUp } from "@/lib/auth-client";
import { getBackendToken } from "@/lib/auth-token";
import { authFetch } from "@/lib/client-api";

const rules = [
  { key: "length", label: "At least 6 characters", test: (value) => value.length >= 6 },
  { key: "upper", label: "One uppercase letter", test: (value) => /[A-Z]/.test(value) },
  { key: "lower", label: "One lowercase letter", test: (value) => /[a-z]/.test(value) },
];

/**
 * Only customers and owners can self-register. Admin accounts are promoted by
 * an existing admin, which is why admin is not offered here.
 */
const ACCOUNT_TYPES = [
  {
    role: "customer",
    label: "Customer",
    hint: "Rent equipment",
    icon: ShoppingBag,
  },
  {
    role: "owner",
    label: "Owner",
    hint: "List my gear",
    icon: Package,
  },
];

export default function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    image: "",
    password: "",
    confirm: "",
    terms: false,
  });
  const [accountType, setAccountType] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const passwordChecks = useMemo(
    () => rules.map((rule) => ({ ...rule, passed: rule.test(form.password) })),
    [form.password],
  );
  const passwordValid = passwordChecks.every((rule) => rule.passed);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    if (!passwordValid) {
      setError("Password must include uppercase, lowercase and at least 6 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (!form.terms) {
      setError("Please accept the rental terms to continue.");
      return;
    }

    setLoading(true);
    try {
      const { error: authError } = await signUp.email({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        image: form.image.trim() || undefined,
        callbackURL: "/dashboard",
      });

      if (authError) {
        setError(authError.message || "Could not create your account.");
        return;
      }

      // Better Auth always creates `customer` (role is not a client-settable
      // field). Owners then use the supported promotion endpoint, so a buyer
      // can never self-assign admin.
      if (accountType === "owner") {
        await getBackendToken({ force: true }).catch(() => {});
        await authFetch("/api/users/me/become-owner", { method: "PATCH" }).catch(() => {});
      }

      toast.success(
        accountType === "owner"
          ? "Owner account created. Add your first listing."
          : "Account created. Welcome to RentForge.",
      );

      await getBackendToken({ force: true }).catch(() => {});
      router.push(accountType === "owner" ? "/dashboard/my-equipment" : "/dashboard/my-rentals");
      router.refresh();
    } catch (err) {
      setError(err.message || "Could not create your account.");
    } finally {
      setLoading(false);
    }
  };

  const google = async () => {
    setError("");
    setGoogleLoading(true);
    try {
      await signIn.social({ provider: "google", callbackURL: "/dashboard" });
    } catch (err) {
      setError(err.message || "Google sign-up is not available right now.");
      setGoogleLoading(false);
    }
  };

  return (
    <div>
      <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-primary">Create account</p>
      <h1 className="display mt-2 text-[2rem] leading-none">Join RentForge</h1>
      <p className="mt-2 text-[12.5px] leading-5 text-muted-foreground">
        Rent equipment as a customer, or list your own gear as an owner.
      </p>

      {error && (
        <div className="mt-5 rounded-lg border border-destructive/25 bg-destructive/8 px-3.5 py-2.5 text-[12px] text-destructive">
          {error}
        </div>
      )}

      <fieldset className="mt-5">
        <legend className="field-label">I want to join as</legend>
        <div className="grid grid-cols-2 gap-2">
          {ACCOUNT_TYPES.map((type) => {
            const active = accountType === type.role;
            return (
              <button
                key={type.role}
                type="button"
                onClick={() => setAccountType(type.role)}
                aria-pressed={active}
                className={`group flex items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left transition ${
                  active
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-primary/45"
                }`}
              >
                <span
                  className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-md ${
                    active ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground/60"
                  }`}
                >
                  <type.icon className="size-3.5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span
                    className={`block text-[12px] font-semibold leading-none ${
                      active ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {type.label}
                  </span>
                  <span className="mt-1 block text-[10px] leading-3.5 text-muted-foreground">
                    {type.hint}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[10px] leading-4 text-muted-foreground">
          {accountType === "owner"
            ? "Owner accounts can list equipment and manage incoming rentals."
            : "Customer accounts can book equipment and save favorites."}{" "}
          Admin access is granted by an existing admin.
        </p>
      </fieldset>

      <form onSubmit={submit} className="mt-4 space-y-3.5">
        <label className="block">
          <span className="field-label">Full name</span>
          <input
            required
            autoComplete="name"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Your name"
            className="field-input"
          />
        </label>

        <label className="block">
          <span className="field-label">Email address</span>
          <input
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="you@example.com"
            className="field-input"
          />
        </label>

        <label className="block">
          <span className="field-label">
            Photo URL <span className="text-[10px] font-normal text-muted-foreground">(optional)</span>
          </span>
          <input
            type="url"
            value={form.image}
            onChange={(event) => update("image", event.target.value)}
            placeholder="https://example.com/avatar.jpg"
            className="field-input"
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="field-label">Password</span>
            <span className="relative block">
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="new-password"
                value={form.password}
                onChange={(event) => update("password", event.target.value)}
                placeholder="Min. 6 characters"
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

          <label className="block">
            <span className="field-label">Confirm password</span>
            <input
              type={showPassword ? "text" : "password"}
              required
              autoComplete="new-password"
              value={form.confirm}
              onChange={(event) => update("confirm", event.target.value)}
              placeholder="Repeat password"
              className="field-input"
            />
          </label>
        </div>

        <div className="grid gap-1.5 sm:grid-cols-3">
          {passwordChecks.map((rule) => (
            <span
              key={rule.key}
              className={`flex items-center gap-1 text-[9.5px] ${
                form.password ? (rule.passed ? "text-emerald-600" : "text-destructive") : "text-muted-foreground"
              }`}
            >
              {form.password ? (
                rule.passed ? <Check className="size-3" /> : <X className="size-3" />
              ) : (
                <span className="size-1 rounded-full bg-border" />
              )}
              {rule.label}
            </span>
          ))}
        </div>

        <label className="flex cursor-pointer items-start gap-2.5">
          <input
            type="checkbox"
            required
            checked={form.terms}
            onChange={(event) => update("terms", event.target.checked)}
            className="mt-0.5 size-3.5 accent-[var(--primary)]"
          />
          <span className="text-[10.5px] leading-4 text-muted-foreground">
            I agree to the rental terms and understand that bookings are only confirmed
            after secure payment.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-[13px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
        >
          {loading ? <Loader2 className="size-4 animate-spin" /> : <UserPlus className="size-4" />}
          {loading
            ? "Creating account…"
            : accountType === "owner"
              ? "Create owner account"
              : "Create customer account"}
          {!loading && <ArrowRight className="size-3.5" />}
        </button>
      </form>

      <div className="my-4 flex items-center gap-3">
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
        Sign up with Google
      </button>

      <p className="mt-5 text-center text-[12px] text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
