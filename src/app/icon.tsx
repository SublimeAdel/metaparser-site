import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// mirrors the wordmark glyph: red-orange rounded square with a bold </> mark.
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#e75623",
        borderRadius: 7,
        color: "#fffbf5",
        fontSize: 15,
        fontWeight: 700,
        fontFamily: "monospace",
        letterSpacing: "-0.05em",
      }}
    >
      &lt;/&gt;
    </div>,
    size,
  );
}
