import { ImageResponse } from "next/og";

export const alt = "AURA Web Agency";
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#08060f",
          backgroundImage:
            "radial-gradient(circle at 50% 36%, rgba(139,92,255,0.38), transparent 58%)",
          color: "#f5f3ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "138px",
              height: "138px",
              borderRadius: "50%",
              border: "5px solid #8b5cff",
              boxShadow: "0 0 75px rgba(139,92,255,0.85)",
              fontSize: "78px",
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            A
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: "100px",
                fontWeight: 700,
                letterSpacing: "16px",
                lineHeight: 1,
              }}
            >
              AURA
            </div>
            <div
              style={{
                fontSize: "30px",
                letterSpacing: "18px",
                color: "#c4b1ff",
                marginTop: "10px",
              }}
            >
              WEB AGENCY
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "50px",
            fontSize: "31px",
            color: "#9a92bc",
          }}
        >
          Modern websites for businesses that want to be seen.
        </div>
      </div>
    ),
    { ...size }
  );
}
