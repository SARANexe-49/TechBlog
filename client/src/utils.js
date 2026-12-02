// "2026-11-12T10:00:00Z"  ->  "12 Nov 2026"
export function formatDate(date) {
  if (!date) {
    return '';
  }
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Images can come in 3 ways:
// 1. https://...         -> full link, used as it is
// 2. /uploads/123.webp   -> uploaded from the admin panel (saved on the server)
// 3. /images/pic.jpg     -> file kept inside client/public/images
export function fileUrl(path) {
  if (!path) {
    return '';
  }
  if (path.startsWith('http')) {
    return path;
  }
  if (path.startsWith('/uploads')) {
    // in production the server can be on another domain
    return (import.meta.env.VITE_FILE_URL || '') + path;
  }
  return path;
}

// finds a meta tag in the <head> (or creates it) and sets its value
function setMetaTag(attribute, key, value) {
  if (!value) {
    return;
  }
  let tag = document.querySelector('meta[' + attribute + '="' + key + '"]');
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', value);
}

// changes the page title and the SEO / social media tags
// info = { title, description, image, type }
export function setPageMeta(info) {
  document.title = info.title;
  setMetaTag('name', 'description', info.description);
  setMetaTag('property', 'og:title', info.title);
  setMetaTag('property', 'og:description', info.description);
  setMetaTag('property', 'og:image', info.image);
  setMetaTag('property', 'og:type', info.type || 'website');
  setMetaTag('property', 'og:url', window.location.href);
}
