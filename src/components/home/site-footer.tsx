import { Container } from "@/components/shared/section";

const links = [
  { href: "#features", label: "Features" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
  { href: "#privacy", label: "Privacy Policy" },
  { href: "#terms", label: "Terms of Service" },
];

export function SiteFooter() {
  return (
    <footer id="about" className="bg-surface py-gutter-xl scroll-mt-16">
      <Container className="gap-gutter-lg flex flex-col items-start justify-between md:flex-row md:items-center">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-title-lg text-on-surface">Make My Marriage</span>
          <p className="text-body-sm text-on-surface-variant">
            Everything your wedding needs, together in one place.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="gap-gutter-lg flex flex-wrap items-center">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-body-sm text-on-surface-variant hover:text-primary ease-state-change transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
