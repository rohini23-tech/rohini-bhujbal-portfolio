import { useEffect, useState } from 'react';

export function useTypewriter(
  words,
  { typeSpeed = 72, deleteSpeed = 42, pauseMs = 1700 } = {}
) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState(words[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayText(words[0]);
      return;
    }

    const currentWord = words[wordIndex % words.length];
    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && displayText === currentWord) {
      delay = pauseMs;
    } else if (isDeleting && displayText === '') {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayText === currentWord) {
          setIsDeleting(true);
        } else {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        }
      } else if (displayText === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      } else {
        setDisplayText(currentWord.slice(0, displayText.length - 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [words, wordIndex, displayText, isDeleting, typeSpeed, deleteSpeed, pauseMs]);

  return displayText;
}
