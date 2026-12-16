'use client';

import * as React from 'react';
import createCache from '@emotion/cache';
import { useServerInsertedHTML } from 'next/navigation';
import { CacheProvider as DefaultCacheProvider } from '@emotion/react';

// Adapted from https://github.com/garronej/tss-react/blob/main/src/next/appDir.tsx
export function NextAppDirEmotionCacheProvider(props: { children: React.ReactNode }) {
  const { children } = props;

  const [{ cache, flush }] = React.useState(() => {
    const cache = createCache({ key: 'mui-style' });
    cache.compat = true;
    const prevInsert = cache.insert;
    // Global styles (CssBaseline, GlobalStyles) are inserted with an empty selector.
    // They must be flushed into their own `<key>-global <name>` tags: emotion's client
    // <Global> adopts and later replaces only such tags. Mixed into the shared tag, the
    // server's light-theme body rule would stay in the DOM and override a dark theme.
    let inserted: { name: string; isGlobal: boolean }[] = [];
    cache.insert = (...args) => {
      const [selector, serialized] = args;
      if (cache.inserted[serialized.name] === undefined) {
        inserted.push({ name: serialized.name, isGlobal: !selector });
      }
      return prevInsert(...args);
    };
    const flush = () => {
      const prevInserted = inserted;
      inserted = [];
      return prevInserted;
    };
    return { cache, flush };
  });

  useServerInsertedHTML(() => {
    const entries = flush();
    if (entries.length === 0) {
      return null;
    }
    let styles = '';
    const names: string[] = [];
    const globals: { name: string; style: string }[] = [];
    for (const { name, isGlobal } of entries) {
      const style = cache.inserted[name];
      if (typeof style !== 'string') continue;
      if (isGlobal) {
        globals.push({ name, style });
      } else {
        styles += style;
        names.push(name);
      }
    }
    return (
      <>
        {globals.map(({ name, style }) => (
          <style
            key={name}
            data-emotion={`${cache.key}-global ${name}`}
            dangerouslySetInnerHTML={{ __html: style }}
          />
        ))}
        {styles && (
          <style
            key={cache.key}
            data-emotion={`${cache.key} ${names.join(' ')}`}
            dangerouslySetInnerHTML={{ __html: styles }}
          />
        )}
      </>
    );
  });

  return <DefaultCacheProvider value={cache}>{children}</DefaultCacheProvider>;
}
