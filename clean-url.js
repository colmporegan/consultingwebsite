// Keep existing bookmarks working while showing the canonical page path.
(() => {
  const { pathname, search, hash, protocol } = window.location;
  if (protocol !== 'https:' && protocol !== 'http:') return;
  const path = pathname.replace(/^\/index(?:\.html)?$/, '/').replace(/\.html$/, '');
  const anchor = hash === '#home' ? '' : hash;
  if (path !== pathname || anchor !== hash) {
    history.replaceState(history.state, '', path + search + anchor);
  }

  const contact = document.getElementById('contact');
  if (path !== '/' || !contact) return;

  // Scroll without creating a fragment entry in browser history.
  document.querySelectorAll('a[href="#contact"]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      contact.focus({ preventScroll: true });
      contact.scrollIntoView();
    });
  });

  // Let bookmarked links reach the form before cleaning the address.
  function clearContactHash() {
    if (location.hash === '#contact') {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
  }
  window.addEventListener('pageshow', clearContactHash);
  window.addEventListener('hashchange', clearContactHash);
})();
