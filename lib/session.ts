import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

// Khóa bí mật dùng để ký cookie (nằm trong file .env.local)
const key = new TextEncoder().encode(process.env.SESSION_SECRET);
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

type Session = { userId: number };

export async function createSession(userId: number) {
  const expires = new Date(Date.now() + SEVEN_DAYS);
  const token = await new SignJWT({ userId })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(expires)
    .sign(key);

  const cookieStore = await cookies();
  cookieStore.set("session", token, {
    httpOnly: true, // JavaScript trên trình duyệt không đọc được
    secure: true, // chỉ gửi qua https (localhost được miễn)
    sameSite: "lax",
    expires,
    path: "/",
  });
}

export async function decrypt(token: string | undefined) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify<Session>(token, key);
    return payload;
  } catch {
    return null; // chữ ký sai hoặc cookie đã hết hạn
  }
}

export async function getSession() {
  const cookieStore = await cookies();
  return decrypt(cookieStore.get("session")?.value);
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}
