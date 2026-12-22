import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('Week 3 Step 3.1 — Kannada SEO, JSON-LD Structured Data, robots.txt & sitemap.xml', () => {
  const root = process.cwd();
  const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const robotsTxt = fs.readFileSync(path.join(root, 'public/robots.txt'), 'utf8');
  const sitemapXml = fs.readFileSync(path.join(root, 'public/sitemap.xml'), 'utf8');
  const headersTxt = fs.readFileSync(path.join(root, 'public/_headers'), 'utf8');

  it('includes canonical URL, Kannada/English hreflang, OpenGraph & Twitter Card metadata in index.html', () => {
    expect(indexHtml).toContain('rel="canonical" href="https://nyayadevate.in/"');
    expect(indexHtml).toContain('hreflang="kn-IN"');
    expect(indexHtml).toContain('hreflang="en-IN"');
    expect(indexHtml).toContain('property="og:url" content="https://nyayadevate.in/"');
    expect(indexHtml).toContain('property="og:locale" content="kn_IN"');
    expect(indexHtml).toContain('name="twitter:card" content="summary_large_image"');
    expect(indexHtml).toContain('11 ದಾಖಲೆ ವಿಝಾರ್ಡ್');
  });

  it('embeds valid parseable WebApplication and FAQPage JSON-LD schemas', () => {
    const matches = [...indexHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    expect(matches.length).toBeGreaterThanOrEqual(2);

    const parsed = matches.map((m) => JSON.parse(m[1]) as Record<string, unknown>);
    const appSchema = parsed.find((obj) => obj['@type'] === 'WebApplication');
    const faqSchema = parsed.find((obj) => obj['@type'] === 'FAQPage');

    expect(appSchema).toBeDefined();
    expect(appSchema?.url).toBe('https://nyayadevate.in/');
    expect(faqSchema).toBeDefined();
    expect(Array.isArray(faqSchema?.mainEntity)).toBe(true);
    expect((faqSchema?.mainEntity as unknown[]).length).toBeGreaterThanOrEqual(5);
  });

  it('configures public/robots.txt to protect /vault/ and declare the production sitemap', () => {
    expect(robotsTxt).toContain('Disallow: /vault/');
    expect(robotsTxt).toContain('Sitemap: https://nyayadevate.in/sitemap.xml');
  });

  it('provides a valid Google Search Console compliant public/sitemap.xml', () => {
    expect(sitemapXml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(sitemapXml).toContain('<loc>https://nyayadevate.in/</loc>');
    expect(sitemapXml).toContain('hreflang="kn-IN"');
    expect(sitemapXml).toContain('https://nyayadevate.in/assets/logo-primary.png');
  });

  it('preserves Cloudflare Pages security and vault isolation headers in public/_headers', () => {
    expect(headersTxt).toContain('X-Content-Type-Options: nosniff');
    expect(headersTxt).toContain('Referrer-Policy: no-referrer');
    expect(headersTxt).toContain('Content-Security-Policy:');
    expect(headersTxt).toContain('/vault/*');
  });
});