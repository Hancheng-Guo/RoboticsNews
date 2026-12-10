/** Format generated HTML without changing text inside elements or attributes. */
const structuralTags = new Set([
  'html', 'head', 'body', 'header', 'nav', 'main', 'section', 'article',
  'div', 'footer', 'ul', 'li', 'h1', 'h2', 'h3', 'h4', 'p', 'title', 'meta', 'link'
]);
const voidTags = new Set(['meta', 'link']);

function tagInfo(token) {
  if (/^<!doctype\s/i.test(token)) return { structural: true, closing: false, nesting: false };
  const match = /^<\s*(\/)?([a-z][\w:-]*)\b/i.exec(token);
  if (!match) return { structural: false, closing: false, nesting: false };
  const name = match[2].toLowerCase();
  return {
    structural: structuralTags.has(name),
    closing: Boolean(match[1]),
    nesting: structuralTags.has(name) && !voidTags.has(name) && !token.endsWith('/>')
  };
}

export function formatHtml(source) {
  const tokens = source.match(/<[^>]*>|[^<]+/g) ?? [];
  let formatted = '';
  let depth = 0;
  let previousTag = null;
  for (const token of tokens) {
    if (!token.startsWith('<')) {
      formatted += token;
      previousTag = null;
      continue;
    }
    const currentTag = tagInfo(token);
    if (currentTag.structural && currentTag.closing && currentTag.nesting) {
      depth = Math.max(0, depth - 1);
    }
    if (previousTag?.structural && currentTag.structural) {
      formatted += `\n${'  '.repeat(depth)}`;
    }
    formatted += token;
    if (currentTag.structural && !currentTag.closing && currentTag.nesting) depth++;
    previousTag = currentTag;
  }
  return formatted.trimEnd() + '\n';
}
