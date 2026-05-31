import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0d0f1a 0%, #13152b 50%, #0d0f1a 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Purple glow orb top-right */}
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(124,58,237,0.35) 0%, transparent 70%)",
          }}
        />
        {/* Blue glow orb bottom-left */}
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)",
          }}
        />

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "40px" }}>
          <div
            style={{
              width: 56,
              height: 56,
              background: "linear-gradient(135deg, #7c3aed, #3b82f6)",
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "#fff", fontWeight: 900, fontSize: 28 }}>D</span>
          </div>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 32 }}>don-social</span>
        </div>

        {/* Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(124,58,237,0.2)",
            border: "1px solid rgba(124,58,237,0.4)",
            borderRadius: 999,
            padding: "8px 20px",
            marginBottom: 28,
          }}
        >
          <span style={{ color: "#a78bfa", fontSize: 18, fontWeight: 600 }}>
            Trusted by 200+ Growing Brands
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            color: "#fff",
            fontSize: 62,
            fontWeight: 800,
            lineHeight: 1.1,
            margin: "0 0 24px 0",
            maxWidth: 820,
          }}
        >
          Grow Your Brand on{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #7c3aed, #3b82f6)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Instagram, TikTok & LinkedIn
          </span>
        </h1>

        {/* Subtitle */}
        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 26, margin: "0 0 48px 0", maxWidth: 700 }}>
          Full-service social media management: content, community, analytics — all handled for you.
        </p>

        {/* Stats */}
        <div style={{ display: "flex", gap: "48px" }}>
          {[["2M+", "Followers Grown"], ["4.2%", "Avg Engagement"], ["6+", "Platforms"]].map(([val, label]) => (
            <div key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span
                style={{
                  background: "linear-gradient(90deg, #7c3aed, #3b82f6)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                  fontSize: 38,
                  fontWeight: 800,
                }}
              >
                {val}
              </span>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 17 }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Domain */}
        <div
          style={{
            position: "absolute",
            bottom: 60,
            right: 80,
            color: "rgba(255,255,255,0.35)",
            fontSize: 20,
          }}
        >
          don-social.com
        </div>
      </div>
    ),
    { ...size }
  );
}
