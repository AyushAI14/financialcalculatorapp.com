#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const BLOG_DIR = path.join(ROOT_DIR, 'src/content/blog');
const BLOGS_TS = path.join(ROOT_DIR, 'src/i18n/blogs.ts');
const SLUG_ASTRO = path.join(ROOT_DIR, 'src/pages/blog/[slug].astro');
const INDEX_ASTRO = path.join(ROOT_DIR, 'src/pages/blog/index.astro');

console.log('\n🎨 Verifying Blog UI & Formatting Quality Gates...\n');

let errors = 0;

function checkContent(name, content) {
  const checks = [
    {
      label: 'Raw LaTeX syntax ($$, \\text, \\frac, \\cdot, \\implies, \\sum)',
      regex: /\$\$|\\text\{|\\frac\{|\\cdot|\\implies|\\sum|\$[A-Za-z\\][^$\n]{1,40}\$/g,
    },
    {
      label: '80-col ASCII box art (====, ──►, ┌──, └──, ├──)',
      regex: /====|──►|┌──|└──|├──/g,
    },
    {
      label: 'Programmer underscore variables inside inline code (`var_name`)',
      regex: /`[^`\n]*[A-Za-z]_[A-Za-z0-9][^`\n]*`/g,
    },
    {
      label: 'Raw caret exponents (^(...) or ^n)',
      regex: /\^\([^)]+\)|\^[0-9A-Za-z\-]+/g,
    },
    {
      label: 'Unrendered GitHub alert markers ([!TIP], [!WARNING], etc.)',
      regex: /\[!(TIP|NOTE|IMPORTANT|WARNING|CAUTION)\]/g,
    },
    {
      label: 'Backticked dollar amounts or percentages (`$100`, `6.5%`)',
      regex: /`\$[0-9,.]+[^`\n]*`|`[0-9.]+%`/g,
    },
  ];

  for (const { label, regex } of checks) {
    const matches = content.match(regex);
    if (matches && matches.length > 0) {
      console.error(`❌ ${name}: Found ${matches.length} × ${label} (e.g. ${matches.slice(0, 3).join(', ')})`);
      errors++;
    }
  }
}

const blogFiles = fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.md')).sort();
for (const file of blogFiles) {
  const fullPath = path.join(BLOG_DIR, file);
  checkContent(file, fs.readFileSync(fullPath, 'utf8'));
}

if (fs.existsSync(BLOGS_TS)) {
  checkContent('src/i18n/blogs.ts', fs.readFileSync(BLOGS_TS, 'utf8'));
}

// Check UI templates for mobile responsiveness
const slugContent = fs.readFileSync(SLUG_ASTRO, 'utf8');
if (!slugContent.includes('blog-table--stacked') || !slugContent.includes('blog-table-wrap')) {
  console.error('❌ src/pages/blog/[slug].astro: Missing responsive mobile table wrapper / stacked card enhancement.');
  errors++;
}
if (!slugContent.includes('flex-wrap items-center gap-2')) {
  console.error('❌ src/pages/blog/[slug].astro: Tag container missing flex-wrap for mobile.');
  errors++;
}

const indexContent = fs.readFileSync(INDEX_ASTRO, 'utf8');
if (!indexContent.includes('flex-wrap items-center gap-2')) {
  console.error('❌ src/pages/blog/index.astro: Tag container missing flex-wrap for mobile.');
  errors++;
}

if (errors > 0) {
  console.error(`\n❌ Blog UI quality gate failed with ${errors} error(s).\n`);
  process.exit(1);
}

console.log(`✅ All ${blogFiles.length} blog guides, blogs.ts, and blog UI templates passed mobile & typography quality gates!\n`);
