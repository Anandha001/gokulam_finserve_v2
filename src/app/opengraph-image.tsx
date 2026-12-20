import { ImageResponse } from "next/og";
import { SITE } from "@/data/site";
import { THEME_COLORS } from "@/lib/theme";

export const dynamic = "force-static";

export const alt = `${SITE.name} — Structured Wealth. Protected Legacy.`;
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px 72px",
          background: `linear-gradient(145deg, ${THEME_COLORS.navyDeep} 0%, ${THEME_COLORS.navy} 55%, ${THEME_COLORS.navyMid} 100%)`,
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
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
                width: "54px",
                height: "54px",
                borderRadius: "14px",
                border: `2px solid ${THEME_COLORS.goldBright}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 700,
                color: THEME_COLORS.goldBright,
              }}
            >
              G
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "24px", fontWeight: 700, letterSpacing: "0.14em" }}>
                GOKULAM
              </span>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.32em",
                  color: THEME_COLORS.goldBright,
                  marginTop: "2px",
                }}
              >
                FINSERVE
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(227,184,87,0.45)",
              background: "rgba(227,184,87,0.12)",
              color: THEME_COLORS.goldBright,
              fontSize: "15px",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            13 Regulated Verticals
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "1060px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "66px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            <span>Structured Wealth.</span>
            <span style={{ color: THEME_COLORS.goldBright }}>Protected Legacy.</span>
          </div>
          <div
            style={{
              width: "96px",
              height: "4px",
              borderRadius: "4px",
              background: `linear-gradient(90deg, ${THEME_COLORS.gold}, ${THEME_COLORS.goldBright})`,
              marginTop: "28px",
              marginBottom: "24px",
            }}
          />
          <p
            style={{
              fontSize: "22px",
              lineHeight: 1.4,
              color: THEME_COLORS.mist,
              margin: 0,
            }}
          >
            Mutual Funds · SIF · PMS · AIF · Bonds · NCDs · Corporate FDs · LIC · Insurance · Loans
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(203,213,225,0.2)",
            paddingTop: "24px",
            fontSize: "18px",
            color: THEME_COLORS.mist,
          }}
        >
          <span>Free SIP, Goal, EMI &amp; Protection Calculators</span>
          <span style={{ color: THEME_COLORS.goldBright, fontWeight: 600 }}>
            Private Wealth Advisory · India
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
