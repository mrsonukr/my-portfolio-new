import { useSyncExternalStore } from 'react';

// Resolves a CSS custom property (e.g. "--primary") to its computed value.
export const themeColor = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const listeners = new Set();
const notify = () => listeners.forEach((l) => l());

export const setAccent = (value, persist = true) => {
  document.documentElement.style.setProperty('--primary', value);
  if (persist) localStorage.setItem('accent-color', value);
  else localStorage.removeItem('accent-color');
  notify();
};

const subscribe = (cb) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

const getAccent = () => (themeColor('--primary') || '#00ff88').toLowerCase();

export const useAccentColor = () =>
  useSyncExternalStore(subscribe, getAccent, getAccent);
