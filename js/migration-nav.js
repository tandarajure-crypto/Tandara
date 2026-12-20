(() => {
  const page = document.querySelector('article[data-root]');
  if (!page) return;
  const byId = id => document.getElementById(id);
  const items = Array.from(page.querySelectorAll('[data-mig]'));
  const storage = 'migration-index-v1:' + location.pathname;
  const groups = Array.from(page.querySelectorAll('.mig-index details'));
  try {
    const saved = JSON.parse(sessionStorage.getItem(storage) || '[]');
    groups.forEach((g,i) => {g.open = saved.includes(i);});
  } catch {}
  page.addEventListener('toggle', () => {
    try {sessionStorage.setItem(storage, JSON.stringify(groups.flatMap((g,i) => g.open ? [i] : [])));} catch {}
  }, true);
  function add(nav,url,text) {
    const node = document.createElement(url ? 'a' : 'span');
    if (url) node.href = url;
    node.textContent = text;
    nav.append(node);
  }
  function show(scroll) {
    const target = byId(location.hash.slice(1));
    if (target && target.dataset.alias) {
      location.replace(target.dataset.alias);
      return;
    }
    page.querySelectorAll('.mig-current').forEach(e => e.remove());
    if (!target || !page.contains(target)) return;
    const pos = items.indexOf(target);
    if (pos < 0 && !/^(osm|tablica-|usporedba|jahr-)/.test(target.id)) return;
    const nav = document.createElement('nav');
    nav.className = 'mig-current';
    const trail = document.createElement('div');
    add(trail,page.dataset.root,page.dataset.home);
    if (page.dataset.section) add(trail,'#'+page.dataset.section,page.dataset.title);
    let parent = byId(target.dataset.parent);
    const parents = [];
    while (parent) {
      parents.unshift(parent);
      parent = byId(parent.dataset.parent);
    }
    parents.forEach(e => add(trail,'#'+e.id,e.dataset.mig));
    add(trail,null,target.dataset.mig || (target.id.startsWith('jahr-') ? target.id.slice(5) : target.textContent));
    nav.append(trail);
    const steps = document.createElement('div');
    steps.className = 'mig-steps';
    const prev = items[pos-1], next = pos < 0 ? null : items[pos+1];
    if (prev) add(steps,'#'+prev.id,'‹ '+prev.dataset.mig);
    add(steps,page.dataset.section ? '#'+page.dataset.section : page.dataset.root,page.dataset.local);
    if (next) add(steps,'#'+next.id,next.dataset.mig+' ›');
    if (prev || next || page.dataset.section) nav.append(steps);
    target.before(nav);
    if (scroll) nav.scrollIntoView({block:'start'});
  }
  window.addEventListener('hashchange', () => show(true));
  show(false);
  if (location.hash) window.addEventListener('load', () => {
    const nav = page.querySelector('.mig-current');
    if (nav && Math.abs(nav.getBoundingClientRect().top) < 500) nav.scrollIntoView({block:'start'});
  }, {once:true});
})();
