"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { contact, navItems } from "@/lib/content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#17161c]/94 text-white shadow-xl shadow-black/10 backdrop-blur">
      <div className="wide-container flex min-h-[86px] items-center justify-between gap-5">
        <Link href="/" aria-label="Coulter Construction home" className="block w-[116px]">
          <Image
            src="/images/coulter-logo-transparent.png"
            alt="Coulter Construction"
            width={963}
            height={649}
            priority
            className="h-auto w-full"
          />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition hover:text-white ${
                  active ? "text-white" : "text-white/72"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={contact.phoneHref} className="btn btn-outline-light">
            Call {contact.phone}
          </a>
          <Link href="/contact" className="btn btn-light">
            Contact Us
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="grid gap-1.5">
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
          </span>
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#17161c] lg:hidden">
          <nav className="container grid gap-2 py-5" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-[8px] px-3 py-3 text-base font-semibold text-white/86 hover:bg-white/8"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <a href={contact.phoneHref} className="btn btn-outline-light">
                Call {contact.phone}
              </a>
              <Link href="/contact" className="btn btn-light" onClick={() => setOpen(false)}>
                Request a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
