import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Blog TechNewLife — Học Next.js từ số 0";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontData = await readFile(
  join(process.cwd(), "assets/BeVietnamPro-SemiBold.ttf"),
);
const logoB64 = await readFile(
  join(process.cwd(), "public/logo.png"),
  "base64",
);
const logoSrc = `data:image/png;base64,${logoB64}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "#0b0b0d",
          color: "#ececf1",
          fontFamily: "BeVietnam",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img
            src={logoSrc}
            width={64}
            height={64}
            style={{ borderRadius: 14 }}
          />
          <span style={{ fontSize: 32, color: "#7dcfff" }}>
            TECHNEWLIFE
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 64, lineHeight: 1.15 }}>
            Blog TechNewLife
          </div>
          <div style={{ fontSize: 30, color: "#a1a1aa" }}>
            Học Next.js 16 từng bước từ con số 0
          </div>
        </div>

        <div style={{ fontSize: 26, color: "#f5a524" }}>
          PostgreSQL · Server Actions · Cache · API · SEO
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "BeVietnam", data: fontData, style: "normal", weight: 600 },
      ],
    },
  );
}
