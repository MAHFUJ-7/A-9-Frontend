"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";

export default function GlobalError({ error, retry }) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#0b0d0f",
          color: "#f4f1ec",
          fontFamily: "system-ui, sans-serif",
          padding: "24px",
        }}
      >
        <div style={{ maxWidth: "480px", textAlign: "center" }}>
          <div
            style={{
              width: 52,
              height: 52,
              margin: "0 auto",
              display: "grid",
              placeItems: "center",
              borderRadius: 12,
              background: "rgba(217,101,50,0.14)",
              color: "#d96532",
            }}
          >
            <AlertTriangle size={24} />
          </div>
          <h1 style={{ marginTop: 20, fontFamily: "Georgia, serif", fontSize: 28 }}>
            Something broke mid-rental.
          </h1>
          <p style={{ marginTop: 10, lineHeight: 1.7, color: "#a9a49c", fontSize: 14 }}>
            An unexpected error interrupted this page. Reloading usually fixes it.
            If it keeps happening, email hello@rentforge.io and we&apos;ll jump in.
          </p>
          <div style={{ marginTop: 24, display: "flex", gap: 8, justifyContent: "center" }}>
            <button
              type="button"
              onClick={() => retry()}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                height: 40,
                padding: "0 16px",
                border: 0,
                borderRadius: 8,
                background: "#d96532",
                color: "#0b0d0f",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <RotateCcw size={14} /> Try again
            </button>
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                height: 40,
                padding: "0 16px",
                border: "1px solid rgba(244,241,236,0.18)",
                borderRadius: 8,
                color: "#f4f1ec",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              <Home size={14} /> Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
