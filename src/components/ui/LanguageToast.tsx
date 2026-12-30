import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Globe, X } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '@/config/i18n';
import { usePreferencesStore } from '@/stores/usePreferencesStore';
import { cn } from '@/utils/cn';

/**
 * First-visit compact toast bar prompting users to pick their preferred reading language
 * (English/Hinglish, Hindi, Marathi, or Telugu). Remembers choice in localStorage.
 * WhatsApp enquiry messages always remain in English.
 */
export const LanguageToast: React.FC = () => {
  const language = usePreferencesStore((s) => s.language);
  const setLanguage = usePreferencesStore((s) => s.setLanguage);
  const dismissed = usePreferencesStore((s) => s.languagePromptDismissed);
  const dismiss = usePreferencesStore((s) => s.dismissLanguagePrompt);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (dismissed) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(true), 450);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.aside
          initial={{ opacity: 0, y: 24, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 20, x: '-50%' }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          role="dialog"
          aria-label="Choose your reading language"
          className="royal-surface fixed bottom-4 left-1/2 z-50 w-[calc(100%-5.5rem)] max-w-2xl rounded-2xl px-3.5 py-2.5 shadow-royal sm:bottom-5 sm:w-auto sm:rounded-full sm:px-4 sm:py-2"
        >
          <div className="flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap sm:gap-2.5">
            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-gold-light">
              <Globe className="h-3.5 w-3.5 text-gold" />
              <span>Language:</span>
            </span>

            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:flex-nowrap">
              {LANGUAGE_OPTIONS.map((opt) => {
                const active = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    title="WhatsApp enquiries stay in English"
                    className={cn(
                      'whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all sm:px-3',
                      active
                        ? 'border-gold bg-gold font-semibold text-charcoal'
                        : 'border-gold/25 bg-charcoal-deep/80 text-ivory hover:border-gold hover:bg-maroon/35'
                    )}
                  >
                    {opt.label.split(' ')[0]}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss language chooser"
              className="ml-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/25 text-ivory-muted transition hover:border-gold hover:text-gold"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
