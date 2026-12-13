import type { Metadata } from "next";
import Link from "next/link";
import SignupForm from "./signup-form";

export const metadata: Metadata = {
  title: "Đăng ký",
  robots: { index: false, follow: false },
};

export default function SignupPage() {
  return (
    <div className="mx-auto w-full max-w-sm">
      <h1 className="mb-6 text-3xl font-bold">Đăng ký</h1>
      <SignupForm />
      <p className="mt-6 text-sm text-zinc-500">
        Đã có tài khoản?{" "}
        <Link href="/login" className="font-medium text-black underline">
          Đăng nhập
        </Link>
      </p>
    </div>
  );
}
