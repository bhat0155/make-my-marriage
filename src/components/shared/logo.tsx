import { Heart } from "lucide-react";
import Link from "next/link";

/** Brand mark + wordmark, linking to the homepage. */
export function Logo() {
  return (
    <Link
      href="/"
      className="gap-gutter-sm rounded-base focus-visible:outline-primary flex items-center focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span className="bg-primary text-on-primary rounded-base flex size-8 items-center justify-center">
        <Heart size={16} aria-hidden />
      </span>
      <span className="font-headline text-title-lg text-on-surface">Make My Marriage</span>
    </Link>
  );
}
