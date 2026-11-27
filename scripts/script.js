const root = document.documentElement;
const theme = document.querySelector('#theme');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const currentTheme = () => root.dataset.theme || (systemTheme.matches ? 'dark' : 'light');
function updateThemeButton() {
  const dark = currentTheme() === 'dark';
  theme.firstElementChild.textContent = dark ? '☀' : '☾';
  theme.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
  theme.title = theme.getAttribute('aria-label');
}
theme.addEventListener('click', () => {
  root.dataset.theme = currentTheme() === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('cam-theme', root.dataset.theme); } catch {}
  updateThemeButton();
});
systemTheme.addEventListener('change', updateThemeButton);
updateThemeButton();
const pages = [...document.querySelectorAll('.page')];
const nav = [...document.querySelectorAll('nav a')];
let blogLoaded = false;
function route(scroll = false) {
  const requested = location.hash.slice(1);
  if (requested === 'main') return;
  const id = pages.some(p => p.id === requested) ? requested : 'projects';
  pages.forEach(p => {p.hidden = p.id !== id; p.classList.toggle('enter', p.id === id);});
  nav.forEach(a => { if(a.hash === `#${id}`) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  document.title = `cam couch | ${id === 'projects' ? 'cool stuff' : id}`;
  if (scroll) window.scrollTo(0,0);
  if (id === 'blog' && !blogLoaded) loadBlog();
}
window.addEventListener('hashchange', () => route(true));
route();
async function loadBlog() {
  blogLoaded = true;
  const status = document.querySelector('#blog-status');
  const container = document.querySelector('#articles');
  status.textContent = 'Loading articles…';
  try {
    const endpoint = new URL('https://api.rss2json.com/v1/api.json');
    endpoint.searchParams.set('rss_url','https://cameronmcouch-33717.medium.com/feed/');
    const response = await fetch(endpoint, {signal: AbortSignal.timeout(10000)});
    if (!response.ok) throw new Error('Feed unavailable');
    const data = await response.json();
    if (data.status !== 'ok' || !Array.isArray(data.items)) throw new Error('Invalid feed');
    for (const item of data.items) {
      const url = new URL(item.link);
      if (url.protocol !== 'https:') continue;
      const article = document.createElement('article');
      const heading = document.createElement('h2');
      const link = document.createElement('a');
      link.href = url.href; link.textContent = item.title || 'Read article';
      heading.append(link);
      const time = document.createElement('time');
      const date = new Date(item.pubDate);
      if (!Number.isNaN(date.valueOf())) {time.dateTime = date.toISOString();time.textContent = date.toLocaleDateString(undefined,{dateStyle:'medium'});}
      article.append(time,heading);container.append(article);
    }
    status.textContent = container.children.length ? '' : 'No articles returned. Visit Medium for more.';
  } catch {status.textContent = 'The article feed is unavailable right now. You can still read the blog on Medium.';blogLoaded = false;}
}
