"use client";

import { Divider, Field, GoogleButton, PasswordField, SubmitButton } from "../components/auth/fields";

// UI only: wire up your auth logic in onSubmit.
export default function LoginForm() {
  return (
    <>
      <GoogleButton>Continue with Google</GoogleButton>
      <Divider />
      <form onSubmit={(e) => e.preventDefault()} className="space-y-5" noValidate>
        <Field label="Email" type="email" name="email" autoComplete="email" placeholder="you@example.com" />
        <PasswordField
          name="password"
          autoComplete="current-password"
          placeholder="Your password"
          aside={
            <a href="#" className="text-xs font-normal text-[#5b5f6b] underline-offset-4 hover:text-[#0f1115] hover:underline">
              Forgot password?
            </a>
          }
        />
        <label className="flex items-center gap-2.5 text-sm text-[#3d414b]">
          <input type="checkbox" name="remember" className="h-4 w-4 rounded" />
          Keep me logged in on this device
        </label>
        <SubmitButton>Log in</SubmitButton>
      </form>
    </>
  );
}
