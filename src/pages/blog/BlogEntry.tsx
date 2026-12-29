import styled from "@emotion/styled";
import DOMPurify from "dompurify";
import { useMemo } from "react";
import type { BlogEntryResponse } from "../../api/generated/types";
import { BlogEditorButton } from "./BlogEditorButton";

const Article = styled.article`
  padding: 1.5rem 0;
  overflow-wrap: anywhere;

  & + & { border-top: 1px solid color-mix(in srgb, currentColor 20%, transparent); }
  header { display: flex; justify-content: space-between; align-items: start; gap: 1rem; }
  header > div { min-width: 0; }
  small { display: block; margin-top: 0.4rem; }
  .ql-editor { padding: 1rem 0 0; height: auto; line-height: 1.65; }
  .ql-editor a { color: inherit; text-decoration: underline; }
`;

// Keep Quill's text and background colours while stripping other styles.
const sanitizer = DOMPurify();
sanitizer.addHook("afterSanitizeAttributes", node => {
  if (node instanceof HTMLElement && node.hasAttribute("style")) {
    const { color, backgroundColor } = node.style;
    node.removeAttribute("style");
    if (color) node.style.color = color;
    if (backgroundColor) node.style.backgroundColor = backgroundColor;
  }
  for (const name of Array.from(node.classList)) {
    if (!name.startsWith("ql-")) node.classList.remove(name);
  }
});

export const BlogEntry = ({ entry }: { entry: BlogEntryResponse }) => {
  const content = useMemo(() => (
    sanitizer.sanitize(entry.content ?? "", {
      ALLOWED_TAGS: ["p", "br", "h1", "h2", "strong", "b", "em", "i", "u", "span", "ol", "ul", "li", "a", "div", "pre", "code"],
      ALLOWED_ATTR: ["class", "href", "style", "data-list"],
      ALLOW_DATA_ATTR: false,
    })
  ), [entry.content]);

  return (
    <Article>
      <header>
        <div>
          <h2>{entry.title}</h2>
          <small>
            {entry.creationUser}
            {entry.creationUser && entry.creationDateTime && " · "}
            {entry.creationDateTime && (
              <time dateTime={entry.creationDateTime}>
                {new Date(entry.creationDateTime).toLocaleDateString(undefined, { dateStyle: "long" })}
              </time>
            )}
          </small>
        </div>
        <BlogEditorButton entry={{ ...entry, content }} />
      </header>
      <div className="ql-editor" dangerouslySetInnerHTML={{ __html: content }} />
    </Article>
  );
};
