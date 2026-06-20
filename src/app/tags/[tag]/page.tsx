import { getBookmarksByTag } from "@/lib/db";
import { SiteHeader } from "@/components/SiteHeader";
import { BookmarkCard } from "@/components/BookmarkCard";
import { EmptyState } from "@/components/EmptyState";

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const bookmarks = await getBookmarksByTag(decodedTag);

  return (
    <>
      <SiteHeader activeTag={decodedTag} />
      <main className="flex-1 max-w-2xl w-full mx-auto px-6 py-8">
        <p className="font-mono text-xs uppercase tracking-widest text-(--color-sage) mb-5">
          Filed under #{decodedTag}
        </p>

        {bookmarks.length === 0 ? (
          <EmptyState message={`Nothing tagged "${decodedTag}" yet.`} />
        ) : (
          <ul className="flex flex-col gap-4">
            {bookmarks.map((bookmark) => (
              <BookmarkCard key={bookmark.id} bookmark={bookmark} />
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
