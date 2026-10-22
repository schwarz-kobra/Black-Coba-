export interface User {
  id: number;
  username: string;
  email: string;
  is_admin: number;
  avatar_url?: string;
  created_at?: string;
}

export interface Category {
  id: number;
  slug: string;
  name: string;
  icon: string;
  description: string;
}

export interface ModItem {
  id: number;
  title: string;
  slug: string;
  category_id: number;
  category_slug?: string;
  category_name?: string;
  user_id?: number;
  submitter_username?: string;
  submitter_email?: string;
  author_name: string;
  banner_url: string;
  description: string;
  version: string;
  download_url: string;
  status: 'pending' | 'approved' | 'rejected';
  rejection_reason?: string;
  is_featured: boolean;
  downloads_count: number;
  likes_count: number;
  comments_enabled?: boolean;
  likes_enabled?: boolean;
  created_at: string;
}

export interface RobloxCode {
  id: number;
  game_title: string;
  code: string;
  reward: string;
  status: 'active' | 'expired';
  verified_at: string;
}

export interface CommentItem {
  id: number;
  mod_id: number;
  username: string;
  avatar_url?: string;
  content: string;
  created_at: string;
}

export interface BrevoEmailLog {
  id: string;
  timestamp: string;
  recipientEmail: string;
  recipientName: string;
  subject: string;
  type: 'otp' | 'mod_submitted' | 'mod_approved' | 'mod_rejected' | 'newsletter';
  htmlPreview: string;
}

export interface DiscordWebhookLog {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  modUrl: string;
  imageUrl?: string;
  fields: { name: string; value: string; inline?: boolean }[];
}
