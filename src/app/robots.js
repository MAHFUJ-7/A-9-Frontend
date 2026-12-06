const base = () => (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/+$/, "");

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/all-equipment", "/about", "/how-it-works", "/contact"],
        disallow: ["/dashboard/", "/equipment/", "/payment/", "/login", "/register", "/api/"],
      },
    ],
    sitemap: `${base()}/sitemap.xml`,
    host: base(),
  };
}
