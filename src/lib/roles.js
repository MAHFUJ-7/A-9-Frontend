export const ROLES = {
  CUSTOMER: "customer",
  OWNER: "owner",
  ADMIN: "admin",
};

export const ROLE_LABELS = {
  customer: "Customer",
  owner: "Owner",
  admin: "Admin",
};

export const ROLE_DESCRIPTIONS = {
  customer: "Rent gear, save favorites and manage your bookings.",
  owner: "List your equipment, approve rentals and track earnings.",
  admin: "Manage users, moderate listings and oversee every rental.",
};

export const DASHBOARD_LINKS = {
  customer: [
    { href: "/dashboard/my-rentals", label: "My Rentals", icon: "package" },
    { href: "/dashboard/favorites", label: "Favorites", icon: "heart" },
    { href: "/dashboard/profile", label: "Profile", icon: "user" },
  ],
  owner: [
    { href: "/dashboard/overview", label: "Overview", icon: "chart" },
    { href: "/dashboard/add-equipment", label: "Add Equipment", icon: "plus" },
    { href: "/dashboard/my-equipment", label: "My Equipment", icon: "package" },
    { href: "/dashboard/my-equipment-rental", label: "My Equipment Rental", icon: "clipboard" },
    { href: "/dashboard/profile", label: "My Profile", icon: "user" },
  ],
  admin: [
    { href: "/dashboard/admin-overview", label: "Overview", icon: "chart" },
    { href: "/dashboard/all-users", label: "All Users", icon: "users" },
    { href: "/dashboard/all-equipment", label: "All Equipment", icon: "package" },
    { href: "/dashboard/all-rentals", label: "All Rentals", icon: "clipboard" },
    { href: "/dashboard/profile", label: "My Profile", icon: "user" },
  ],
};

export const DASHBOARD_HOME = {
  customer: "/dashboard/my-rentals",
  owner: "/dashboard/overview",
  admin: "/dashboard/admin-overview",
};

export function normalizeRole(role) {
  if (role === "owner" || role === "admin") return role;
  return "customer";
}
