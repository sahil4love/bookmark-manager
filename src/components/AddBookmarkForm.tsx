import { addBookmark } from "@/app/actions/bookmarks";

export function AddBookmarkForm() {
  return (
    <form
      action={addBookmark}
      className="border border-(--color-rule) bg-(--color-card) rounded-sm p-5 mb-8"
    >
      <p className="font-mono text-[11px] uppercase tracking-widest text-(--color-sage) mb-3">
        New entry
      </p>
      <div className="flex flex-col gap-3">
        <input
          name="title"
          type="text"
          placeholder="Title"
          required
          className="font-serif text-lg bg-transparent border-b border-(--color-rule) pb-2 outline-none focus:border-(--color-ink) placeholder:text-(--color-rule)"
        />
        <input
          name="url"
          type="text"
          placeholder="example.com/article"
          required
          className="font-mono text-sm bg-transparent border-b border-(--color-rule) pb-2 outline-none focus:border-(--color-ink) placeholder:text-(--color-rule)"
        />
        <input
          name="tags"
          type="text"
          placeholder="tags, separated, by commas"
          className="font-mono text-sm bg-transparent border-b border-(--color-rule) pb-2 outline-none focus:border-(--color-ink) placeholder:text-(--color-rule)"
        />
        <button
          type="submit"
          className="self-start mt-2 font-mono text-xs uppercase tracking-widest bg-(--color-ink) text-(--color-paper) px-4 py-2 rounded-sm hover:bg-(--color-sage) transition-colors"
        >
          File it
        </button>
      </div>
    </form>
  );
}
