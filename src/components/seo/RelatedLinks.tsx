import Link from "next/link";
import type { RelatedLink } from "@/lib/types";

// Internal links to related pages, so visitors and search engines find the more specific pages.
export function RelatedLinks({ links, title = "Bekijk ook" }: { links: RelatedLink[]; title?: string }) {
  if (links.length === 0) return null;

  return (
    <nav aria-label={title} className="grid gap-6 md:grid-cols-12">
      <h2 className="heading text-3xl md:col-span-4">{title}</h2>
      <ul className="border-t border-border md:col-span-8">
        {links.map((link) => (
          <li key={link.href} className="border-b border-border">
            <Link
              href={link.href}
              prefetch={false}
              className="block py-4 text-lg font-semibold hover:underline hover:decoration-primary hover:underline-offset-8"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
