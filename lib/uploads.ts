import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

// Thư mục lưu ảnh tải lên: NGOÀI public/ (bản production chỉ phục vụ
// những file có trong public/ lúc build), đọc ra bằng app/uploads/[name]
export const UPLOAD_DIR = path.join(process.cwd(), "uploads");

// Loại ảnh được nhận → đuôi file
const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const MAX_SIZE = 2 * 1024 * 1024; // 2 MB

// Kiểm tra file: trả về câu báo lỗi, hoặc null nếu hợp lệ
export function checkCover(file: File) {
  if (!TYPES[file.type]) return "Chỉ nhận ảnh JPG, PNG hoặc WebP.";
  if (file.size > MAX_SIZE) return "Ảnh tối đa 2 MB.";
  return null;
}

// Lưu ảnh với tên ngẫu nhiên, trả về tên file để ghi vào database
export async function saveCover(file: File) {
  const name = `${randomUUID()}.${TYPES[file.type]}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  await mkdir(UPLOAD_DIR, { recursive: true });
  await writeFile(path.join(UPLOAD_DIR, name), bytes);
  return name;
}
