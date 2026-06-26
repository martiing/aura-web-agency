import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0712",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            border: "6px solid #8b5cff",
            boxShadow: "0 0 44px rgba(139,92,255,0.9)",
            fontSize: "74px",
            fontWeight: 700,
            color: "#ffffff",
          }}
        >
          A
        </div>
      </div>
    ),
    { ...size }
  );
}
