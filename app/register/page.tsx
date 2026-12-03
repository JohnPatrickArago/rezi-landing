import type { Metadata } from "next";
import Link from "next/link";
import AuthShell from "../components/auth/AuthShell";
import RegisterForm from "./RegisterForm";

export const metadata: Metadata = { title: "Create an account | Rezi" };

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Book stays across the Philippines, or list your own place."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-[#0f1115] underline underline-offset-4">
            Log in
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
