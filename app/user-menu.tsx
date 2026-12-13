import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "./actions/auth";

export default async function UserMenu() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="ml-auto flex gap-6">
        <Link href="/login">Đăng nhập</Link>
        <Link href="/signup">Đăng ký</Link>
      </div>
    );
  }

  return (
    <form action={logout} className="ml-auto flex gap-6">
      <span className="text-zinc-500">Xin chào, {user.name}</span>
      <button className="underline">Đăng xuất</button>
    </form>
  );
}
