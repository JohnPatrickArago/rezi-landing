import type { Metadata } from "next";
import Link from "next/link";
import AuthShell from "../components/auth/AuthShell";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Log in | Rezi" };

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to see your trips, saved stays, and messages."
      footer={
        <>
          New to Rezi?{" "}
          <Link href="/register" className="font-medium text-[#0f1115] underline underline-offset-4">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
