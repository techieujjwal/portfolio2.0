import { ImageResponse } from "next/og";

export const alt = "Ujjwal Shukla — Software Engineer & Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#101110",
          borderTop: "8px solid #FF4D24",
          color: "#F2EFE6",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#B9B6AD",
          }}
        >
          <div style={{ display: "flex", fontSize: 32, fontWeight: 800, letterSpacing: "-1px", color: "#F2EFE6" }}>
            <span>U</span>
            <span style={{ color: "#FF4D24" }}>.</span>
          </div>
          <span>ujjwalportfolio2.vercel.app</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              fontSize: 104,
              fontWeight: 800,
              letterSpacing: "-5px",
              lineHeight: 0.98,
              color: "#F2EFE6",
            }}
          >
            <span>Ujjwal Shukla</span>
            <span style={{ color: "#FF4D24", fontSize: 56, marginLeft: 8, marginTop: -8 }}>*</span>
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              marginTop: 26,
              fontSize: 34,
              fontWeight: 600,
              color: "#F2EFE6",
            }}
          >
            <span>Building Intelligent</span>
            <span style={{ color: "#FF4D24", marginLeft: 10, marginRight: 10 }}>Solutions</span>
            <span>for a Smarter Tomorrow</span>
          </div>
          <div style={{ marginTop: 16, fontSize: 22, color: "#85857D" }}>
            Next.js · TypeScript · PostgreSQL · Supabase · Gemini API
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #2A2D28",
            paddingTop: 24,
            fontSize: 20,
            color: "#85857D",
          }}
        >
          <span>Top 15 · Zero Day AI Hacking 2025 · HackIndia 2025</span>
          <span>Delhi, India</span>
        </div>
      </div>
    ),
    size
  );
}
