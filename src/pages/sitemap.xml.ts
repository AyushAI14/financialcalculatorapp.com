import { getCollection } from 'astro:content';
import { languages, hreflangMap, defaultLang, showDefaultLang, type Lang } from '../i18n/ui';
import { blogTranslations } from '../i18n/blogs';
import { getAllScenarios } from '../lib/scenarios';
import { getAllAlternatives } from '../lib/alternatives';

export async function GET(context: any) {
  const siteUrl = (context.site ? context.site.toString() : 'https://financialcalculatorapp.com').replace(/\/+$/, '');
  
  // Language keys
  const allLangKeys = Object.keys(languages) as Lang[];
  const pathLangsMap = new Map<string, Lang[]>();

  const registerPath = (p: string, supportedLangs: Lang[] = allLangKeys) => {
    if (!pathLangsMap.has(p)) {
      pathLangsMap.set(p, supportedLangs);
    }
  };

  registerPath('', allLangKeys); // Root '/'
  
  // Get all static pages from src/pages/ using import.meta.glob
  const pages = import.meta.glob('./**/*.astro');
  const usOnlyPaths = new Set([
    'compare/standard-vs-itemized',
    'finance/college-savings',
    'retirement/rmd-calculator-2026',
  ]);
  
  // Add static page paths
  for (const path in pages) {
    // Skip 404, dynamic routes with brackets, private admin pages, or components/layouts
    if (path.includes('404') || path.includes('[') || path.includes('_') || path.includes('feedback') || path.includes('api')) continue;
    
    let cleanPath = path
      .replace(/^\.\//, '')
      .replace(/\.astro$/, '')
      .replace(/index$/, '');
      
    if (cleanPath.endsWith('/')) {
      cleanPath = cleanPath.slice(0, -1);
    }
    
    if (cleanPath) {
      registerPath(cleanPath, usOnlyPaths.has(cleanPath) ? [defaultLang] : allLangKeys);
    }
  }
  
  // Add blog posts dynamically — only include languages with verified native translations
  try {
    const posts = await getCollection('blog');
    for (const post of posts) {
      const tr = blogTranslations[post.id] || {};
      const validLangs: Lang[] = [defaultLang];
      for (const l of allLangKeys) {
        if (l === defaultLang) continue;
        if (tr[l]?.content && tr[l]!.content.trim().length > 50) {
          validLangs.push(l);
        }
      }
      registerPath(`blog/${post.id}`, validLangs);
    }
  } catch (e) {
    console.error('Error fetching blog collection:', e);
  }

  // Add programmatic scenarios (English-only to prevent cross-language duplicate bloat)
  try {
    const scenarios = getAllScenarios();
    for (const sc of scenarios) {
      registerPath(`scenarios/${sc.slug}`, [defaultLang]);
    }
  } catch (e) {
    console.error('Error fetching scenarios for sitemap:', e);
  }

  // Add competitor alternatives (English-only to prevent cross-language duplicate bloat)
  try {
    const alternatives = getAllAlternatives();
    for (const alt of alternatives) {
      registerPath(`alternatives/${alt.slug}`, [defaultLang]);
    }
  } catch (e) {
    console.error('Error fetching alternatives for sitemap:', e);
  }

  // Helper to construct URL for a given path and language
  const getLocalizedUrl = (path: string, lang: Lang): string => {
    const suffix = path ? `/${path}/` : '/';
    if (!showDefaultLang && lang === defaultLang) {
      return `${siteUrl}${suffix}`;
    }
    return `${siteUrl}/${lang}${suffix}`;
  };

  interface UrlEntry {
    loc: string;
    alternates: Array<{ hreflang: string; href: string }>;
  }

  const entries: UrlEntry[] = [];

  for (const [path, supportedLangs] of pathLangsMap.entries()) {
    // Build alternate links strictly for supported languages
    const alternates: Array<{ hreflang: string; href: string }> = [];

    // x-default
    alternates.push({
      hreflang: 'x-default',
      href: getLocalizedUrl(path, defaultLang)
    });

    // Each supported language
    for (const lang of supportedLangs) {
      const href = getLocalizedUrl(path, lang);
      const codes = hreflangMap[lang] || [lang];
      for (const code of codes) {
        alternates.push({
          hreflang: code,
          href
        });
      }
    }

    // Add entry for each supported language
    for (const lang of supportedLangs) {
      entries.push({
        loc: getLocalizedUrl(path, lang),
        alternates
      });
    }
  }

  // Sort by location
  entries.sort((a, b) => a.loc.localeCompare(b.loc));

  const lastmod = new Date().toISOString().split('T')[0];
  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.map(entry => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${lastmod}</lastmod>
${entry.alternates.map(alt => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`).join('\n')}
  </url>`).join('\n')}
</urlset>`;

  return new Response(sitemapContent, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600'
    }
  });
}
