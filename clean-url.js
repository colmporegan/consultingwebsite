// Keep existing bookmarks working while showing the canonical page path.
(() => {
  const { pathname, search, hash, protocol } = window.location;
  if (protocol !== 'https:' && protocol !== 'http:') return;
  const path = pathname.replace(/^\/index(?:\.html)?$/, '/').replace(/\.html$/, '');
  const anchor = hash === '#home' ? '' : hash;
  if (path !== pathname || anchor !== hash) {
    history.replaceState(history.state, '', path + search + anchor);
  }
})();
