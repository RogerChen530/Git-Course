const documentBody = document.body;
const menu = document.querySelector('.menu-toggle');
const sidebar = document.querySelector('.sidebar');
const backdrop = document.querySelector('.menu-scrim');
const mobileLayout = window.matchMedia('(max-width: 47.5rem)');

function setMenu(open) {
  documentBody.classList.toggle('menu-open', open);
  backdrop.hidden = !open;
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '關閉課程導覽' : '開啟課程導覽');
}

menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'false';
  setMenu(open);
  if (open) (sidebar.querySelector('[aria-current="page"]') || sidebar.querySelector('a')).focus();
});
backdrop.addEventListener('click', () => {
  setMenu(false);
  menu.focus();
});
mobileLayout.addEventListener('change', () => setMenu(false));
sidebar.addEventListener('click', (event) => {
  if (mobileLayout.matches && event.target.closest('a')) setMenu(false);
});

const feedback = document.querySelector('#feedback');
const copyTimers = new WeakMap();
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Older browser settings may still allow the explicit copy command.
    }
  }
  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  field.style.position = 'fixed';
  field.style.opacity = '0';
  documentBody.append(field);
  field.select();
  try {
    if (!document.execCommand('copy')) throw Error('copy unavailable');
  } finally {
    field.remove();
  }
}

document.addEventListener('click', async (event) => {
  const button = event.target.closest('.copy-code');
  if (!button) return;
  const code = button.closest('.code-panel').querySelector('code');
  const label = button.querySelector('span');
  clearTimeout(copyTimers.get(button));
  try {
    await copyText(code.textContent.trimEnd());
    label.textContent = '已複製';
    feedback.textContent = '已複製程式碼';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    label.textContent = '已選取';
    feedback.textContent = '已選取程式碼，可用鍵盤複製';
  }
  button.focus({ preventScroll: true });
  copyTimers.set(button, setTimeout(() => { label.textContent = '複製'; }, 1700));
});

document.querySelector('.print-sheet')?.addEventListener('click', () => window.print());

const searchTrigger = document.querySelector('.search-trigger');
const dialog = document.querySelector('.search-dialog');
const searchInput = document.querySelector('#course-search');
const searchList = document.querySelector('.search-results');
const searchStatus = document.querySelector('.search-status');
const entries = window.courseSearchData || [];
const commonPages = ['basics.html', 'troubleshooting.html', 'quick-basics.html', 'collaboration.html'];

function showSearchResults() {
  const query = searchInput.value.trim().toLowerCase();
  const terms = query.split(/\s+/).filter(Boolean);
  const matches = query ? entries.filter((entry) => {
    const haystack = (entry.title + ' ' + entry.text).toLowerCase();
    return terms.every((term) => haystack.includes(term));
  }) : commonPages.map((url) => entries.find((entry) => entry.url === url)).filter(Boolean);
  if (query) matches.sort((left, right) => relevance(right, query, terms) - relevance(left, query, terms));
  const results = matches.slice(0, 12).map((entry) => {
    const li = document.createElement('li');
    const anchor = document.createElement('a');
    anchor.href = entry.url;
    anchor.textContent = entry.title;
    if (entry.page !== entry.title) {
      const description = document.createElement('span');
      description.textContent = entry.page;
      anchor.append(description);
    }
    li.append(anchor);
    return li;
  });
  searchList.replaceChildren(...results);
  searchStatus.textContent = query ?
    (matches.length ? '顯示 ' + results.length + ' 筆，共 ' + matches.length + ' 筆結果' : '找不到符合的指令或章節。') :
    '常用章節';
}

function relevance(entry, query, terms) {
  const title = entry.title.toLowerCase();
  return (title === query ? 8 : 0) + (title.includes(query) ? 4 : 0) +
    terms.filter((term) => title.includes(term)).length;
}

function openSearch() {
  if (dialog.open) return;
  if (mobileLayout.matches) setMenu(false);
  dialog.showModal();
  showSearchResults();
  searchInput.focus();
}
searchTrigger.addEventListener('click', openSearch);
searchInput.addEventListener('input', showSearchResults);
searchList.addEventListener('click', (event) => {
  if (event.target.closest('a')) dialog.close();
});
dialog.addEventListener('close', () => searchTrigger.focus());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && documentBody.classList.contains('menu-open')) {
    setMenu(false);
    menu.focus();
  }
  if (event.key === '/' && !dialog.open && !event.altKey && !event.ctrlKey && !event.metaKey &&
      !event.target.closest('input, textarea, select, [contenteditable]')) {
    event.preventDefault();
    openSearch();
  }
});
