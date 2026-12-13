"use client";

import { useActionState } from "react";
import { login, type AuthState } from "../actions/auth";

const initialState: AuthState = {};

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <input
        name="email"
        type="email"
        required
        placeholder="Email"
        defaultValue={state.values?.email}
        className="w-full rounded-lg border border-zinc-300 px-3 py-2"
      />
      <input
        name="password"
        type="password"
        placeholder="Mật khẩu"
        className="w-full rounded-lg border border-zinc-300 px-3 py-2"
      />
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
      <button
        disabled={pending}
        className="w-full rounded-lg bg-black px-5 py-2 font-medium text-white disabled:opacity-50"
      >
        {pending ? "Đang đăng nhập..." : "Đăng nhập"}
      </button>
    </form>
  );
}
