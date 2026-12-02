// "AI & Machine Learning" -> "ai-and-machine-learning"
function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

module.exports = slugify;
