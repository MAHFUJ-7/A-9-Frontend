import { Inter, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AppToaster from "@/components/providers/AppToaster";
import AuthTokenBridge from "@/components/providers/AuthTokenBridge";
import { API_BASE } from "@/lib/api";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "RentForge — Equipment rental marketplace",
    template: "%s | RentForge",
  },
  description:
    "Rent professional equipment from verified owners — construction, photography, agriculture, vehicles, electronics and event gear. Transparent pricing, secure checkout.",
};

const themeInit = `(function(){try{if(localStorage.getItem("rentforge-theme")==="light"){document.documentElement.classList.remove("dark")}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${inter.variable} ${manrope.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        {API_BASE ? <link rel="preconnect" href={API_BASE} crossOrigin="" /> : null}
      </head>
      <body className="flex min-h-full flex-col bg-background">
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <AuthTokenBridge />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <AppToaster />
      </body>
    </html>
  );
}
