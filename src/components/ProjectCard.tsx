import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import type { ProjectItem } from '../types/hub';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onComingSoon?: (project: ProjectItem) => void;
}

function sanitizeHref(url: string): string {
  const trimmed = url.trim();
  const lower = trimmed.toLowerCase();
  if (lower === 'coming-soon' || lower === '#coming-soon' || lower === 'comingsoon' || lower === '#comingsoon') {
    return '#coming-soon';
  }
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('#')
  ) {
    return trimmed;
  }
  return '#';
}

function resolveThumbnailUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = url.replace(/^\.?\//, '');
  return `${base}/${cleanPath}`;
}

export function ProjectCard({ project, index, onComingSoon }: ProjectCardProps) {
  const [hasImageError, setHasImageError] = useState(false);

  useEffect(() => {
    setHasImageError(false);
  }, [project.thumbnail]);

  const rawUrl = (project.url || '').trim().toLowerCase();
  const isComingSoon =
    rawUrl === 'coming-soon' ||
    rawUrl === '#coming-soon' ||
    rawUrl === 'comingsoon' ||
    rawUrl === '#comingsoon' ||
    Boolean(project.comingSoon);

  const safeHref = sanitizeHref(project.url);
  const isExternal = !isComingSoon && (safeHref.startsWith('http://') || safeHref.startsWith('https://'));
  const staggerDelay = `${(index % 4) * 70}ms`;
  const spanClass = project.span || 'col-span-1';

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isComingSoon) {
      e.preventDefault();
      onComingSoon?.(project);
    }
  };

  if (project.id === 'Personal') {
    return (
      <a
        href={isComingSoon ? '#' : safeHref}
        target={!isComingSoon && isExternal ? '_blank' : undefined}
        rel={!isComingSoon && isExternal ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
        className={`project-card reveal-item group relative overflow-hidden rounded-2xl block ${spanClass}`}
        style={{ '--reveal-delay': staggerDelay } as CSSProperties}
      >
        <div className="relative aspect-[21/9] sm:aspect-[24/9] w-full overflow-hidden bg-[#0e0f1d]">
          {!hasImageError && project.thumbnail ? (
            <img
              src={resolveThumbnailUrl(project.thumbnail)}
              alt={project.title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setHasImageError(true)}
              className="project-thumb-media h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div
              className="project-thumb-media flex h-full w-full items-center justify-center p-6 text-center"
              style={{
                background:
                  'radial-gradient(circle at 75% 25%, rgba(255, 42, 133, 0.28), transparent 55%), radial-gradient(circle at 20% 80%, rgba(0, 229, 255, 0.2), transparent 55%), #131022',
              }}
            >
              <span className="font-display text-2xl font-bold uppercase tracking-tight text-[#F4F2F8]/85">
                {project.title}
              </span>
            </div>
          )}
          <span aria-hidden="true" className="project-thumb-sheen" />
        </div>

        {/* Text on top of the full-space thumbnail with gradient overlay */}
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0e0f1d] via-[#0e0f1d]/75 to-transparent p-6 sm:p-8">
          {project.badge && (
            <div className="mb-2 opacity-0 -translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#131022]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#00E5FF] backdrop-blur-md border border-white/15 shadow-sm">
                {project.badge}
              </span>
            </div>
          )}

          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F2F8] sm:text-4xl">
            {project.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#A9A3B8] max-w-2xl line-clamp-2">
            {project.description}
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-medium text-[#A9A3B8] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            <span className="truncate max-w-[200px] text-[#A9A3B8]/70">
              {safeHref.replace(/^https?:\/\//, '')}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#00E5FF] transition-transform duration-300 group-hover:translate-x-1">
              {isComingSoon ? 'Coming Soon' : 'Explore Portfolio'} <span aria-hidden="true">&rarr;</span>
            </span>
          </div>
        </div>
      </a>
    );
  }

  const isTopFullWidth = spanClass.includes('lg:col-span-3');
  const thumbAspectClass = isTopFullWidth
    ? 'aspect-[22/9] sm:aspect-[24/9]'
    : 'aspect-[16/10] sm:aspect-[16/9]';

  return (
    <a
      href={isComingSoon ? '#' : safeHref}
      target={!isComingSoon && isExternal ? '_blank' : undefined}
      rel={!isComingSoon && isExternal ? 'noopener noreferrer' : undefined}
      onClick={handleClick}
      className={`project-card reveal-item group relative overflow-hidden rounded-2xl block ${spanClass}`}
      style={{ '--reveal-delay': staggerDelay } as CSSProperties}
    >
      <div className={`relative ${thumbAspectClass} w-full overflow-hidden bg-[#0e0f1d]`}>
        {!hasImageError && project.thumbnail ? (
          <img
            src={resolveThumbnailUrl(project.thumbnail)}
            alt={project.title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setHasImageError(true)}
            className="project-thumb-media h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div
            className="project-thumb-media flex h-full w-full items-center justify-center p-6 text-center"
            style={{
              background:
                'radial-gradient(circle at 75% 25%, rgba(255, 42, 133, 0.28), transparent 55%), radial-gradient(circle at 20% 80%, rgba(0, 229, 255, 0.2), transparent 55%), #131022',
            }}
          >
            <span className="font-display text-2xl font-bold uppercase tracking-tight text-[#F4F2F8]/85">
              {project.title}
            </span>
          </div>
        )}
        <span aria-hidden="true" className="project-thumb-sheen" />
      </div>

      {/* Hover Reveal Overlay for Title, Description & Details */}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0e0f1d] via-[#0e0f1d]/90 to-transparent p-6 opacity-0 translate-y-3 transition-all duration-400 cubic-bezier(0.22, 1, 0.36, 1) group-hover:opacity-100 group-hover:translate-y-0">
        {project.badge && (
          <div className="mb-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#131022]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#00E5FF] backdrop-blur-md border border-white/15 shadow-sm">
              {project.badge}
            </span>
          </div>
        )}

        <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F2F8] sm:text-[1.5rem]">
          {project.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#A9A3B8] line-clamp-2">
          {project.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-medium text-[#A9A3B8]">
          <span className="truncate max-w-[200px] text-[#A9A3B8]/70">
            {isComingSoon ? 'coming-soon' : safeHref.replace(/^https?:\/\//, '')}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#00E5FF] transition-transform duration-300 group-hover:translate-x-1">
            {isComingSoon ? 'Coming Soon' : 'Explore'} <span aria-hidden="true">&rarr;</span>
          </span>
        </div>
      </div>
    </a>
  );
}
