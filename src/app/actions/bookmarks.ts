"use server";

import { revalidatePath } from "next/cache";
import { createBookmark, deleteBookmark } from "@/lib/db";

function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  if (!/^https?:\/\//i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

function parseTags(raw: string): string[] {
  return raw
    .split(",")
    .map((t) => t.trim())
    .filter((t) => t.length > 0);
}

export async function addBookmark(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const urlRaw = String(formData.get("url") ?? "").trim();
  const tagsRaw = String(formData.get("tags") ?? "").trim();

  if (!title || !urlRaw) {
    throw new Error("Title and URL are required.");
  }

  await createBookmark({
    title,
    url: normalizeUrl(urlRaw),
    tags: parseTags(tagsRaw),
  });

  revalidatePath("/");
  revalidatePath("/tags/[tag]", "page");
}

export async function removeBookmark(id: string) {
  await deleteBookmark(id);
  revalidatePath("/");
  revalidatePath("/tags/[tag]", "page");
}
