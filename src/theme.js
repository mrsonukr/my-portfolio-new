import { useSyncExternalStore } from 'react';

// Resolves a CSS custom property (e.g. "--primary") to its computed value.
export const themeColor = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const listeners = new Set();
const notify = () => listeners.forEach((l) => l());

// Text/icon color that stays readable on top of a given accent bg.
export const onAccent = (color) => {
  const value = String(color ?? '').trim();
  let rgb = null;
  const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
  if (hex) {
    const digits =
      hex[1].length < 6
        ? [...hex[1].slice(0, 3)].map((c) => c + c).join('')
        : hex[1].slice(0, 6);
    rgb = [0, 2, 4].map((i) => parseInt(digits.slice(i, i + 2), 16));
  } else {
    const fn = value.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
    if (fn) rgb = fn.slice(1, 4).map(Number);
  }
  if (!rgb) return '#0A0A0A';
  const [r, g, b] = rgb.map((channel) => {
    const c = Math.min(Math.max(channel / 255, 0), 1);
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.3 ? '#0A0A0A' : '#FFFFFF';
};

export const setAccent = (value, persist = true) => {
  document.documentElement.style.setProperty('--primary', value);
  document.documentElement.style.setProperty('--on-primary', onAccent(value));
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
