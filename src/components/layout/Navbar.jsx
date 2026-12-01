"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, LayoutDashboard, LogOut, Menu, UserRound, X } from "lucide-react";
import { toast } from "sonner";
import Logo from "@/components/brand/Logo";
import ThemeToggle from "@/components/layout/ThemeToggle";
import { authClient, signOut } from "@/lib/auth-client";
import { clearAuthCache } from "@/lib/auth-token";
import { DASHBOARD_LINKS, ROLE_LABELS, normalizeRole } from "@/lib/roles";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/all-equipment", label: "All Equipment" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user ?? null;
  const role = normalizeRole(user?.role);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const handleSignOut = async () => {
    clearAuthCache();
    await signOut();
    toast.info("Signed out. See you soon.");
    setMobileOpen(false);
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-0.5 rounded-full border border-border/70 bg-card/60 p-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {user ? (
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card pl-1.5 pr-2.5 transition hover:border-primary/40"
              >
                <span className="grid size-6 place-items-center overflow-hidden rounded-md bg-primary/15 text-[11px] font-bold text-primary">
                  {user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={user.image} alt="" className="size-full object-cover" />
                  ) : (
                    (user.name || "U").charAt(0).toUpperCase()
                  )}
                </span>
                <span className="max-w-24 truncate text-[12.5px] font-semibold">
                  {(user.name || "Account").split(" ")[0]}
                </span>
                <ChevronDown className={`size-3.5 text-muted-foreground transition ${menuOpen ? "rotate-180" : ""}`} />
              </button>

              {menuOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close menu"
                    className="fixed inset-0 z-10 cursor-default"
                    onClick={() => setMenuOpen(false)}
                  />
                  <div className="absolute right-0 top-11 z-20 w-60 overflow-hidden rounded-xl border border-border bg-card shadow-xl">
                    <div className="border-b border-border bg-secondary/60 px-3.5 py-3">
                      <p className="truncate text-[13px] font-semibold">{user.name}</p>
                      <p className="mt-0.5 truncate text-[11.5px] text-muted-foreground">{user.email}</p>
                      <span className="mt-2 inline-flex rounded-full bg-primary/15 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-primary">
                        {ROLE_LABELS[role]}
                      </span>
                    </div>
                    <div className="p-1.5">
                      <Link
                        href="/dashboard"
                        className="flex items-center gap-2 rounded-md px-2.5 py-2 text-[12.5px] font-medium text-foreground/85 transition hover:bg-secondary"
                      >
                        <LayoutDashboard className="size-4 text-primary" /> Dashboard
                      </Link>
                      {DASHBOARD_LINKS[role].map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="flex items-center gap-2 rounded-md px-2.5 py-2 text-[12.5px] text-foreground/75 transition hover:bg-secondary"
                        >
                          <span className="size-1 rounded-full bg-primary/60" />
                          {link.label}
                        </Link>
                      ))}
                    </div>
                    <div className="border-t border-border p-1.5">
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-[12.5px] font-medium text-destructive transition hover:bg-destructive/10"
                      >
                        <LogOut className="size-4" /> Sign out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-1.5 sm:flex">
              <Link
                href="/login"
                className="px-3 py-2 text-[13px] font-medium text-muted-foreground transition hover:text-foreground"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-[13px] font-semibold text-primary-foreground transition hover:opacity-90"
              >
                Get Started
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle menu"
            className="grid size-9 place-items-center rounded-lg border border-border bg-card text-foreground lg:hidden"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                  isActive(link.href) ? "bg-secondary text-primary" : "text-foreground/80"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-3 border-t border-border pt-3">
              {user ? (
                <>
                  <div className="flex items-center gap-2.5 px-3 pb-3">
                    <span className="grid size-9 place-items-center overflow-hidden rounded-md bg-primary/15 text-sm font-bold text-primary">
                      {user.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={user.image} alt="" className="size-full object-cover" />
                      ) : (
                        (user.name || "U").charAt(0).toUpperCase()
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold">{user.name}</p>
                      <p className="truncate text-[11.5px] text-muted-foreground">{ROLE_LABELS[role]}</p>
                    </div>
                  </div>
                  <Link href="/dashboard" className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium">
                    <LayoutDashboard className="size-4 text-primary" /> Dashboard
                  </Link>
                  <Link href="/dashboard/profile" className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm">
                    <UserRound className="size-4 text-primary" /> My Profile
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-destructive"
                  >
                    <LogOut className="size-4" /> Sign out
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2 px-1">
                  <Link
                    href="/login"
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-border text-sm font-semibold"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
