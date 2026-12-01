import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { AppContent } from './App';

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export function render(url: string, context: any = {}) {
  return ReactDOMServer.renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppContent />
      </StaticRouter>
    </React.StrictMode>
  );
}

export function generateHTML(url: string, metaTags: Record<string, string> = {}) {
  const appHtml = render(url);
  
  const {
    title = 'UMY Infra - Premium Real Estate',
    description = 'Discover premium properties for buy, rent, and lease',
    'og:title': ogTitle = title,
    'og:description': ogDescription = description,
    'og:image': ogImage = '',
    'og:url': ogUrl = '',
    'og:type': ogType = 'website',
    'twitter:card': twitterCard = 'summary_large_image',
    'twitter:title': twitterTitle = title,
    'twitter:description': twitterDescription = description,
    'twitter:image': twitterImage = ogImage,
    canonical = ogUrl,
  } = metaTags;

  const escapedTitle = escapeHtml(title);
  const escapedDescription = escapeHtml(description);
  const escapedOgTitle = escapeHtml(ogTitle);
  const escapedOgDescription = escapeHtml(ogDescription);
  const escapedOgImage = escapeHtml(ogImage);
  const escapedOgUrl = escapeHtml(ogUrl);
  const escapedOgType = escapeHtml(ogType);
  const escapedTwitterCard = escapeHtml(twitterCard);
  const escapedTwitterTitle = escapeHtml(twitterTitle);
  const escapedTwitterDescription = escapeHtml(twitterDescription);
  const escapedTwitterImage = escapeHtml(twitterImage);
  const escapedCanonical = escapeHtml(canonical);

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="preconnect" href="https://res.cloudinary.com" />
    <link rel="preconnect" href="https://firestore.googleapis.com" />
    <link rel="dns-prefetch" href="https://apis.google.com" />
    
    <link rel="icon" type="image/png" href="/favicon-clipped.png" sizes="480x480" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="index, follow" />
    
    <title>${escapedTitle}</title>
    <meta name="description" content="${escapedDescription}" />
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="${escapedOgType}" />
    ${ogUrl ? `<meta property="og:url" content="${escapedOgUrl}" />` : ''}
    <meta property="og:title" content="${escapedOgTitle}" />
    <meta property="og:description" content="${escapedOgDescription}" />
    ${ogImage ? `<meta property="og:image" content="${escapedOgImage}" />` : ''}
    ${ogImage ? `<meta property="og:image:width" content="1200" />` : ''}
    ${ogImage ? `<meta property="og:image:height" content="630" />` : ''}
    
    <!-- Twitter -->
    <meta name="twitter:card" content="${escapedTwitterCard}" />
    ${ogUrl ? `<meta name="twitter:url" content="${escapedOgUrl}" />` : ''}
    <meta name="twitter:title" content="${escapedTwitterTitle}" />
    <meta name="twitter:description" content="${escapedTwitterDescription}" />
    ${twitterImage ? `<meta name="twitter:image" content="${escapedTwitterImage}" />` : ''}
    
    ${canonical ? `<link rel="canonical" href="${escapedCanonical}" />` : ''}
    
    <link rel="stylesheet" href="/src/index.css" />
  </head>
  <body>
    <div id="root">${appHtml}</div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;
}
