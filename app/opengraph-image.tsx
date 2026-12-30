import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { monogramPath } from "@/lib/monogram";

export const alt = profile.name + ". " + profile.headline;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** A still of the site's terrain, drawn as rows of dots with lit packets. */
function terrain() {
  const dots = [];
  for (let r = 0; r < 15; r++)
    for (let c = 0; c < 84; c++) {
      const u = c / 83;
      const peak = Math.exp(-(((u - 0.72) / 0.13) ** 2)) * 150 * (1 - r / 24);
      const roll = Math.sin(u * 9 + r * 0.35) * 16;
      dots.push(
        <circle
          key={r + "-" + c}
          cx={u * 1200}
          cy={250 + r * r * 0.9 + r * 6 - peak - roll}
          r={1.3 + r * 0.09}
          fill={(c + r * 7) % 41 === 0 ? "#F4F7F5" : "#72F5AE"}
          fillOpacity={0.16 + 0.6 * Math.min(1, peak / 120) + r * 0.012}
        />,
      );
    }
  return dots;
}

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#050706",
        color: "#F4F7F5",
        padding: 64,
        position: "relative",
      }}
    >
      <svg
        width="1200"
        height="520"
        viewBox="0 0 1200 520"
        style={{ position: "absolute", left: 0, top: 165 }}
      >
        {terrain()}
      </svg>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 104,
          letterSpacing: -5,
          lineHeight: 0.98,
        }}
      >
        <span>{profile.firstName}</span>
        <span>{profile.lastName}</span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontSize: 36,
            lineHeight: 1.25,
            letterSpacing: -1,
            width: 640,
          }}
        >
          {profile.headline}
        </span>
        <svg
          width="80"
          height="64"
          viewBox="0 0 40 32"
          fill="none"
          stroke="#72F5AE"
          strokeWidth="2.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d={monogramPath} />
        </svg>
      </div>
    </div>,
    size,
  );
}
