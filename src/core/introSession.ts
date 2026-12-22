// Kept free of 'use client' so app/layout.tsx can inline the key into its init script.
export const INTRO_SEEN_KEY = 'intro-seen';

export const hasSeenIntro = () => {
  try {
    return sessionStorage.getItem(INTRO_SEEN_KEY) === '1';
  } catch {
    return false;
  }
};

export const markIntroSeen = () => {
  try {
    sessionStorage.setItem(INTRO_SEEN_KEY, '1');
  } catch {
    // sessionStorage unavailable: the intro just plays again next time
  }
};
