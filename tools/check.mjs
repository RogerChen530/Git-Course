import { readFileSync, readdirSync } from 'node:fs';
import { posix } from 'node:path';

const dir = new URL('../dist/', import.meta.url);
const files = new Set(readdirSync(dir, { recursive: true }).map((file) => file.split('\\').join('/')));
const pages = new Map([...files].filter((file) => file.endsWith('.html')).map((file) => [
  file, readFileSync(new URL(file, dir), 'utf8')
]));
const errors = [];

function checkPage(filename, html) {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  if (new Set(ids).size !== ids.length) errors.push(filename + ' 有重複的 id。');
  if ((html.match(/<h1\b/g) || []).length !== 1) errors.push(filename + ' 須有一個第一級標題。');

  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const link = match[1];
    if (/^(?:[a-z][a-z0-9+.-]*:|\/|\\)/i.test(link)) {
      errors.push(filename + ' 有非相對路徑：' + link);
      continue;
    }
    const [path, fragment] = link.split('#');
    const target = path ? posix.normalize(posix.join(posix.dirname(filename), path)) : filename;
    if (!files.has(target)) {
      errors.push(filename + ' 找不到連結目標：' + link);
    } else if (fragment && !pages.get(target)?.includes('id="' + fragment + '"')) {
      errors.push(filename + ' 找不到章節：' + link);
    }
  }

  for (const match of html.matchAll(/<pre><code>([\s\S]*?)<\/code><\/pre>/g)) {
    const lines = match[1].trim().split('\n');
    const interactive = lines.some((line) =>
      /^git (?:-c \S+ )?(?:clone|pull|push|revert|commit --amend|(?:rebase|cherry-pick) --continue)(?:\s|$)/.test(line) ||
      line === 'git commit');
    if (interactive && lines.length > 1) errors.push(filename + ' 有需要單獨執行的指令。');
  }
}

for (const [filename, html] of pages) checkPage(filename, html);
if (!pages.has('index.html')) errors.push('缺少首頁。');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('已檢查 ' + pages.size + ' 頁的連結、標題與指令區塊。');
