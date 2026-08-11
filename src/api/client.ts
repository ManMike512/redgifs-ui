// RedGifs API Client with temp auth flow — matched to live API (2025)
import type {
  AuthResponse,
  GifResponse,
  ImageResponse,
  TagsResponse,
  TrendingTagData,
  TagSuggestion,
  CreatorResponse,
  CreatorsResponse,
  NicheResponse,
  GetGifResponse,
  TrendingImagesResponse,
  UserInfo,
} from '../types/api';

const API_BASE = 'https://api.redgifs.com';
let authToken: string | null = null;
let tokenExpiry: number | null = null;

async function getTempToken(): Promise<string> {
  const response = await fetch(`${API_BASE}/v2/auth/temporary`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok) throw new Error(`Failed to get temp token: ${response.status}`);
  const data: AuthResponse = await response.json();
  return data.token;
}

function setAuthToken(token: string): void {
  authToken = token;
  tokenExpiry = Date.now() + 3600000; // ~1 hour
}

function isValidToken(): boolean {
  if (!authToken || !tokenExpiry) return false;
  return Date.now() < tokenExpiry;
}

async function ensureAuth(): Promise<void> {
  if (!isValidToken()) {
    const token = await getTempToken();
    setAuthToken(token);
  }
}

function getHeaders(): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${authToken}`,
    'User-Agent': 'RedGifsBrowser/1.0',
  };
}

async function fetchJson<T>(url: string, options: RequestInit = {}): Promise<T> {
  await ensureAuth();
  const response = await fetch(url, {
    ...options,
    headers: { ...getHeaders(), ...options.headers },
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`API request failed: ${response.status} ${body}`);
  }
  return response.json();
}

// === AUTH ===
export async function login(): Promise<void> {
  const token = await getTempToken();
  setAuthToken(token);
}

// === GIF ENDPOINTS ===
export async function getGif(id: string): Promise<GetGifResponse> {
  // PATCH endpoint per live API testing
  await ensureAuth();
  const res = await fetch(`${API_BASE}/v2/gifs/${id}`, {
    method: 'PATCH',
    headers: { ...getHeaders(), 'Content-Type': 'application/json' },
    body: '{}',
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GET gif failed: ${res.status}: ${body}`);
  }
  return res.json() as Promise<GetGifResponse>;
}

export async function searchGifs(
  query: string,
  order: string = 'trending',
  count: number = 40,
  page: number = 1
): Promise<GifResponse> {
  return fetchJson<GifResponse>(
    `${API_BASE}/v2/gifs/search?type=g&order=${encodeURIComponent(order)}&count=${count}&page=${page}&tags=${encodeURIComponent(query)}`
  );
}

// Use search with order=trending since /v2/explore/trending-gifs returns 404
export async function getTrendingGifs(): Promise<GifResponse> {
  return fetchJson<GifResponse>(
    `${API_BASE}/v2/gifs/search?type=g&order=trending&count=40&page=1&tags=`
  );
}

export async function getTopThisWeek(count: number = 30, page: number = 1): Promise<GifResponse> {
  return fetchJson<GifResponse>(
    `${API_BASE}/v2/gifs/search?order=top7&count=${count}&page=${page}&type=g`
  );
}

// === IMAGE ENDPOINTS ===
export async function searchImages(
  query: string,
  order: string = 'trending',
  count: number = 40,
  page: number = 1
): Promise<ImageResponse> {
  return fetchJson<ImageResponse>(
    `${API_BASE}/v2/gifs/search?type=i&order=${encodeURIComponent(order)}&count=${count}&page=${page}&tags=${encodeURIComponent(query)}`
  );
}

// Use search with order=trending since /v2/explore/trending-images returns 404
export async function getTrendingImages(): Promise<TrendingImagesResponse> {
  return fetchJson<TrendingImagesResponse>(
    `${API_BASE}/v2/gifs/search?type=i&order=trending&count=40&page=1&tags=`
  );
}

// === TAG ENDPOINTS ===
export async function getAllTags(): Promise<TagsResponse> {
  return fetchJson<TagsResponse>(`${API_BASE}/v1/tags`);
}

// /v2/search/trending returns 404; use suggest with empty or first letter
export async function getTrendingTags(): Promise<{ tags: TrendingTagData[] }> {
  try {
    const suggestions = await getTagSuggestions('');
    return { tags: suggestions.map(s => ({ name: s.text, count: s.gifs })) };
  } catch {
    // fallback: use suggestions for a common letter
    const suggestions = await getTagSuggestions('a');
    return { tags: suggestions.slice(0, 40).map(s => ({ name: s.text, count: s.gifs })) };
  }
}

export async function getTagSuggestions(query: string): Promise<TagSuggestion[]> {
  return fetchJson<TagSuggestion[]>(`${API_BASE}/v2/search/suggest?query=${encodeURIComponent(query)}`);
}

// === NICHE ENDPOINTS ===
export async function searchNiches(
  query: string,
  order: string = 'subscribers',
  count: number = 40,
  page: number = 1
): Promise<NicheResponse> {
  return fetchJson<NicheResponse>(
    `${API_BASE}/v2/niches/search?query=${encodeURIComponent(query)}&order=${order}&count=${count}&page=${page}`
  );
}

export async function getNicheGifs(
  nicheId: string,
  order: string = 'trending',
  count: number = 40,
  page: number = 1
): Promise<GifResponse> {
  return fetchJson<GifResponse>(
    `${API_BASE}/v2/niches/${encodeURIComponent(nicheId)}/gifs?order=${order}&count=${count}&page=${page}`
  );
}

// === USER/CREATOR ENDPOINTS ===
export async function getUser(username: string): Promise<UserInfo> {
  return fetchJson<UserInfo>(`${API_BASE}/v1/users/${username}`);
}

export async function searchCreator(
  username: string,
  page: number = 1,
  count: number = 80,
  order: string = 'latest'
): Promise<CreatorResponse> {
  return fetchJson<CreatorResponse>(
    `${API_BASE}/v2/users/${username}/search?page=${page}&count=${count}&order=${order}&type=g`
  );
}

export async function searchCreators(
  page: number = 1,
  order: string = 'subscribers',
  verified?: boolean
): Promise<CreatorsResponse> {
  let url = `${API_BASE}/v1/creators/search?page=${page}&order=${order}`;
  if (verified !== undefined) {
    url += `&verified=${verified ? 'y' : 'n'}`;
  }
  return fetchJson<CreatorsResponse>(url);
}

export default {
  login, getGif, searchGifs, getTrendingGifs, getTopThisWeek,
  searchImages, getTrendingImages, getAllTags, getTrendingTags, getTagSuggestions,
  searchNiches, getNicheGifs, getUser, searchCreator, searchCreators,
};
