import { NextResponse, type NextRequest } from "next/server";
import { decrypt } from "@/lib/session";

// Chạy TRƯỚC khi vào trang: chưa đăng nhập thì chuyển tới /login
export async function proxy(request: NextRequest) {
  const session = await decrypt(request.cookies.get("session")?.value);
  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

// Chỉ chạy proxy cho những đường dẫn này
export const config = {
  matcher: ["/blog/new", "/blog/:id/edit"],
};
