"use client";

import { useState } from "react";
import { Divider, Field, GoogleButton, PasswordField, SubmitButton, inputClass } from "../components/auth/fields";

const roles = [
  { id: "guest", label: "I want to book stays" },
  { id: "owner", label: "I want to list a place" },
] as const;

// UI only: wire up your registration logic in onSubmit.
export default function RegisterForm() {
  const [role, setRole] = useState<(typeof roles)[number]["id"]>("guest");

  return (
    <>
      <GoogleButton>Sign up with Google</GoogleButton>
      <Divider />
      <form onSubmit={(e) => e.preventDefault()} className="space-y-5" noValidate>
        <fieldset>
          <legend className="mb-1.5 text-sm font-medium text-[#0f1115]">What brings you to Rezi?</legend>
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-black/[0.05] p-1">
            {roles.map((r) => (
              <label
                key={r.id}
                className={`cursor-pointer rounded-lg px-3 py-2.5 text-center text-sm transition-[background-color,color,box-shadow] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#0e7a5f] ${
                  role === r.id
                    ? "bg-white font-medium text-[#0f1115] shadow-[0_1px_3px_rgba(15,17,21,0.12)]"
                    : "text-[#5b5f6b] hover:text-[#0f1115]"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={r.id}
                  checked={role === r.id}
                  onChange={() => setRole(r.id)}
                  className="sr-only"
                />
                {r.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="First name" name="firstName" autoComplete="given-name" placeholder="Juan" />
          <Field label="Last name" name="lastName" autoComplete="family-name" placeholder="Dela Cruz" />
        </div>

        <Field label="Email" type="email" name="email" autoComplete="email" placeholder="you@example.com" />

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[#0f1115]">Mobile number</span>
          <span className="flex">
            <span className="flex items-center rounded-l-xl border border-r-0 border-black/12 bg-black/[0.03] px-3.5 text-[15px] text-[#3d414b]">
              +63
            </span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel-national"
              placeholder="917 123 4567"
              className={`${inputClass} rounded-l-none`}
            />
          </span>
          <span className="mt-1.5 block text-xs text-[#6b6f7a]">
            {role === "owner"
              ? "Guests and our verification team will use this to reach you."
              : "We text your check-in details here."}
          </span>
        </label>

        <PasswordField
          name="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          hint="Use 8 or more characters with a mix of letters and numbers."
        />

        <label className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3d414b]">
          <input type="checkbox" name="terms" className="mt-1 h-4 w-4 shrink-0 rounded" />
          <span>
            I agree to Rezi&apos;s{" "}
            <a href="#" className="font-medium text-[#0f1115] underline underline-offset-4">Terms</a> and{" "}
            <a href="#" className="font-medium text-[#0f1115] underline underline-offset-4">Privacy Policy</a>.
          </span>
        </label>

        <SubmitButton>{role === "owner" ? "Create account and list a place" : "Create account"}</SubmitButton>
      </form>
    </>
  );
}
