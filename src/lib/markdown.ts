export type InlineToken =
  | { type: "text"; value: string }
  | { type: "strong"; value: string }
  | { type: "code"; value: string };

export type ArticleBlock =
  | { type: "h2"; tokens: InlineToken[] }
  | { type: "h3"; tokens: InlineToken[] }
  | { type: "p"; tokens: InlineToken[] }
  | { type: "ul"; items: InlineToken[][] };

export function parseInline(text: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: "text", value: text.slice(lastIndex, match.index) });
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      tokens.push({ type: "strong", value: token.slice(2, -2) });
    } else if (token.startsWith("`") && token.endsWith("`")) {
      tokens.push({ type: "code", value: token.slice(1, -1) });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: "text", value: text.slice(lastIndex) });
  }
  return tokens;
}

export function parseArticleBody(raw: string): ArticleBlock[] {
  const lines = String(raw || "").split(/\r?\n/);
  const blocks: ArticleBlock[] = [];
  let listItems: InlineToken[][] = [];

  const flushList = () => {
    if (listItems.length) {
      blocks.push({ type: "ul", items: listItems });
      listItems = [];
    }
  };

  for (const line of lines) {
    const t = line.trim();
    if (!t) {
      flushList();
      continue;
    }
    if (t.startsWith("## ")) {
      flushList();
      blocks.push({ type: "h2", tokens: parseInline(t.slice(3)) });
    } else if (t.startsWith("### ")) {
      flushList();
      blocks.push({ type: "h3", tokens: parseInline(t.slice(4)) });
    } else if (t.startsWith("- ") || t.startsWith("* ")) {
      listItems.push(parseInline(t.slice(2)));
    } else {
      flushList();
      blocks.push({ type: "p", tokens: parseInline(t) });
    }
  }
  flushList();
  return blocks;
}
