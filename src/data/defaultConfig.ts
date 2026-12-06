import type { HubConfig } from '../types/hub';

export const DEFAULT_HUB_CONFIG: HubConfig = {
  profile: {
    name: 'Jason Bann',
    tagline: 'Independent designer and developer crafting web tools, visual archives, and digital experiments.',
    sectionTitle: 'Selected Projects',
    copyright: 'Jason Bann',
  },
  projects: [
    {
      id: 'Personal',
      title: 'Jason Bann',
      description: 'Independent designer and hobbyist crafting tools, visual archives, and digital experiments.',
      url: 'https://jasonbann.github.io/CreativePortfolio/',
      thumbnail: './thumbnails/project-01.svg',
      span: 'col-span-1 sm:col-span-2 lg:col-span-3',
      badge: 'Featured WebApp',
    },
    {
      id: 'meridian-type',
      title: 'Meridian Type Foundry',
      description: 'Experimental condensed display typefaces crafted for editorial web layouts.',
      url: 'https://example.com/meridian-type',
      thumbnail: './thumbnails/project-02.svg',
      span: 'col-span-1',
      badge: 'Typography',
    },
    {
      id: 'solstice-audio',
      title: 'Solstice Audio Lab',
      description: 'Browser-based ambient synthesizer patches and field recording loops.',
      url: 'https://example.com/solstice-audio',
      thumbnail: './thumbnails/project-03.svg',
      span: 'col-span-1',
      badge: 'Audio / WebAudio',
    },
    {
      id: 'palette-scrim',
      title: 'Palette & Scrim Studio',
      description: 'Contrast-checked twilight gradient generator for dark interface design.',
      url: 'https://example.com/palette-scrim',
      thumbnail: './thumbnails/project-04.svg',
      span: 'col-span-1',
      badge: 'Design Tool',
    },
    {
      id: 'northbound-notes',
      title: 'Northbound Field Notes',
      description: 'Minimalist travel essays, city maps, and architectural sketches.',
      url: 'https://example.com/northbound-notes',
      thumbnail: './thumbnails/project-05.svg',
      span: 'col-span-1 sm:col-span-1 lg:col-span-[1.5]',
      badge: 'Editorial',
    },
    {
      id: 'framegrid-showcase',
      title: 'Framegrid Showcase',
      description: 'Lightweight responsive gallery template built for independent photographers.',
      url: 'https://example.com/framegrid',
      thumbnail: './thumbnails/project-06.svg',
      span: 'col-span-1 sm:col-span-1 lg:col-span-[1.5]',
      badge: 'Template',
    },
  ],
  socials: [
    {
      label: 'Linktree',
      url: 'https://linktr.ee/',
      icon: 'linktree',
    },
    {
      label: 'GitHub',
      url: 'https://github.com/',
      icon: 'github',
    },
    {
      label: 'Instagram',
      url: 'https://instagram.com/',
      icon: 'instagram',
    },
    {
      label: 'X',
      url: 'https://x.com/',
      icon: 'twitter',
    },
    {
      label: 'YouTube',
      url: 'https://youtube.com/',
      icon: 'youtube',
    },
    {
      label: 'Email',
      url: 'mailto:hello@example.com',
      icon: 'mail',
    },
  ],
};
