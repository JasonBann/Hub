import { useState } from 'react';
import type { SocialLink } from '../types/hub';
import { SocialIcon } from './SocialIcon';
import { Copy, Check, X, Mail } from 'lucide-react';

interface SocialLinksStripProps {
  socials: SocialLink[];
  copyright?: string;
}

const EMAIL_ADDRESSES = [
  { label: 'Personal', email: 'bannjason@gmail.com' },
  { label: 'Wolf', email: 'lonewolfstudioslws@gmail.com' },
  { label: 'Ravnyx', email: 'ravnyxstudios@gmail.com' },
];

function sanitizeHref(url: string): string {
  const trimmed = url.trim();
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

export function SocialLinksStrip({ socials, copyright }: SocialLinksStripProps) {
  const year = new Date().getFullYear();
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopy = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <>
      <footer id="links" className="relative z-10 mx-auto w-full max-w-[1200px] px-5 pb-12 pt-6 sm:px-8 sm:pb-16 lg:px-10">
        <div className="twilight-rule mb-10 w-full" aria-hidden="true" />

        <div className="reveal-item flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <nav aria-label="Social and quick links" className="flex flex-wrap items-center gap-3">
            {socials.map((social) => {
              const safeHref = sanitizeHref(social.url);
              const isEmail = social.icon === 'mail' || social.label.toLowerCase().includes('email') || safeHref.startsWith('mailto:');
              const isExternal = safeHref.startsWith('http://') || safeHref.startsWith('https://');

              if (isEmail) {
                return (
                  <button
                    key={`${social.label}-${social.url}`}
                    onClick={() => setIsEmailModalOpen(true)}
                    className="social-pill cursor-pointer"
                    type="button"
                  >
                    <SocialIcon name={social.icon} className="h-4 w-4 shrink-0 text-[#00E5FF]" />
                    <span>{social.label}</span>
                  </button>
                );
              }

              return (
                <a
                  key={`${social.label}-${social.url}`}
                  href={safeHref}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="social-pill"
                >
                  <SocialIcon name={social.icon} className="h-4 w-4 shrink-0 text-[#00E5FF]" />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </nav>

          {copyright ? (
            <p className="text-xs tracking-wide text-[#A9A3B8]/80 tabular-nums">
              &copy; {year} {copyright}
            </p>
          ) : null}
        </div>
      </footer>

      {/* Email Copy Modal */}
      {isEmailModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md rounded-2xl bg-[#0e0f1d] border border-white/15 p-6 shadow-2xl text-[#F4F2F8]">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#131022] border border-white/10 text-[#00E5FF]">
                  <Mail className="h-4 w-4" />
                </div>
                <h3 className="font-display text-lg font-bold uppercase tracking-wider">
                  Contact Emails
                </h3>
              </div>
              <button
                onClick={() => setIsEmailModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#131022] text-[#A9A3B8] hover:text-[#F4F2F8] hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-xs text-[#A9A3B8] leading-relaxed">
              Click any email address below to copy it instantly to your clipboard:
            </p>

            <div className="mt-5 flex flex-col gap-3">
              {EMAIL_ADDRESSES.map((item) => {
                const isCopied = copiedEmail === item.email;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-xl bg-[#131022] p-3.5 border border-white/10 hover:border-[#00E5FF]/40 transition-colors"
                  >
                    <div className="min-w-0 pr-3">
                      <span className="text-[11px] font-semibold tracking-wide uppercase text-[#00E5FF]">
                        {item.label}
                      </span>
                      <p className="text-sm font-medium text-[#F4F2F8] truncate select-all mt-0.5">
                        {item.email}
                      </p>
                    </div>

                    <button
                      onClick={() => handleCopy(item.email)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        isCopied
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-white/10 text-[#F4F2F8] hover:bg-white/15 border border-white/10'
                      }`}
                      type="button"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-center">
              <button
                onClick={() => setIsEmailModalOpen(false)}
                className="w-full rounded-xl bg-white/10 py-2.5 text-xs font-semibold text-[#F4F2F8] hover:bg-white/15 transition-colors cursor-pointer"
                type="button"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
