import Link from "next/link";
import type { ReactNode } from "react";

export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="flex min-h-svh flex-col bg-white">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-lg font-bold tracking-tight text-[#0f1115]">
          Rezi
        </Link>
        <Link href="/" className="text-sm text-[#5b5f6b] hover:text-[#0f1115]">
          Back to stays
        </Link>
      </header>

      <main className="flex flex-1 items-start justify-center px-6 pb-16 pt-8 sm:items-center sm:pt-0">
        <div className="settle w-full max-w-[420px]">
          <h1 className="text-3xl font-bold tracking-[-0.02em] text-[#0f1115]">{title}</h1>
          <p className="mt-2 text-[#5b5f6b]">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-sm text-[#5b5f6b]">{footer}</p>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-6xl px-6 py-6 text-xs text-[#6b6f7a]">
        © 2026 Rezi ·{" "}
        <a href="#" className="hover:text-[#0f1115]">Terms</a> ·{" "}
        <a href="#" className="hover:text-[#0f1115]">Privacy</a>
      </footer>
    </div>
  );
}
