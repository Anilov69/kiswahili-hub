import React, { createContext, useContext, useEffect, useState } from 'react';

interface TranslationContextValue {
  showEnglish: boolean;
  toggleEnglish: () => void;
  setShowEnglish: (value: boolean) => void;
}

const STORAGE_KEY = 'kh_show_english_v1';

const TranslationContext = createContext<TranslationContextValue | undefined>(undefined);

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showEnglish, setShowEnglishState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(showEnglish));
    } catch {
      // Ignore storage quota errors
    }
  }, [showEnglish]);

  const toggleEnglish = () => setShowEnglishState((prev) => !prev);
  const setShowEnglish = (value: boolean) => setShowEnglishState(value);

  return (
    <TranslationContext.Provider value={{ showEnglish, toggleEnglish, setShowEnglish }}>
      {children}
    </TranslationContext.Provider>
  );
};

export function useTranslationToggle(): TranslationContextValue {
  const ctx = useContext(TranslationContext);
  if (!ctx) {
    throw new Error('useTranslationToggle must be used within TranslationProvider');
  }
  return ctx;
}

/**
 * Strips [bracketed English] segments for pure-Swahili rendering or clean search indexing.
 */
export function stripBrackets(text: string): string {
  return text
    .replace(/\s*\[[^\]]+\]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

interface BilingualTextProps {
  text: string;
  className?: string;
  mutedBracket?: boolean;
}

/**
 * Renders Kiswahili text with inline [English] translations.
 * When global [EN] Tafsiri is ON, [English] segments render in clean styled brackets.
 * When OFF, [English] segments are hidden seamlessly with zero layout shift.
 */
export const BilingualText: React.FC<BilingualTextProps> = ({
  text,
  className = '',
  mutedBracket = false,
}) => {
  const { showEnglish } = useTranslationToggle();

  if (!text) return null;

  if (!showEnglish) {
    return <span className={className}>{stripBrackets(text)}</span>;
  }

  // Split text preserving [bracketed] segments
  const parts = text.split(/(\[[^\]]+\])/g);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith('[') && part.endsWith(']') && part.length > 2) {
          return (
            <span
              key={index}
              className={mutedBracket ? 'en-bracket-muted' : 'en-bracket'}
              aria-label={`English translation: ${part.slice(1, -1)}`}
            >
              {part}
            </span>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </span>
  );
};
