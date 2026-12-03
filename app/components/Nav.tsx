"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/#browse", label: "Stays" },
  { href: "/#destinations", label: "Destinations" },
  { href: "/#how", label: "How booking works" },
  { href: "/#faq", label: "Help" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-black/5 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <span className="text-lg font-bold tracking-tight text-[#0f1115]">
          Rezi
        </span>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#5b5f6b] transition-colors hover:text-[#0f1115]"
            >
              {link.label}
            </a>
          ))}
          <a href="/login" className="text-sm font-medium text-[#0f1115] hover:underline hover:underline-offset-4">
            Log in
          </a>
          <a href="/register" className="text-sm font-medium text-[#0f1115] hover:underline hover:underline-offset-4">
            Sign up
          </a>
          <a
            href="/#owners"
            className="rounded-full bg-[#0f1115] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#26292f]"
          >
            List your place
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 md:hidden"
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-black/5 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm text-[#5b5f6b]"
              >
                {link.label}
              </a>
            ))}
            <a href="/login" className="text-sm font-medium text-[#0f1115]">
              Log in
            </a>
            <a href="/register" className="text-sm font-medium text-[#0f1115]">
              Sign up
            </a>
            <a
              href="/#owners"
              onClick={() => setOpen(false)}
              className="rounded-full bg-[#0f1115] px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              List your place
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
