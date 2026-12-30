import { cache } from 'react';
import type { Metadata } from 'next';
import TripClientView from './tripClient';
import type { Trip, Post } from '../types/trip';
import { sampleTrip } from '../types/sampleTrip';
import { getSupabaseConfig } from '../lib/supabaseConfig';
import { getMediaUrl, getMiniPostMediaUrl } from '../lib/mediaUrl';
import { signStorageObjectUrl } from '../lib/storageSign';
import { buildPageMetadata } from '../lib/seo';

interface PageProps {
  params: Promise<{ tripId: string }>;
}

async function fetchTripData(tripId: string): Promise<{ trip: Trip; isFallback: boolean }> {
  // If explicitly requesting sample/demo, return sampleTrip
  if (tripId === 'sample' || tripId === 'preview' || tripId === sampleTrip.id) {
    return { trip: sampleTrip, isFallback: false };
  }

  const { supabaseUrl, apiKey, serviceRoleKey } = getSupabaseConfig();

  // Server-side only: Use serviceRoleKey if available to bypass Supabase RLS on posts table,
  // falling back to anon apiKey. Safe because page.tsx is a Next.js Server Component.
  const token = serviceRoleKey || apiKey;
  const cleanUrl = supabaseUrl;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['apikey'] = token;
    headers['Authorization'] = `Bearer ${token}`;
  }

    try {
      // 1. Fetch trip from Supabase
      const tripRes = await fetch(
        `${cleanUrl}/rest/v1/trips?id=eq.${encodeURIComponent(tripId)}&select=*`,
        { headers, cache: 'no-store' }
      );

      if (tripRes.ok) {
        const trips = await tripRes.json();
        if (Array.isArray(trips) && trips.length > 0) {
          const trip = trips[0];
          let posts: Post[] = [];

          // 2. Try fetching posts via trip_items
          try {
            const itemsRes = await fetch(
              `${cleanUrl}/rest/v1/trip_items?trip_id=eq.${encodeURIComponent(tripId)}&select=post_id`,
              { headers, cache: 'no-store' }
            );
            if (itemsRes.ok) {
              const items = await itemsRes.json();
              if (Array.isArray(items) && items.length > 0) {
                const postIds = items
                  .map((it: { post_id: string }) => `"${it.post_id}"`)
                  .join(',');
                const postsRes = await fetch(
                  `${cleanUrl}/rest/v1/posts?id=in.(${postIds})&order=created_at.asc&select=*`,
                  { headers, cache: 'no-store' }
                );
                if (postsRes.ok) {
                  posts = await postsRes.json();
                }
              }
            }
          } catch (err) {
            console.warn('Error fetching trip_items:', err);
          }

          // 3. Fallback: Query posts by user_id and dates if trip_items didn't have posts
          if (posts.length === 0 && trip.user_id && trip.created_at) {
            try {
              let dateFilter = `created_at=gte.${encodeURIComponent(trip.created_at)}`;
              if (trip.ended_at) {
                dateFilter += `&created_at=lte.${encodeURIComponent(trip.ended_at)}`;
              }
              const datePostsRes = await fetch(
                `${cleanUrl}/rest/v1/posts?user_id=eq.${encodeURIComponent(trip.user_id)}&${dateFilter}&order=created_at.asc&select=*`,
                { headers, cache: 'no-store' }
              );
              if (datePostsRes.ok) {
                posts = await datePostsRes.json();
              }
            } catch (err) {
              console.warn('Error fetching posts by date:', err);
            }
          }

          // Exclude posts with (0,0) coordinates that distort map zoom/bounds
          const validPosts = (Array.isArray(posts) ? posts : []).filter(
            (p) => !(Number(p.latitude) === 0 && Number(p.longitude) === 0)
          );

          const { storageBucket, miniStorageBucket } = getSupabaseConfig();
          const signedPosts: Post[] = await Promise.all(
            validPosts.map(async (p) => {
              const rawPath =
                p.media_url || (p.media_type && p.media_type.includes('/') ? p.media_type : null);
              if (!rawPath) return p;

              const [signedPostMedia, signedMiniMedia] = await Promise.all([
                signStorageObjectUrl(rawPath, storageBucket),
                signStorageObjectUrl(rawPath, miniStorageBucket),
              ]);

              return {
                ...p,
                media_url: signedPostMedia || p.media_url,
                annotation_media_url: signedMiniMedia || getMiniPostMediaUrl(rawPath),
              };
            })
          );

          return {
            trip: {
              id: trip.id,
              user_id: trip.user_id,
              name: trip.name || 'Trip',
              description: trip.description || '',
              created_at: trip.created_at,
              ended_at: trip.ended_at ?? null,
              posts: signedPosts,
            },
            isFallback: false,
          };
        }
      }
    } catch (err) {
      console.error('Error querying Supabase for trip:', err);
    }

  // Fallback to sampleTrip if trip could not be found or fetched
  return { trip: sampleTrip, isFallback: true };
}

const getTripData = cache(fetchTripData);

function resolveTripMediaUrl(path?: string | null): string | undefined {
  return getMediaUrl(path) ?? undefined;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tripId } = await params;
  const decodedTripId = decodeURIComponent(tripId);
  const { trip, isFallback } = await getTripData(decodedTripId);

  const firstMediaPost = trip.posts?.find((p) => Boolean(p.media_url));
  const coverImage = resolveTripMediaUrl(firstMediaPost?.media_url);
  const title = isFallback
    ? `Caravyn - Trip ${decodedTripId.slice(0, 8)}`
    : `${trip.name || 'Travel Journey'} | Caravyn`;
  const description =
    (!isFallback && trip.description?.trim()) ||
    'Explore this travel journey on Caravyn and join the Spring Trips beta.';

  return buildPageMetadata({
    title,
    description,
    path: `/${encodeURIComponent(decodedTripId)}`,
    image: coverImage,
    noIndex: isFallback,
    keywords: ['Caravyn trip', 'travel itinerary', trip.name || 'travel route'],
  });
}

export default async function TripPage({ params }: PageProps) {
  const { tripId } = await params;
  const decodedTripId = decodeURIComponent(tripId);
  const { trip, isFallback } = await getTripData(decodedTripId);

  return (
    <TripClientView
      trip={trip}
      tripId={decodedTripId}
      isFallback={isFallback}
    />
  );
}

