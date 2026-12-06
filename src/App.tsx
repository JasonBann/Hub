import { useEffect, useRef, useState } from 'react';
import { ProjectCard } from './components/ProjectCard';
import { SocialLinksStrip } from './components/SocialLinksStrip';
import { SplashScreen } from './components/SplashScreen';
import { ComingSoonView } from './components/ComingSoonView';
import { DEFAULT_HUB_CONFIG } from './data/defaultConfig';
import type { HubConfig, ProjectItem } from './types/hub';

function isValidHubConfig(data: unknown): data is HubConfig {
  if (!data || typeof data !== 'object') return false;
  const candidate = data as Partial<HubConfig>;
  return (
    Boolean(candidate.profile && typeof candidate.profile.name === 'string') &&
    Array.isArray(candidate.projects) &&
    Array.isArray(candidate.socials)
  );
}

export default function App() {
  const [config, setConfig] = useState<HubConfig>(DEFAULT_HUB_CONFIG);
  const [activeComingSoonProject, setActiveComingSoonProject] = useState<ProjectItem | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  // Load ./hub-config.json at runtime so edits in public/hub-config.json or GitHub Pages take effect cleanly
  useEffect(() => {
    let active = true;

    async function loadConfig() {
      try {
        const base = import.meta.env.BASE_URL.replace(/\/$/, '');
        const response = await fetch(`${base}/hub-config.json`, { cache: 'no-store' });
        if (!response.ok) return;
        const parsed: unknown = await response.json();
        if (active && isValidHubConfig(parsed)) {
          setConfig(parsed);
        }
      } catch {
        // Fallback to bundled DEFAULT_HUB_CONFIG seamlessly
      }
    }

    loadConfig();
    return () => {
      active = false;
    };
  }, []);

  // Sync document title when profile.name updates from JSON
  useEffect(() => {
    if (config.profile.name) {
      document.title = `${config.profile.name} — Project Hub`;
    }
  }, [config.profile.name]);

  // Smooth weighted scroll-reveal animations using IntersectionObserver
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item'));
    if (elements.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px',
      },
    );

    elements.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [config.projects, config.socials]);

  // Subtle parallax depth on hero title & ambient twilight glow
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const scrollY = window.scrollY;

      if (backdropRef.current) {
        const bgOffset = Math.min(scrollY * -0.05, 0);
        backdropRef.current.style.transform = `translate3d(0, ${bgOffset}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateParallax();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const { profile, projects, socials } = config;

  return (
    <div className="relative min-h-screen bg-[#0e0f1d] text-[#F4F2F8]">
      {/* Loading Splash Screen */}
      <SplashScreen appName={profile.name} />

      {/* Coming Soon Modal View */}
      {activeComingSoonProject && (
        <ComingSoonView
          project={activeComingSoonProject}
          onBack={() => setActiveComingSoonProject(null)}
        />
      )}

      {/* Fixed ambient sunset mesh & subtle film grain */}
      <div ref={backdropRef} className="ambient-twilight" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      {/* Primary Bento Grid */}
      <main id="projects" className="relative z-10 mx-auto w-full max-w-[1200px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:px-10 lg:pt-20 lg:pb-24">
        {projects.length > 0 ? (
          <div className="flex flex-col gap-6 sm:gap-7">
            {projects[0] && (
              <ProjectCard project={projects[0]} index={0} onComingSoon={setActiveComingSoonProject} />
            )}

            {projects.slice(1, 4).length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {projects.slice(1, 4).map((project, index) => (
                  <ProjectCard key={project.id || `${project.title}-${index + 1}`} project={project} index={index + 1} onComingSoon={setActiveComingSoonProject} />
                ))}
              </div>
            )}

            {projects.slice(4).length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
                {projects.slice(4).map((project, index) => (
                  <ProjectCard key={project.id || `${project.title}-${index + 4}`} project={project} index={index + 4} onComingSoon={setActiveComingSoonProject} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#131022]/70 px-6 py-12 text-center backdrop-blur-md">
            <p className="text-sm text-[#A9A3B8]">
              No projects configured yet. Add entries to <code className="text-[#F4F2F8]">public/hub-config.json</code>.
            </p>
          </div>
        )}
      </main>

      {/* 3. Social & Quick Links Strip / Compact Footer */}
      <SocialLinksStrip socials={socials} copyright={profile.copyright} />
    </div>
  );
}
