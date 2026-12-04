import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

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
          backgroundColor: "#F7F6F2",
          padding: "64px 72px",
          border: "16px solid #123D32",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "58px",
                height: "58px",
                borderRadius: "14px",
                backgroundColor: "#123D32",
                color: "#F7F6F2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
              }}
            >
              RR
            </div>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 700,
                color: "#1B211E",
              }}
            >
              Ranjith R.
            </span>
          </div>

          <div
            style={{
              borderRadius: "999px",
              backgroundColor: "#E8EFE9",
              border: "1px solid #B9D2C0",
              padding: "10px 22px",
              fontSize: "18px",
              fontWeight: 600,
              color: "#123D32",
            }}
          >
            5+ Years Experience · SEO · Paid Media · WordPress
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 600,
              letterSpacing: "3px",
              color: "#B89B68",
              textTransform: "uppercase",
            }}
          >
            DIGITAL MARKETING • STRATEGY • GROWTH
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              color: "#1B211E",
            }}
          >
            <span>Digital Marketer &amp;</span>
            <span style={{ color: "#123D32" }}>Growth Specialist.</span>
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#626B65",
              maxWidth: "900px",
              lineHeight: 1.45,
            }}
          >
            SEO, Google Ads, Meta Ads, Performance Marketing, E-Commerce &amp;
            WordPress Website Development.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #E1E5DF",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#626B65",
          }}
        >
          <span>dmranjithvic@gmail.com</span>
          <span style={{ color: "#123D32", fontWeight: 600 }}>
            India · Australia · US Stakeholders
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
