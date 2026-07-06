import { ImageResponse } from "next/og";

export const alt = "MetaParser link preview workbench";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#fffbf5",
        color: "#342924",
        padding: 72,
        fontFamily: "Georgia",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 32,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#e75623",
              color: "#fffbf5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: "-0.05em",
            }}
          >
            &lt;/&gt;
          </div>
          <span style={{ fontWeight: 700 }}>MetaParser</span>
        </div>
        <span style={{ color: "#7d716a", fontSize: 26 }}>
          metaparser.online
        </span>
      </div>

      <div
        style={{
          maxWidth: 840,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            borderRadius: 999,
            background: "#ffe5da",
            color: "#b33f19",
            padding: "12px 20px",
            fontFamily: "Arial",
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          Free metadata preview tool
        </div>
        <h1
          style={{
            margin: "30px 0 0",
            fontSize: 86,
            lineHeight: 0.96,
            letterSpacing: "-0.035em",
            fontWeight: 700,
          }}
        >
          See how your link looks everywhere.
        </h1>
        <p
          style={{
            margin: "28px 0 0",
            color: "#6f625b",
            fontFamily: "Arial",
            fontSize: 31,
            lineHeight: 1.3,
          }}
        >
          Preview Google snippets, Open Graph cards, X cards, raw tags, and SEO
          metadata before you ship.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: 18,
          fontFamily: "Arial",
          fontSize: 24,
          color: "#7d716a",
        }}
      >
        <span>Google preview</span>
        <span style={{ color: "#e75623" }}>+</span>
        <span>Open Graph</span>
        <span style={{ color: "#e75623" }}>+</span>
        <span>Twitter cards</span>
        <span style={{ color: "#e75623" }}>+</span>
        <span>SEO report</span>
      </div>
    </div>,
    size,
  );
}
