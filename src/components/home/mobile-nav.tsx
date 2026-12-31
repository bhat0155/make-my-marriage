"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

type NavLink = { href: string; label: string };

/** Hamburger button + dropdown drawer, shown below the `md` breakpoint. */
export function MobileNav({ links }: { links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia?.("(min-width: 768px)");
    const onChange = () => desktop?.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    desktop?.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop?.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Toggle navigation menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="bg-surface-container-low text-on-surface border-outline-variant hover:bg-primary-container hover:text-primary ease-state-change rounded-base focus-visible:outline-primary inline-flex size-10 items-center justify-center border transition-colors focus-visible:outline-2"
      >
        {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="border-outline-variant bg-surface-container-low px-gutter-md py-gutter-md absolute inset-x-0 top-full border-t border-b"
        >
          <div className="gap-gutter-sm flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className="font-label text-label-lg text-on-surface px-gutter-sm hover:bg-primary-container hover:text-primary rounded-base py-2"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-gutter-sm border-outline-variant gap-gutter-sm flex flex-col border-t">
              <Link
                href="/login"
                onClick={close}
                className="border-outline-variant font-label text-label-lg text-on-surface rounded-base w-full border py-2.5 text-center"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                onClick={close}
                className="bg-primary text-on-primary font-label text-label-lg rounded-base w-full py-2.5 text-center"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
