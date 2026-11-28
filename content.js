// Spoiler Shield - content script
const SELECTORS = [
  // Facebook / generic
  '[role="article"]', 'div[data-pagelet^="FeedUnit"]',
  // Instagram
  'article',
  // YouTube
  'ytd-rich-item-renderer', 'ytd-video-renderer', 'ytd-compact-video-renderer',
  'ytd-grid-video-renderer', 'ytd-reel-item-renderer', 'ytd-playlist-renderer',
  'ytd-comment-thread-renderer', 'ytd-comment-view-model', 'yt-lockup-view-model',
  // X / Twitter
  'article[data-testid="tweet"]',
  // Reddit
  'shreddit-post', 'shreddit-comment', 'div[data-testid="post-container"]'
].join(',');

let settings = { enabled: true, mode: 'blur', keywords: [] };
let timer = null;

function load(cb) {
  chrome.storage.sync.get({ enabled: true, mode: 'blur', keywords: [] }, (s) => {
    settings = s;
    cb && cb();
  });
}

function clearAll() {
  document.querySelectorAll('[data-ss]').forEach((el) => {
    el.classList.remove('ss-blur', 'ss-hide');
    el.removeAttribute('data-ss');
  });
}

function matches(el, words) {
  const text = (el.innerText || el.textContent || '').toLowerCase();
  if (!text) return false;
  return words.some((w) => text.includes(w));
}

function scan() {
  if (!settings.enabled || !settings.keywords.length) { clearAll(); return; }
  const words = settings.keywords.map((k) => k.trim().toLowerCase()).filter(Boolean);
  if (!words.length) return;

  const candidates = Array.from(document.querySelectorAll(SELECTORS));
  const hits = candidates.filter((el) => matches(el, words));

  // If a nested item (e.g. a comment) matches, only hide that, not the whole post
  const finalHits = hits.filter((el) => !hits.some((o) => o !== el && el.contains(o)));

  finalHits.forEach((el) => {
    if (el.dataset.ss) return;
    el.dataset.ss = settings.mode;
    if (settings.mode === 'hide') {
      el.classList.add('ss-hide');
    } else {
      el.classList.add('ss-blur');
      el.addEventListener('click', function reveal(e) {
        if (el.classList.contains('ss-blur')) {
          e.preventDefault(); e.stopPropagation();
          el.classList.remove('ss-blur');
          el.removeEventListener('click', reveal, true);
        }
      }, true);
    }
  });

  // Un-hide anything that no longer matches (e.g. content changed)
  document.querySelectorAll('[data-ss]').forEach((el) => {
    if (!finalHits.includes(el) && !matches(el, words)) {
      el.classList.remove('ss-blur', 'ss-hide');
      el.removeAttribute('data-ss');
    }
  });
}

function schedule() {
  clearTimeout(timer);
  timer = setTimeout(scan, 300);
}

chrome.storage.onChanged.addListener(() => {
  clearAll();
  load(scan);
});

new MutationObserver(schedule).observe(document.documentElement, {
  childList: true, subtree: true
});

load(scan);
