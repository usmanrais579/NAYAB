import React from 'react';

interface AdBannerProps {
  adKey: string;
  width: number;
  height: number;
  title?: string;
}

/**
 * Renders an isolated iframe ad unit so multiple `atOptions` banner scripts
 * do not overwrite each other or disrupt React DOM updates via document.write.
 */
export function AdBanner({ adKey, width, height, title = 'Advertisement' }: AdBannerProps) {
  const safeKey = /^[a-z0-9]+$/i.test(adKey) ? adKey : '';
  const safeWidth = Number.isFinite(width) && width > 0 ? Math.round(width) : 160;
  const safeHeight = Number.isFinite(height) && height > 0 ? Math.round(height) : 300;

  if (!safeKey) return null;

  const srcDoc = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body { margin: 0; padding: 0; overflow: hidden; background: transparent; display: flex; justify-content: center; align-items: center; }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${safeKey}',
        'format' : 'iframe',
        'height' : ${safeHeight},
        'width' : ${safeWidth},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bicea.org/22/${safeKey}"></script>
  </body>
</html>`;

  return (
    <iframe
      title={title}
      srcDoc={srcDoc}
      width={safeWidth}
      height={safeHeight}
      scrolling="no"
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-top-navigation-by-user-activation"
      className="border-0 overflow-hidden block shrink-0 bg-transparent"
    />
  );
}
