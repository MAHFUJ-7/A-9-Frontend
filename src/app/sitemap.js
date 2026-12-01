const base = () => (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/+$/, "");

/**
 * Only the public pages are listed: equipment details are login-gated by the
 * proxy, so advertising them would send crawlers into a redirect.
 */
export default function sitemap() {
  const root = base();
  const pages = [
    { path: "/", changeFrequency: "daily", priority: 1 },
    { path: "/all-equipment", changeFrequency: "daily", priority: 0.9 },
    { path: "/how-it-works", changeFrequency: "monthly", priority: 0.7 },
    { path: "/about", changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.5 },
  ];

  return pages.map((page) => ({
    url: `${root}${page.path}`,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
