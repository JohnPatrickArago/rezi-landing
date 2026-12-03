"use client";

import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";

export const inputClass =
  "w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-[15px] text-[#0f1115] outline-none transition-[border-color,box-shadow] placeholder:text-[#8a8e98] hover:border-black/25 focus:border-[#0e7a5f] focus:shadow-[0_0_0_3px_rgba(14,122,95,0.15)] focus-visible:outline-none";

export function Field({
  label,
  hint,
  aside,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; aside?: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-[#0f1115]">
        {label}
        {aside}
      </span>
      <input {...props} className={inputClass} />
      {hint && <span className="mt-1.5 block text-xs text-[#6b6f7a]">{hint}</span>}
    </label>
  );
}

export function PasswordField({
  label = "Password",
  hint,
  aside,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label?: string; hint?: string; aside?: ReactNode }) {
  const [show, setShow] = useState(false);
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-[#0f1115]">
        {label}
        {aside}
      </span>
      <span className="relative block">
        <input {...props} type={show ? "text" : "password"} className={`${inputClass} pr-12`} />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-[#6b6f7a] hover:text-[#0f1115]"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </span>
      {hint && <span className="mt-1.5 block text-xs text-[#6b6f7a]">{hint}</span>}
    </label>
  );
}

export function SubmitButton({ children }: { children: ReactNode }) {
  return (
    <button
      type="submit"
      className="w-full rounded-xl bg-[#0f1115] px-5 py-3.5 text-sm font-semibold text-white transition-[background-color,transform] hover:bg-[#2a2d34] active:scale-[0.99]"
    >
      {children}
    </button>
  );
}

export function Divider() {
  return (
    <div className="my-6 flex items-center gap-4 text-xs text-[#8a8e98]">
      <span className="h-px flex-1 bg-black/10" />
      or
      <span className="h-px flex-1 bg-black/10" />
    </div>
  );
}

export function GoogleButton({ children }: { children: ReactNode }) {
  return (
    <button
      type="button"
      className="flex w-full items-center justify-center gap-3 rounded-xl border border-black/12 bg-white px-5 py-3 text-sm font-medium text-[#0f1115] transition-colors hover:bg-black/[0.03]"
    >
      <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
        <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
      </svg>
      {children}
    </button>
  );
}
