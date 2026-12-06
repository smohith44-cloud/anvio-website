import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'anvio_motion_paused';
const EVENT_NAME = 'anvio-motion-change';

function readInitialPaused() {
  if (typeof window === 'undefined') return false;
  if (document.documentElement.dataset.motion === 'paused') return true;
  if (document.documentElement.dataset.motion === 'running') return false;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved !== null) return saved === '1';
  } catch {
    // Ignore storage errors
  }
  return Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function setMotionPaused(nextPaused) {
  if (typeof window === 'undefined') return;
  document.documentElement.dataset.motion = nextPaused ? 'paused' : 'running';
  try {
    window.localStorage.setItem(STORAGE_KEY, nextPaused ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: nextPaused }));
}

export function useMotionControl() {
  const [paused, setPaused] = useState(readInitialPaused);

  useEffect(() => {
    const onCustom = (e) => setPaused(Boolean(e.detail));
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        const next = e.newValue === '1';
        document.documentElement.dataset.motion = next ? 'paused' : 'running';
        setPaused(next);
      }
    };

    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onMedia = (e) => {
      try {
        if (window.localStorage.getItem(STORAGE_KEY) === null) {
          document.documentElement.dataset.motion = e.matches ? 'paused' : 'running';
          setPaused(e.matches);
        }
      } catch {
        setPaused(e.matches);
      }
    };

    window.addEventListener(EVENT_NAME, onCustom);
    window.addEventListener('storage', onStorage);
    mq?.addEventListener('change', onMedia);

    return () => {
      window.removeEventListener(EVENT_NAME, onCustom);
      window.removeEventListener('storage', onStorage);
      mq?.removeEventListener('change', onMedia);
    };
  }, []);

  const toggleMotion = useCallback(() => {
    setMotionPaused(!readInitialPaused());
  }, []);

  return { paused, toggleMotion };
}
