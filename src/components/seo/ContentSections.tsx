import type { ContentSection } from "@/lib/types";
import { cn } from "@/lib/utils";

// Text blocks on landing pages: heading left, text or a list of short items right.
export function ContentSections({ sections, className }: { sections: ContentSection[]; className?: string }) {
  return (
    <div className={cn("space-y-20", className)}>
      {sections.map((section) => (
        <section key={section.title} className="grid gap-8 md:grid-cols-12">
          <h2 className="heading text-3xl md:col-span-5">{section.title}</h2>
          <div className="space-y-5 md:col-span-7">
            {section.paragraphs?.map((p) => (
              <p key={p.slice(0, 40)} className="text-lg leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
            {section.items && (
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {section.items.map((item) => (
                  <li key={item.title} className="border-t border-border py-5">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{item.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
