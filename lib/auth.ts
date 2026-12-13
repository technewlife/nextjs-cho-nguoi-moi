import { findUserById } from "./db";
import { getSession } from "./session";

// Ai đang đăng nhập? Trả về { id, name } hoặc null
export async function getCurrentUser() {
  "use cache: private"; // kết quả riêng cho từng người, tính khi có request
  const session = await getSession();
  if (!session) return null;
  return (await findUserById(session.userId)) ?? null;
}
