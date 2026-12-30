import React from "react";
import { parseArticleBody, type InlineToken } from "@/lib/markdown";

function renderInline(tokens: InlineToken[]) {
  return tokens.map((tok, i) => {
    if (tok.type === "strong") return <strong key={i}>{tok.value}</strong>;
    if (tok.type === "code") return <code key={i}>{tok.value}</code>;
    return <React.Fragment key={i}>{tok.value}</React.Fragment>;
  });
}

export function RichArticle({ content }: { content: string }) {
  const blocks = parseArticleBody(content);

  return (
    <div className="article-body">
      {blocks.map((block, idx) => {
        if (block.type === "h2") return <h2 key={idx}>{renderInline(block.tokens)}</h2>;
        if (block.type === "h3") return <h3 key={idx}>{renderInline(block.tokens)}</h3>;
        if (block.type === "ul") {
          return (
            <ul key={idx}>
              {block.items.map((item, j) => (
                <li key={j}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }
        return <p key={idx}>{renderInline(block.tokens)}</p>;
      })}
    </div>
  );
}
