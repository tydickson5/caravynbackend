import { getSupabaseConfig } from './supabaseConfig';

const SUPABASE_OBJECT_PATH_REGEX =
  /\/storage\/v1\/object\/(?:public|sign|authenticated)\/([^/]+)\/(.+)$/;

/**
 * Extracts the storage object key (e.g. `userId/postId/file.jpg`) from either a
 * relative storage path or a full Supabase Storage URL (public, signed, or authenticated).
 * Returns null for local public assets (`/blog/...`), `data:` URIs, or non-Supabase URLs.
 */
export function extractStorageObjectPath(path?: string | null): string | null {
  if (!path) return null;
  if (path.startsWith('/') || path.startsWith('data:')) {
    return null;
  }

  if (path.startsWith('http://') || path.startsWith('https://')) {
    try {
      const url = new URL(path);
      const match = url.pathname.match(SUPABASE_OBJECT_PATH_REGEX);
      if (match && match[2]) {
        return decodeURIComponent(match[2]).replace(/^\/+/, '');
      }
      return null;
    } catch {
      return null;
    }
  }

  return path.replace(/^\/+/, '') || null;
}

/**
 * Resolves media URLs for standard post media (`post-media` bucket).
 * Preserves already-signed URLs, local `/...` paths, and external URLs.
 */
export function getMediaUrl(path?: string | null): string | null {
  if (!path) return null;
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('/') ||
    path.startsWith('data:')
  ) {
    return path;
  }
  const { supabaseUrl, storageBucket } = getSupabaseConfig();
  const cleanPath = path.replace(/^\/+/, '');
  return `${supabaseUrl}/storage/v1/object/public/${storageBucket}/${cleanPath}`;
}

/**
 * Resolves thumbnail URLs for map annotation pins (`mini-post-media` bucket).
 * Preserves already-signed `mini-post-media` URLs, local `/...` paths, and external URLs.
 */
export function getMiniPostMediaUrl(path?: string | null): string | null {
  if (!path) return null;
  if (path.startsWith('/') || path.startsWith('data:')) {
    return path;
  }

  const { supabaseUrl, miniStorageBucket } = getSupabaseConfig();

  if (
    (path.startsWith('http://') || path.startsWith('https://')) &&
    path.includes(`/storage/v1/object/sign/${miniStorageBucket}/`)
  ) {
    return path;
  }

  const objectPath = extractStorageObjectPath(path);
  if (objectPath) {
    return `${supabaseUrl}/storage/v1/object/public/${miniStorageBucket}/${objectPath}`;
  }

  return path;
}
