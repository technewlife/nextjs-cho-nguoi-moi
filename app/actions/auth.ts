"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { createUser, findUserByEmail } from "@/lib/db";
import { createSession, deleteSession } from "@/lib/session";

export type AuthState = {
  error?: string;
  values?: { name?: string; email: string };
};

export async function signup(
  prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const name = String(formData.get("name")).trim();
  const email = String(formData.get("email")).trim().toLowerCase();
  const password = String(formData.get("password"));
  const values = { name, email };

  if (name.length < 2) {
    return { error: "Tên cần ít nhất 2 ký tự.", values };
  }
  if (password.length < 8) {
    return { error: "Mật khẩu cần ít nhất 8 ký tự.", values };
  }
  if (await findUserByEmail(email)) {
    return { error: "Email này đã được đăng ký.", values };
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await createUser({ name, email, password: hashed });
  await createSession(user.id);
  redirect("/blog");
}

export async function login(
  prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email")).trim().toLowerCase();
  const password = String(formData.get("password"));

  const user = await findUserByEmail(email);
  const ok = user && (await bcrypt.compare(password, user.password));
  if (!user || !ok) {
    return { error: "Email hoặc mật khẩu không đúng.", values: { email } };
  }

  await createSession(user.id);
  redirect("/blog");
}

export async function logout() {
  await deleteSession();
  redirect("/blog");
}
