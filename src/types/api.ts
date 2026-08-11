// API Type definitions — matched to actual RedGifs API responses (2025)

export interface AuthResponse {
  token: string;
}

export interface UserInfo {
  user: User;
}

export interface User {
  id: string;
  username: string;
  about: string;
  subscriber: boolean;
  subscribers: number;
  gifs: number;
  images: number;
  likes: number;
  views: number;
  verified: boolean;
  avatar: string;
  cover: string;
  premium: boolean;
}

export interface GifUrl {
  sd?: string;
  hd?: string;
  thumbnail?: string;
  poster?: string;
  gif?: string;
  silent?: string;
  hls?: string;
  html?: string;
}

export interface GifContent {
  id: string;
  title: string;
  description: string;
  duration: number;
  type: "gif" | "image";
  nsfw: boolean;
  urls: GifUrl;
  embedUrl: string;
  likes: number;
  comments: number;
  views: number;
  tags: string[];
  domains: string[];
  createdAt: string;
  userName: string;
  verified: boolean;
  preview?: string;
  hasAudio: boolean;
  // Additional fields from live API
  avgColor?: string;
  canBoost?: boolean;
  createDate?: string;
  contentType?: string;
  cta?: string;
  folders?: string[];
  gallery?: string;
  hideHome?: boolean;
  hideTrending?: boolean;
  niches?: string[];
  published?: boolean;
  sexuality?: string;
  width?: number;
  height?: number;
  promoted?: boolean;
  feedback?: any;
}

export interface SimpleUser {
  id: string;
  username: string;
  avatar: string;
  verified: boolean;
}

export interface GifResponse extends Omit<Info, "total"> {
  gifs: GifContent[];
}

export interface ImageResponse {
  info: Info;
  gifs: ImageContent[];
}

export interface ImageContent extends Omit<GifContent, "urls" | "type"> {
  type: "image";
  urls: {
    thumbnail?: string;
    poster?: string;
    hd?: string;
    sd?: string;
    html?: string;
    silent?: string;
    hls?: string;
  };
}

export interface Info {
  page: number;
  pages: number;
  total: number;
}

export interface TagsResponse {
  tags: TagData[];
}

export interface TagData {
  name: string;
  count: number;
}

export interface TrendingTagData {
  name: string;
  count: number;
}

export interface TagSuggestion {
  type: string;
  text: string;
  gifs: number;
}

export interface CreatorResponse {
  creator: User;
  gifs: GifContent[];
  info: Info;
}

export interface CreatorItem {
  id?: string;
  username: string;
  description: string;
  followers: number;
  following: number;
  avatarUrl?: string;
  verified: boolean;
  creationtime?: number;
  subscriber?: boolean;
  gifCount?: number;
  imageCount?: number;
  viewCount?: number;
  premium?: boolean;
}

export interface CreatorsResponse {
  page: number;
  pages: number;
  total: number;
  items: CreatorItem[];
}

export interface NicheInfo {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  cover?: string;
  owner?: string;
  rules?: string;
  subscribers: number;
  gifs: number;
}

export interface NicheBriefInfo {
  id: string;
  name: string;
  thumbnail: string;
  subscribers: number;
  gifs: number;
  tags: string[];
  preferences: string[];
}

export interface NicheResponse {
  niches: NicheBriefInfo[];
  info: Info;
}

export interface GetGifResponse {
  gif: GifContent;
}

export interface TrendingImagesResponse {
  gifs: ImageContent[];
}
