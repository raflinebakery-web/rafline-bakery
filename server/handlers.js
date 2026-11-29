import { get, put } from "@vercel/blob";
import { DEFAULT_CONTENT, mergeContent } from "../src/lib/content-defaults.js";
import { checkPassword, clearSessionCookie, createSessionCookie, isAuthConfigured, isAuthenticated } from "./auth.js";

const CONTENT_PATH = "site/content.json";
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"]);

const json = (data, init = {}) =>
  new Response(JSON.stringify(data), {
    ...init,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...init.headers },
  });

const unauthorized = () => json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });

async function readSavedContent() {
  const result = await get(CONTENT_PATH, { access: "private", useCache: false });
  if (!result || result.statusCode !== 200) return {};
  try {
    return await new Response(result.stream).json();
  } catch {
    return {};
  }
}

export async function getContent() {
  try {
    return json(await readSavedContent());
  } catch (error) {
    console.error("Failed to read content:", error);
    return json({}, { status: 200 });
  }
}

export async function saveContent(request) {
  if (!isAuthenticated(request)) return unauthorized();

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Data tidak valid." }, { status: 400 });
  }

  const content = mergeContent(DEFAULT_CONTENT, body);
  await put(CONTENT_PATH, JSON.stringify(content), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
  return json(content);
}

export async function uploadImage(request) {
  if (!isAuthenticated(request)) return unauthorized();

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!file || typeof file === "string") return json({ error: "File tidak ditemukan." }, { status: 400 });
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) return json({ error: "Format gambar tidak didukung." }, { status: 400 });
  if (file.size > MAX_UPLOAD_BYTES) return json({ error: "Ukuran gambar maksimal 4 MB." }, { status: 400 });

  const extension = file.type.split("/")[1].replace("jpeg", "jpg");
  const blob = await put(`uploads/foto.${extension}`, file, {
    access: "private",
    addRandomSuffix: true,
    contentType: file.type,
  });
  return json({ url: `/api/image?p=${encodeURIComponent(blob.pathname)}` });
}

export async function serveImage(request) {
  const pathname = new URL(request.url).searchParams.get("p") || "";
  if (!pathname.startsWith("uploads/") || pathname.includes("..")) {
    return new Response("Not found", { status: 404 });
  }

  const result = await get(pathname, {
    access: "private",
    ifNoneMatch: request.headers.get("if-none-match") ?? undefined,
  });
  if (!result) return new Response("Not found", { status: 404 });

  // Uploaded files get a random suffix, so a given pathname never changes.
  const cacheHeaders = { ETag: result.blob.etag, "Cache-Control": "public, max-age=31536000, immutable" };
  if (result.statusCode === 304) return new Response(null, { status: 304, headers: cacheHeaders });

  return new Response(result.stream, {
    headers: { ...cacheHeaders, "Content-Type": result.blob.contentType },
  });
}

export function getSession(request) {
  return json({ configured: isAuthConfigured(), authenticated: isAuthenticated(request) });
}

export async function login(request) {
  if (!isAuthConfigured()) {
    return json({ error: "Kata sandi admin belum diatur (ADMIN_PASSWORD)." }, { status: 503 });
  }
  const body = await request.json().catch(() => ({}));
  if (!checkPassword(body?.password)) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return json({ error: "Kata sandi salah." }, { status: 401 });
  }
  return json({ authenticated: true }, { headers: { "Set-Cookie": createSessionCookie() } });
}

export function logout() {
  return json({ authenticated: false }, { headers: { "Set-Cookie": clearSessionCookie() } });
}
