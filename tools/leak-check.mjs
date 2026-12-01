// 洩漏檢查：確認要公開的內容裡沒有實驗室內部資訊。
//
// 用法：
//   node tools/leak-check.mjs            檢查目前所有追蹤中的檔案
//   node tools/leak-check.mjs --history  檢查 git 歷史中的每一個版本
//
// 規則分兩種：
// 1. 通用規則（寫在這個檔案裡）：IP、帶埠號的網址、電子郵件、站外網址、
//    內部網域、ssh 指令、私鑰、個人家目錄路徑。這些規則不含任何實驗室的實際資訊。
// 2. 私有規則：實驗室的實際名稱、位址等，一行一條，不分大小寫。
//    來源依序為環境變數 LEAK_DENYLIST（GitHub Actions 由 secret 提供），
//    或本機檔案 ~/.config/git-course/denylist.txt（可用 LEAK_DENYLIST_FILE 指定）。
//    私有規則的內容絕對不能放進這個 repo。
//
// 在 CI 上只會印出檔案、行號和規則名稱，不印出符合的文字，
// 因為公開 repo 的 Actions 紀錄任何人都看得到。

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const inCI = process.env.CI === 'true' || process.env.GITHUB_ACTIONS === 'true';
const historyMode = process.argv.includes('--history');

const excluded = [/^tools\/vendor\//, /^tools\/leak-check\.mjs$/];
const rasterExt = /\.(png|jpe?g|gif|webp|bmp|ico|tiff?|pdf)$/i;
const reviewedList = 'src/assets/reviewed-images.txt';
const allowedHosts = new Set(['www.w3.org']);

const octet = '(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)';
const rules = [
  ['IPv4 位址', new RegExp('(?<![\\d.])' + octet + '(?:\\.' + octet + '){3}(?![\\d.])', 'g')],
  ['帶埠號的網址', /\b[a-z][a-z0-9+.-]*:\/\/[^\s/"'<>()]+:\d{1,5}\b/gi],
  ['電子郵件', /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g],
  ['內部或校內網域', /\b[\w-]+(?:\.[\w-]+)*\.(?:local|lan|internal|intranet|corp|home\.arpa|edu\.tw)\b/gi],
  ['ssh 連線指令', /\bssh\b[^\n]*(?:\s-[pJ]\s|\s[\w.-]+@)/g],
  ['私鑰或憑證內容', /-----BEGIN [A-Z ]*(?:PRIVATE KEY|CERTIFICATE)-----/g],
  ['個人家目錄路徑', /\/(?:home|Users)\/[A-Za-z0-9._-]+|\b[A-Za-z]:\\(?:Users|Home)\\[^\\\s"'<>]+/gi],
];

function loadPrivateRules() {
  let text = process.env.LEAK_DENYLIST || '';
  const file = process.env.LEAK_DENYLIST_FILE || join(homedir(), '.config', 'git-course', 'denylist.txt');
  if (!text && existsSync(file)) text = readFileSync(file, 'utf8');
  return text.split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith('#'))
    .map((term) => term.toLowerCase());
}

const privateRules = loadPrivateRules();
const findings = [];

function report(where, line, rule, match) {
  findings.push(where + ':' + line + '  ' + rule + (inCI || match === undefined ? '' : '  → ' + match));
}

function scanText(where, text) {
  const lines = text.split('\n');
  lines.forEach((content, index) => {
    for (const [name, pattern] of rules) {
      for (const match of content.matchAll(pattern)) report(where, index + 1, name, match[0]);
    }
    for (const match of content.matchAll(/\bhttps?:\/\/([^/\s"'<>():]+)/gi)) {
      if (!allowedHosts.has(match[1].toLowerCase())) report(where, index + 1, '站外網址', match[0]);
    }
    const lower = content.toLowerCase();
    privateRules.forEach((term, ruleIndex) => {
      if (lower.includes(term)) report(where, index + 1, '私有規則 #' + (ruleIndex + 1), term);
    });
  });
}

function isBinary(buffer) {
  return buffer.subarray(0, 8000).includes(0);
}

function git(args, options = {}) {
  return execFileSync('git', args, { maxBuffer: 1 << 28, ...options });
}

function checkWorkingTree() {
  const files = git(['ls-files', '-z']).toString().split('\0').filter(Boolean);
  const reviewed = new Map();
  if (existsSync(reviewedList)) {
    for (const line of readFileSync(reviewedList, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^([0-9a-f]{64})\s+(\S+)/);
      if (m) reviewed.set(m[2], m[1]);
    }
  }
  for (const file of files) {
    if (excluded.some((pattern) => pattern.test(file)) || !existsSync(file)) continue;
    const buffer = readFileSync(file);
    if (rasterExt.test(file)) {
      const hash = createHash('sha256').update(buffer).digest('hex');
      if (reviewed.get(file) !== hash) {
        report(file, 0, '圖片尚未人工審查，或審查後被修改（見 ' + reviewedList + '）');
      }
      continue;
    }
    if (!isBinary(buffer)) scanText(file, buffer.toString('utf8'));
  }
}

function checkHistory() {
  const seen = new Set();
  const objects = git(['rev-list', '--objects', '--all']).toString().split('\n');
  for (const entry of objects) {
    const space = entry.indexOf(' ');
    if (space < 0) continue;
    const oid = entry.slice(0, space);
    const path = entry.slice(space + 1);
    if (seen.has(oid) || excluded.some((pattern) => pattern.test(path)) || rasterExt.test(path)) continue;
    seen.add(oid);
    if (git(['cat-file', '-t', oid]).toString().trim() !== 'blob') continue;
    const buffer = git(['cat-file', 'blob', oid]);
    if (!isBinary(buffer)) scanText(path + '@' + oid.slice(0, 7), buffer.toString('utf8'));
  }
}

if (historyMode) checkHistory(); else checkWorkingTree();

const scope = historyMode ? 'git 歷史' : '目前的檔案';
if (findings.length) {
  console.error('洩漏檢查未通過（' + scope + '，共 ' + findings.length + ' 處）：');
  console.error(findings.join('\n'));
  console.error('\n請移除上面的內容後再試。私有規則的內容請到 denylist 對照，不要貼到公開的地方。');
  process.exit(1);
}
console.log('洩漏檢查通過（' + scope + '；通用規則 ' + (rules.length + 1) + ' 條、私有規則 ' +
  privateRules.length + ' 條' + (privateRules.length ? '' : '，未載入私有規則') + '）。');
