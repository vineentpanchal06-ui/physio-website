import { ImageResponse } from "next/og";

export const alt =
  "MoveCare Physiotherapy — home physiotherapy in Delhi and Gurugram";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0b1f33",
          color: "#ffffff",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "18px",
              backgroundColor: "#1c5fe0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "38px",
              fontWeight: 800,
            }}
          >
            m
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "30px", fontWeight: 800 }}>movecare</span>
            <span
              style={{
                fontSize: "13px",
                letterSpacing: "5px",
                color: "#8ac2ff",
              }}
            >
              PHYSIOTHERAPY
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <span
            style={{
              fontSize: "68px",
              lineHeight: 1.05,
              fontWeight: 800,
              letterSpacing: "-2px",
              maxWidth: "980px",
            }}
          >
            Physiotherapy at home.
          </span>
          <span style={{ fontSize: "30px", color: "#b9d9ff" }}>
            Delhi · Gurugram
          </span>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          {["One-to-one care", "Home visits", "Qualified physiotherapist"].map(
            (label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.18)",
                  backgroundColor: "rgba(255,255,255,0.08)",
                  padding: "12px 22px",
                  fontSize: "20px",
                  color: "#e8f2ff",
                }}
              >
                {label}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    { ...size },
  );
}
