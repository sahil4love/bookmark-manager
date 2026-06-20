import Link from "next/link";
import { getAllTags } from "@/lib/db";

export async function SiteHeader({ activeTag }: { activeTag?: string }) {
  const tags = await getAllTags();

  return (
    <header className="border-b border-(--color-rule)">
      <div className="max-w-2xl mx-auto px-6 pt-10 pb-6">
        <Link href="/" className="inline-block">
          <h1 className="font-serif text-3xl font-bold tracking-tight">
            Catalogue
          </h1>
        </Link>
        <p className="font-mono text-xs text-(--color-sage) mt-1 uppercase tracking-widest">
          Save it once. Find it always.
        </p>

        {tags.length > 0 && (
          <nav className="flex flex-wrap gap-2 mt-5">
            <Link
              href="/"
              className={`font-mono text-xs px-2.5 py-1 rounded-sm border transition-colors ${
                !activeTag
                  ? "bg-(--color-ink) text-(--color-paper) border-(--color-ink)"
                  : "border-(--color-rule) hover:border-(--color-ink)"
              }`}
            >
              all
            </Link>
            {tags.map((tag) => (
              <Link
                key={tag}
                href={`/tags/${encodeURIComponent(tag)}`}
                className={`font-mono text-xs px-2.5 py-1 rounded-sm border transition-colors ${
                  activeTag?.toLowerCase() === tag.toLowerCase()
                    ? "bg-(--color-ink) text-(--color-paper) border-(--color-ink)"
                    : "border-(--color-rule) hover:border-(--color-ink)"
                }`}
              >
                #{tag}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
