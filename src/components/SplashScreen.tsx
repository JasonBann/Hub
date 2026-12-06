import { useEffect, useState } from 'react';
import { Monitor } from 'lucide-react';

interface SplashScreenProps {
  appName: string;
  onComplete?: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Total display time: ~2.4 seconds so "best viewed on desktop" can be read comfortably
    const timer = setTimeout(() => {
      setIsFadingOut(true);
      const removeTimer = setTimeout(() => {
        setIsVisible(false);
        onComplete?.();
      }, 500);
      return () => clearTimeout(removeTimer);
    }, 4000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0e0f1d] px-6 text-[#F4F2F8] transition-opacity duration-500 cursor-pointer ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      onClick={() => {
        setIsFadingOut(true);
        setTimeout(() => {
          setIsVisible(false);
          onComplete?.();
        }, 500);
      }}
      aria-live="polite"
      role="region"
      aria-label="Loading splash screen"
    >
      <div className="absolute inset-0 ambient-twilight pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 film-grain pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-md">
        {/* JB.svg Logo - Border removed, size increased */}
        <div className="mb-8 flex h-36 w-36 sm:h-40 sm:w-40 items-center justify-center rounded-3xl bg-[#131022] shadow-2xl backdrop-blur-xl p-5 transition-transform duration-700 hover:scale-105">
          <img
            src={`${import.meta.env.BASE_URL.replace(/\/$/, '')}/thumbnails/JB.svg`}
            alt="JB Logo"
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex items-center gap-2.5 rounded-full bg-[#131022]/90 px-5 py-2.5 border border-white/10 backdrop-blur-md shadow-lg">
          <Monitor className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
          <span className="text-xs font-semibold tracking-wide text-[#A9A3B8]">
            Best viewed on desktop
          </span>
        </div>
      </div>
    </div>
  );
}
