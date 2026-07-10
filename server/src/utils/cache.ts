import { Redis } from '@upstash/redis';

// Initialize Upstash Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

/**
 * Get cached data
 * @param key Cache key
 * @returns Cached data or null if not found
 */
export async function getCache<T>(key: string): Promise<T | null> {
  try {
    const data = await redis.get(key);
    return data as T | null;
  } catch (error) {
    console.error('Cache GET error:', error);
    return null;
  }
}

/**
 * Set cache data with TTL
 * @param key Cache key
 * @param value Data to cache
 * @param ttl Time to live in seconds (default: 5 minutes)
 */
export async function setCache(key: string, value: any, ttl: number = 300): Promise<void> {
  try {
    await redis.setex(key, ttl, JSON.stringify(value));
  } catch (error) {
    console.error('Cache SET error:', error);
  }
}

/**
 * Delete cached data
 * @param key Cache key
 */
export async function deleteCache(key: string): Promise<void> {
  try {
    await redis.del(key);
  } catch (error) {
    console.error('Cache DELETE error:', error);
  }
}

/**
 * Delete multiple cache keys matching a pattern
 * @param pattern Pattern to match (e.g., "groups:*")
 */
export async function deleteCachePattern(pattern: string): Promise<void> {
  try {
    const keys = await redis.keys(pattern);
    if (keys.length > 0) {
      await redis.del(...keys);
    }
  } catch (error) {
    console.error('Cache DELETE PATTERN error:', error);
  }
}

/**
 * Generate cache key from request query parameters
 * @param prefix Key prefix
 * @param params Query parameters
 * @returns Cache key string
 */
export function generateCacheKey(prefix: string, params: any = {}): string {
  const sortedParams = Object.keys(params)
    .sort()
    .reduce((acc, key) => {
      if (params[key] !== undefined && params[key] !== null) {
        acc[key] = params[key];
      }
      return acc;
    }, {} as any);
  
  return `${prefix}:${JSON.stringify(sortedParams)}`;
}
