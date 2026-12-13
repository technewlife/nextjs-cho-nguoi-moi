import type { Metadata } from "next";
import Link from "next/link";
import LoginForm from "./login-form";

export const metadata: Metadata = {
  title: "Đăng nhập",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-sm">
      <h1 className="mb-6 text-3xl font-bold">Đăng nhập</h1>
      <LoginForm />
      <p className="mt-6 text-sm text-zinc-500">
        Chưa có tài khoản?{" "}
        <Link href="/signup" className="font-medium text-black underline">
          Đăng ký
        </Link>
      </p>
    </div>
  );
}
