export default function handler(req: any, res: any) {
  let rawCode = Number(req?.query?.code);
  if (!rawCode && req?.url) {
    try {
      const parsed = new URL(req.url, 'https://sarkarsaathi.org');
      rawCode = Number(parsed.searchParams.get('code'));
    } catch {
      // ignore malformed URL
    }
  }
  const statusCode = rawCode === 410 ? 410 : 404;

  const heading =
    statusCode === 410
      ? '410 — Scheme Retired or Archived'
      : '404 — Page Not Found';

  const message =
    statusCode === 410
      ? 'This legacy scheme or programme entry has been retired from active publication because official notification guidelines could not be independently verified.'
      : 'The requested scheme, investment, or government resource could not be found on SarkarSaathi.';

  if (typeof res.status === 'function') {
    res.status(statusCode);
  } else {
    res.statusCode = statusCode;
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (statusCode === 404) {
    res.setHeader('X-Robots-Tag', 'noindex, follow');
  }
  res.setHeader('Cache-Control', 'public, max-age=3600');

  const robotsMeta =
    statusCode === 404
      ? `    <meta name="robots" content="noindex, follow" />\n    <meta name="googlebot" content="noindex, follow" />\n`
      : '';

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
${robotsMeta}    <title>${heading} | SarkarSaathi</title>
    <style>
      body { font-family: system-ui, -apple-system, sans-serif; background: #f8fafc; color: #0f172a; margin: 0; padding: 32px 16px; }
      .card { max-width: 640px; margin: 40px auto; background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 32px; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
      h1 { margin: 0 0 12px; font-size: 24px; color: #0f172a; }
      p { color: #475569; line-height: 1.6; font-size: 15px; margin: 0 0 24px; }
      .links { display: flex; flex-wrap: wrap; gap: 10px; }
      a { display: inline-block; padding: 10px 16px; border-radius: 10px; text-decoration: none; font-weight: 600; font-size: 13px; background: #0f172a; color: #fff; }
      a.secondary { background: #e2e8f0; color: #0f172a; }
    </style>
  </head>
  <body>
    <main class="card">
      <h1>${heading}</h1>
      <p>${message}</p>
      <nav class="links">
        <a href="/subsidies">Verified Subsidies Directory</a>
        <a href="/investments" class="secondary">Sovereign Investments</a>
        <a href="/guides" class="secondary">Editorial Handbooks</a>
        <a href="/" class="secondary">SarkarSaathi Home</a>
      </nav>
    </main>
  </body>
</html>`;

  if (typeof res.send === 'function') {
    res.send(html);
  } else {
    res.end(html);
  }
}
