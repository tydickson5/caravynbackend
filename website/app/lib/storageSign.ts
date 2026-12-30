import { extractStorageObjectPath } from './mediaUrl';
import { getSupabaseConfig } from './supabaseConfig';

/**
 * Server-side helper to create a short-lived signed URL for private Supabase
 * Storage objects using the service role key. Returns null if signing is not
 * configured or fails (for example, if the bucket/object is not enabled yet).
 */
export async function signStorageObjectUrl(
  pathOrUrl: string | null | undefined,
  bucket: string,
  expiresIn = 3600
): Promise<string | null> {
  const objectPath = extractStorageObjectPath(pathOrUrl);
  if (!objectPath) return null;

  const { supabaseUrl, serviceRoleKey } = getSupabaseConfig();
  if (!supabaseUrl || !serviceRoleKey) return null;

  if (pathOrUrl && (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://'))) {
    try {
      if (new URL(pathOrUrl).origin !== new URL(supabaseUrl).origin) {
        return null;
      }
    } catch {
      return null;
    }
  }

  try {
    const encodedPath = objectPath
      .split('/')
      .map((segment) => encodeURIComponent(segment))
      .join('/');

    const res = await fetch(
      `${supabaseUrl}/storage/v1/object/sign/${encodeURIComponent(bucket)}/${encodedPath}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: serviceRoleKey,
          Authorization: `Bearer ${serviceRoleKey}`,
        },
        body: JSON.stringify({ expiresIn }),
        cache: 'no-store',
      }
    );

    if (!res.ok) {
      return null;
    }

    const data = (await res.json()) as { signedURL?: string; signedUrl?: string };
    const signedPath = data.signedURL || data.signedUrl;
    if (!signedPath) return null;

    if (signedPath.startsWith('http://') || signedPath.startsWith('https://')) {
      return signedPath;
    }

    const normalized = signedPath.startsWith('/') ? signedPath : `/${signedPath}`;
    if (normalized.startsWith('/storage/v1/')) {
      return `${supabaseUrl}${normalized}`;
    }
    return `${supabaseUrl}/storage/v1${normalized}`;
  } catch {
    return null;
  }
}
