import { getAllBookmarks } from "@/lib/db";
import { SiteHeader } from "@/components/SiteHeader";
import { AddBookmarkForm } from "@/components/AddBookmarkForm";
import { BookmarkCard } from "@/components/BookmarkCard";
import { EmptyState } from "@/components/EmptyState";

export default async function HomePage() {
  const bookmarks = await getAllBookmarks();

  return (
    <>
      <SiteHeader />
      <main className="flex-1 max-w-2xl w-full mx-auto px-6 py-8">
        <AddBookmarkForm />

        {bookmarks.length === 0 ? (
          <EmptyState message="Nothing filed yet. Add your first link above." />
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
