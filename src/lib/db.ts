import { createClient } from "@libsql/client";

export type Bookmark = {
  id: string;
  title: string;
  url: string;
  tags: string[];
  createdAt: string;
};

// One client, reused across requests (serverless-friendly).
const client = createClient({
  url: process.env.TURSO_DATABASE_URL ?? "file:local.db",
  authToken: process.env.TURSO_AUTH_TOKEN,
});

let schemaReady: Promise<void> | null = null;

function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = client.execute(`
      CREATE TABLE IF NOT EXISTS bookmarks (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        url TEXT NOT NULL,
        tags TEXT NOT NULL,
        createdAt TEXT NOT NULL
      )
    `).then(() => undefined);
  }
  return schemaReady;
}

type Row = {
  id: string;
  title: string;
  url: string;
  tags: string;
  createdAt: string;
};

function rowToBookmark(row: Row): Bookmark {
  return {
    id: row.id,
    title: row.title,
    url: row.url,
    tags: JSON.parse(row.tags) as string[],
    createdAt: row.createdAt,
  };
}

export async function getAllBookmarks(): Promise<Bookmark[]> {
  await ensureSchema();
  const result = await client.execute(
    "SELECT * FROM bookmarks ORDER BY createdAt DESC"
  );
  return result.rows.map((row) => rowToBookmark(row as unknown as Row));
}

export async function getBookmarksByTag(tag: string): Promise<Bookmark[]> {
  const all = await getAllBookmarks();
  return all.filter((b) =>
    b.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  );
}

export async function getAllTags(): Promise<string[]> {
  const all = await getAllBookmarks();
  const tags = new Set<string>();
  for (const b of all) {
    for (const t of b.tags) tags.add(t);
  }
  return Array.from(tags).sort();
}

export async function createBookmark(input: {
  title: string;
  url: string;
  tags: string[];
}): Promise<Bookmark> {
  await ensureSchema();
  const bookmark: Bookmark = {
    id: crypto.randomUUID(),
    title: input.title,
    url: input.url,
    tags: input.tags,
    createdAt: new Date().toISOString(),
  };

  await client.execute({
    sql: "INSERT INTO bookmarks (id, title, url, tags, createdAt) VALUES (?, ?, ?, ?, ?)",
    args: [
      bookmark.id,
      bookmark.title,
      bookmark.url,
      JSON.stringify(bookmark.tags),
      bookmark.createdAt,
    ],
  });

  return bookmark;
}

export async function deleteBookmark(id: string): Promise<void> {
  await ensureSchema();
  await client.execute({
    sql: "DELETE FROM bookmarks WHERE id = ?",
    args: [id],
  });
}
