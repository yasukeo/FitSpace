import { ImageResponse } from "next/og";

export const alt = "Fit Space — Personal Training & coaching fonctionnel à Témara";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="110" height="110"><g fill="none" stroke="#FF9000" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 24v16"/><path d="M19 19v26"/><path d="M52 24v16"/><path d="M45 19v26"/><path d="M19 32h6l3.5-10 4 20 3.5-10h6"/></g></svg>`,
)}`;

const cardio = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 60" width="1040" height="60" preserveAspectRatio="none"><path d="M0 30 H400 l8 0 l8 -22 l10 44 l8 -22 l8 0 H660 l8 0 l8 -22 l10 44 l8 -22 l8 0 H1040" fill="none" stroke="#FF9000" stroke-opacity="0.85" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
)}`;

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
          background:
            "radial-gradient(120% 80% at 85% 0%, #101a2e 0%, #080e1a 55%)",
          color: "#F4F1EA",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mark} width={110} height={110} alt="" />
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 8,
              color: "#9aa3b8",
              textTransform: "uppercase",
            }}
          >
            Témara · Maroc
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              letterSpacing: 10,
              color: "#FF9000",
              textTransform: "uppercase",
            }}
          >
            Fit Space · Personal Training
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              marginTop: 18,
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -1,
              textTransform: "uppercase",
            }}
          >
            <span style={{ marginRight: 18 }}>L&apos;entraînement qui vous prend</span>
            <span style={{ color: "#FF9000" }}>au sérieux.</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cardio} width={1040} height={56} alt="" />
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 26,
              color: "#9aa3b8",
            }}
          >
            Coaching individuel · Force · Cardio · Fonctionnel
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
