import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tokenNames } from '@saurabhdhakne-extentia/tokens';
import { describe, expect, it } from 'vitest';

const src = join(import.meta.dirname, '../src');
const cssFiles = (readdirSync(src, { recursive: true }) as string[]).filter((f) => f.endsWith('.css'));

/** Variables this site defines itself (not design tokens). Keep this list short. */
const LOCAL_VARIABLES = new Set(['font-inter']);
const known = new Set<string>([...tokenNames, ...LOCAL_VARIABLES]);

describe('site styles', () => {
  it.each(cssFiles)('%s only uses design-system token variables', (file) => {
    const css = readFileSync(join(src, file), 'utf8');
    const unknown = [...css.matchAll(/var\(\s*--([a-z0-9-]+)/gi)].map((m) => m[1]!).filter((n) => !known.has(n));
    expect(unknown, `${file} uses variables that are not tokens`).toEqual([]);
  });
});
