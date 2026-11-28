// Route German entry pages by the visitor's primary browser language.
// Explicit English URLs remain English. Query strings and fragments are preserved.
(() => {
  const language = (navigator.languages && navigator.languages[0]) || navigator.language;
  if (!language || /^de(?:-|$)/i.test(language)) return;
  const routes = {
    '/': '/en/', '/index.html': '/en/',
    '/faq': '/en/faq/', '/faq.html': '/en/faq/',
    '/kontakt': '/en/contact/', '/kontakt.html': '/en/contact/',
    '/diorama-zum-ausdrucken': '/en/build-guide/',
    '/diorama-zum-ausdrucken/': '/en/build-guide/',
    '/diorama-zum-ausdrucken/index.html': '/en/build-guide/'
  };
  const target = routes[location.pathname];
  if (target) location.replace(target + location.search + location.hash);
})();
