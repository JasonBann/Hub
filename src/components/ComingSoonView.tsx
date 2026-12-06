import { ArrowLeft, Clock, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../types/hub';

interface ComingSoonViewProps {
  project: ProjectItem;
  onBack: () => void;
}

export function ComingSoonView({ project, onBack }: ComingSoonViewProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0e0f1d] px-6 text-[#F4F2F8] animate-fadeIn">
      <div className="absolute inset-0 ambient-twilight pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 film-grain pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-lg w-full rounded-3xl bg-[#131022]/80 border border-white/15 p-8 sm:p-12 shadow-2xl backdrop-blur-xl">
        <button
          onClick={onBack}
          className="absolute top-6 left-6 inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-[#F4F2F8] hover:bg-white/15 transition-colors cursor-pointer"
          type="button"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#0e0f1d] border border-white/10 shadow-xl mt-4">
          <Clock className="h-9 w-9 text-[#00E5FF] animate-pulse" />
        </div>

        {project.badge && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0e0f1d] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#00E5FF] border border-white/15 shadow-sm mb-3">
            {project.badge}
          </span>
        )}

        <h1 className="font-display text-3xl font-bold uppercase tracking-wider text-[#F4F2F8] sm:text-4xl">
          {project.title}
        </h1>

        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A9A3B8]">
          {project.description || 'This project is currently under active development and will be launching soon.'}
        </p>

        <div className="mt-8 pt-6 border-t border-white/10 w-full flex items-center justify-center gap-2 text-xs text-[#A9A3B8]/75">
          <Sparkles className="h-3.5 w-3.5 text-[#FF2A85]" />
          <span>Check back shortly for updates</span>
        </div>
      </div>
    </div>
  );
}
