'use client';

import { Button } from '@saurabhdhakne-extentia/ui';
import { useSyncExternalStore } from 'react';
import { THEME_STORAGE_KEY, type Theme } from '@/theme';

const read = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

/** Switches light/dark and remembers the choice. */
export function ThemeToggle() {
  // null on the server: the theme is only known in the browser.
  const theme = useSyncExternalStore(subscribe, read, () => null);
  const next: Theme = theme === 'dark' ? 'light' : 'dark';

  return (
    <Button
      variant="secondary"
      size="sm"
      aria-label={`Switch to ${next} theme`}
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
          // Storage can be blocked; the switch still applies for this visit.
        }
      }}
    >
      {theme === null ? 'Theme' : theme === 'dark' ? 'Light mode' : 'Dark mode'}
    </Button>
  );
}
