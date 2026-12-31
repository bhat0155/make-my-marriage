import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { Container } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { MobileNav } from "./mobile-nav";

export const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#about", label: "About" },
] as const;

export function SiteHeader() {
  return (
    <header className="bg-surface-container-low border-outline-variant sticky top-0 z-30 border-b">
      <Container className="gap-gutter-md flex h-16 items-center justify-between">
        <Logo />

        <nav aria-label="Primary navigation" className="gap-gutter-xl hidden items-center md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-on-surface-variant hover:text-primary ease-state-change transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="gap-gutter-sm hidden items-center md:flex">
          <Button asChild variant="tertiary" size="sm" className="px-gutter-md">
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/signup">Get Started</Link>
          </Button>
        </div>

        <MobileNav links={navLinks} />
      </Container>
    </header>
  );
}
