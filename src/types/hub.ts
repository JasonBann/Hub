export type SocialIconName =
  | 'linktree'
  | 'github'
  | 'instagram'
  | 'twitter'
  | 'youtube'
  | 'linkedin'
  | 'dribbble'
  | 'behance'
  | 'globe'
  | 'mail';

export interface HubProfile {
  name: string;
  tagline: string;
  sectionTitle?: string;
  copyright?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail: string;
  span?: string;
  badge?: string;
  comingSoon?: boolean;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: SocialIconName | string;
}

export interface HubConfig {
  profile: HubProfile;
  projects: ProjectItem[];
  socials: SocialLink[];
}
