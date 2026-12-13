import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getPost } from "@/lib/posts";

export const alt = "Ảnh xem trước bài viết";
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

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPost(id);
  const title = post ? post.title : "Blog TechNewLife";
  const excerpt = post
    ? post.body.replace(/\s+/g, " ").slice(0, 110)
    : "Học Next.js 16 từng bước từ con số 0.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "54px 64px",
          background: "#0b0b0d",
          color: "#ececf1",
          fontFamily: "BeVietnam",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img
            src={logoSrc}
            width={52}
            height={52}
            style={{ borderRadius: 12 }}
          />
          <span style={{ fontSize: 28, color: "#7dcfff" }}>
            TECHNEWLIFE
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 54, lineHeight: 1.2 }}>{title}</div>
          <div style={{ fontSize: 26, color: "#9a9aa8" }}>{excerpt}</div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#f5a524",
          }}
        >
          <span>Bài viết #{id}</span>
          <span>Next.js 16 · Blog TechNewLife</span>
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
