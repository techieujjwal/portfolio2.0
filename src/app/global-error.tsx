"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[global-error]", error.digest ?? "unexpected root error");
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#101110",
          color: "#F2EFE6",
          fontFamily:
            "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
          padding: "24px",
        }}
      >
        <main style={{ maxWidth: "560px" }}>
          <p
            style={{
              margin: 0,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: "11px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#FF4D24",
            }}
          >
            Error — something broke
          </p>
          <h1
            style={{
              margin: "20px 0 0",
              fontSize: "clamp(2.5rem, 8vw, 4rem)",
              lineHeight: 0.98,
              letterSpacing: "-0.045em",
              fontWeight: 600,
            }}
          >
            That didn&apos;t{" "}
            <span style={{ color: "#FF4D24" }}>
              compile.
            </span>
          </h1>
          <p
            style={{
              margin: "20px 0 0",
              fontSize: "16px",
              lineHeight: 1.65,
              color: "#B9B6AD",
            }}
          >
            An unexpected error interrupted the site. Try reloading — if it
            keeps happening, email me directly.
          </p>
          {error.digest ? (
            <p
              style={{
                margin: "16px 0 0",
                fontSize: "11px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#85857D",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            >
              Reference: {error.digest}
            </p>
          ) : null}
          <div style={{ marginTop: "28px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                height: "44px",
                padding: "0 20px",
                borderRadius: "4px",
                border: "none",
                backgroundColor: "#FF4D24",
                color: "#101110",
                fontSize: "14px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                height: "44px",
                padding: "0 20px",
                borderRadius: "4px",
                border: "1px solid #41453E",
                backgroundColor: "#1B1D1A",
                color: "#F2EFE6",
                fontSize: "14px",
                fontWeight: 500,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Back home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
