import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { icon } from '../src/icons.mjs';

const require = createRequire(import.meta.url);
const { marked } = require('./vendor/marked.cjs');
const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFileSync(resolve(root, path), 'utf8');
const pages = JSON.parse(read('pages.json'));
const layout = read('src/layout.html');
const output = resolve(root, 'dist');
const searchEntries = [];

const codeLabels = {
  git: 'PowerShell 和 bash 相同', powershell: 'PowerShell', bash: 'bash',
  shell: '指令', python: 'Python', gitignore: '.gitignore',
  gitattributes: '.gitattributes', output: '範例輸出'
};
const notices = {
  NOTE: ['note', '補充'],
  TIP: ['tip', '操作提示'],
  IMPORTANT: ['important', '請留意'],
  WARNING: ['warning', '用之前要先懂']
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

function plainText(value) {
  return value.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}

function renderMarkdown(tokens, headings) {
  const renderer = new marked.Renderer();
  renderer.heading = (html, level, raw, slugger) => {
    const id = slugger.slug(raw.replace(/[^\p{L}\p{N}]+/gu, ' ').trim());
    if (level === 2 || level === 3) headings.push({ id, level, title: plainText(html) });
    return '<h' + level + ' id="' + escapeHtml(id) + '">' + html + '</h' + level + '>\n';
  };
  renderer.html = (html) => escapeHtml(html);
  renderer.link = (href, title, body) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/|\\)/i.test(href)) throw Error('請使用相對連結：' + href);
    return '<a href="' + escapeHtml(href) + '"' +
      (title ? ' title="' + escapeHtml(title) + '"' : '') + '>' + body + '</a>';
  };
  renderer.image = (href, title, alt) => {
    if (!href.startsWith('assets/')) throw Error('圖片須放在站內 assets 資料夾：' + href);
    return '<img src="' + escapeHtml(href) + '" alt="' + escapeHtml(alt) + '"' +
      (title ? ' title="' + escapeHtml(title) + '"' : '') + '>';
  };
  renderer.code = (code, lang = '') => {
    const language = lang.trim().split(/\s/)[0];
    const label = codeLabels[language];
    const copy = label && !['output', 'shell'].includes(language);
    return '<figure class="code-panel' + (language === 'output' ? ' code-result' : '') + '">' +
      (label ? '<figcaption><span>' + label + '</span>' +
        (copy ? '<button class="copy-code" type="button" aria-label="複製程式碼">' +
          icon('copy') + '<span>複製</span></button>' : '') + '</figcaption>' : '') +
      '<pre><code>' + escapeHtml(code.trimEnd()) + '</code></pre></figure>';
  };
  renderer.table = (head, body) => '<div class="table-scroll" tabindex="0" role="region" aria-label="表格">' +
    '<table><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>';
  renderer.blockquote = (html) => {
    const match = html.match(/^<p>\[!(NOTE|TIP|IMPORTANT|WARNING)\]\s*/);
    if (!match) return '<blockquote>' + html + '</blockquote>';
    const [style, label] = notices[match[1]];
    return '<aside class="notice notice-' + style + '">' + icon(style === 'warning' ? 'warning' : 'info') +
      '<div><div class="notice-title">' + label + '</div><p>' + html.slice(match[0].length) + '</div></aside>';
  };
  return marked.parser(tokens, { gfm: true, headerIds: true, mangle: false, renderer });
}

function pageLink(page) {
  return page.id + '.html';
}

function sidebar(page) {
  return [...new Set(pages.map((entry) => entry.group))].map((group) => {
    const list = pages.filter((entry) => entry.group === group && !entry.parent);
    return '<div class="nav-group"><p>' + group + '</p><ul>' + list.map((entry) => {
      const current = entry.id === page.id;
      const childActive = entry.id === page.parent;
      const children = current || childActive ? pages.filter((child) => child.parent === entry.id) : [];
      return '<li><a href="' + pageLink(entry) + '"' + (current ? ' aria-current="page"' : '') +
        (childActive ? ' class="nav-parent"' : '') + '>' + escapeHtml(entry.title) + '</a>' +
        (children.length ? '<ul class="nav-sub">' + children.map((child) => '<li><a href="' +
          pageLink(child) + '"' + (child.id === page.id ? ' aria-current="page"' : '') + '>' +
          escapeHtml(child.title) + '</a></li>').join('') + '</ul>' : '') + '</li>';
    }).join('') + '</ul></div>';
  }).join('');
}

function pager(index) {
  const neighbor = (page, label, style) => page ? '<a class="' + style + '" href="' + pageLink(page) +
    '"><span>' + label + '</span><strong>' + escapeHtml(page.title) + '</strong></a>' : '';
  return '<nav class="pager" aria-label="相鄰章節">' + neighbor(pages[index - 1], '上一頁', 'pager-prev') +
    neighbor(pages[index + 1], '下一頁', 'pager-next') + '</nav>';
}

function renderHome(markdown, headings) {
  const tokens = marked.lexer(markdown, { gfm: true });
  const h2 = tokens.findIndex((token) => token.type === 'heading' && token.depth === 2);
  const secondSection = tokens.findIndex((token, index) => index > h2 && token.type === 'heading' && token.depth === 2);
  const hero = tokens.slice(0, h2);
  const diagramIndex = hero.findIndex((token) => token.type === 'paragraph' && token.tokens[0]?.type === 'image');
  if (h2 < 0 || secondSection < 0 || diagramIndex < 0) throw Error('首頁缺少流程圖或使用說明。');
  const [diagram] = hero.splice(diagramIndex, 1);
  const guide = tokens.slice(h2 + 1, secondSection);
  const cardIcons = ['terminal', 'book', 'branch'];
  const cardStarts = guide.flatMap((token, index) => token.type === 'heading' && token.depth === 3 ? [index] : []);
  return '<section class="hero"><div class="hero-copy">' + renderMarkdown(hero, headings) +
    '</div><figure class="hero-diagram">' + renderMarkdown([diagram], []) + '</figure></section>' +
    '<section class="start-guide">' + renderMarkdown([tokens[h2]], headings) + '<div class="start-grid">' +
    cardStarts.map((start, index) => '<div class="start-card"><div class="start-icon">' +
      icon(cardIcons[index] || 'book') + '</div>' + renderMarkdown(guide.slice(start, cardStarts[index + 1]), headings) +
      '</div>').join('') + '</div></section>' +
    '<section class="environment-note">' + icon('info') + '<div>' +
    renderMarkdown(tokens.slice(secondSection), headings) + '</div></section>';
}

function renderLesson(markdown, page, headings) {
  const body = renderMarkdown(marked.lexer(markdown, { gfm: true }), headings);
  const end = body.indexOf('</h1>') + 5;
  if (end < 5) throw Error(page.id + ' 缺少第一級標題');
  const print = page.kind === 'print';
  const title = '<div class="lesson-head">' + body.slice(0, end) + '<p>' + escapeHtml(page.description) + '</p>' +
    (print ? '<button class="print-sheet" type="button">' + icon('print') + '列印 A4</button>' : '') + '</div>';
  const sections = headings.filter((heading) => heading.level === 2);
  const toc = sections.length >= 3 && !print ? '<aside class="outline"><nav aria-label="本頁目錄"><p>本頁目錄</p><ul>' +
    sections.map((heading) => '<li><a href="#' + escapeHtml(heading.id) + '">' + escapeHtml(heading.title) + '</a></li>').join('') +
    '</ul></nav></aside>' : '';
  return '<div class="lesson-layout' + (toc ? ' has-outline' : '') + '"><article class="lesson">' +
    title + '<div class="reading-content">' + body.slice(end) + '</div></article>' + toc + '</div>';
}

if (new Set(pages.map((page) => page.id)).size !== pages.length ||
    pages.some((page) => !/^[a-z0-9-]+$/.test(page.id))) throw Error('pages.json 有重複或無效的頁面 id。');
const sources = readdirSync(resolve(root, 'lessons')).filter((file) => file.endsWith('.md'));
if (sources.length !== pages.length) throw Error('請在 pages.json 登記所有教材。');
const rendered = pages.map((page, index) => {
  const headings = [];
  const markdown = read('lessons/' + page.id + '.md');
  const main = page.kind === 'home' ? renderHome(markdown, headings) : renderLesson(markdown, page, headings);
  const url = pageLink(page);
  searchEntries.push({ title: page.title, url, text: page.description + ' ' + page.keywords, page: page.title });
  for (const section of headings) {
    searchEntries.push({ title: section.title, url: url + '#' + section.id, text: page.title + ' ' + page.keywords, page: page.title });
  }
  const parent = pages.find((entry) => entry.id === page.parent);
  const breadcrumb = '<a href="index.html">Git 教學</a><span aria-hidden="true">/</span>' +
    (parent ? '<a class="breadcrumb-parent" href="' + pageLink(parent) + '">' + escapeHtml(parent.title) +
      '</a><span class="breadcrumb-parent" aria-hidden="true">/</span>' : '') + '<span aria-current="page">' +
    escapeHtml(page.title) + '</span>';
  const fields = {
    DESCRIPTION: escapeHtml(page.description),
    TITLE: (page.id === 'index' ? '' : escapeHtml(page.title) + '｜') + '實驗室 Git 教學',
    PAGE_CLASS: page.kind === 'home' ? 'home-page' : page.kind === 'print' ? 'print-page' : 'lesson-page',
    NAV: sidebar(page),
    MENU_ICON: icon('menu'),
    SEARCH_ICON: icon('search'),
    CLOSE_ICON: icon('close'),
    BREADCRUMB: breadcrumb,
    MAIN: main,
    PAGER: pager(index)
  };
  return { url, html: layout.replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => fields[key]) };
});

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
cpSync(resolve(root, 'src/assets'), resolve(output, 'assets'), { recursive: true });
for (const page of rendered) writeFileSync(resolve(output, page.url), page.html, 'utf8');
writeFileSync(resolve(output, 'assets/search-data.js'),
  'window.courseSearchData = ' + JSON.stringify(searchEntries).replace(/</g, '\\u003c') + ';\n', 'utf8');
writeFileSync(resolve(output, '.nojekyll'), '');
console.log('已產生 ' + rendered.length + ' 頁教材。');
