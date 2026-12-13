export const SITE_URL =
  process.env.SITE_URL ?? "http://localhost:3000";

export const SITE_NAME = "Blog TechNewLife";

// Thông tin Open Graph dùng chung cho mọi trang
export const BASE_OG = {
  siteName: SITE_NAME,
  locale: "vi_VN",
} as const;
