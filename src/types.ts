export interface Workspace {
  id: string;
  name: string;
  role: string;
  clientsCount: number;
  members: string[];
}

export interface ConnectedAccount {
  id: string;
  platform: string;
  handle: string;
  followers: number;
  growth: number;
  status: string;
  avatar: string;
  healthScore: number;
}

export interface ScheduledPost {
  id: string;
  platform: string;
  caption: string;
  mediaUrl: string;
  scheduledTime: string;
  status: string;
}

export interface Link {
  id: string;
  label: string;
  url: string;
  clicks: number;
  isActive: boolean;
}

export interface LinkInBio {
  username: string;
  title: string;
  bio: string;
  theme: string;
  profilePic: string;
  links: Link[];
  socials: {
    instagram?: string;
    tiktok?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface BrandPackage {
  id: string;
  title: string;
  platform: string;
  description: string;
  price: number;
  deliverable: string;
}

export interface MediaKit {
  profileName: string;
  niche: string;
  tagline: string;
  demographics: { country: string; percentage: number }[];
  audienceGender: { segment: string; percentage: number }[];
  audienceAge: { range: string; percentage: number }[];
  packages: BrandPackage[];
  aggregateMetrics: {
    totalReach: number;
    engagementRate: string;
    avgMonthlyViews: string;
  };
}

export interface AuditLog {
  id: string;
  timestamp: string;
  ip: string;
  action: string;
  status: string;
  details: string;
}

export interface CaptionOption {
  id: number;
  caption: string;
  explanation: string;
}

export interface HashtagStrategy {
  keyword: string;
  niche: string[];
  trending: string[];
  broad: string[];
  strategyGuide: string;
}

export interface GrowthPlan {
  accountHealth: string;
  score: number;
  regionalNuance: string;
  quickWins: string[];
  strategicChecklist: { task: string; importance: string; impact: string }[];
  contentPillars: string[];
}
