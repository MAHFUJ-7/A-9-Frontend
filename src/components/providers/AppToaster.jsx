"use client";

import { useEffect, useState } from "react";
import { Toaster as SonnerToaster } from "sonner";

export default function AppToaster() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setTheme(root.classList.contains("dark") ? "dark" : "light");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <SonnerToaster
      position="bottom-right"
      theme={theme}
      richColors
      closeButton
      toastOptions={{
        style: {
          borderRadius: "0.5rem",
          border: "1px solid var(--border)",
          fontSize: "13px",
        },
      }}
    />
  );
}
