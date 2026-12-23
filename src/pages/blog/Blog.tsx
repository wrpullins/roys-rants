import styled from "@emotion/styled";
import DOMPurify from "dompurify";
import { useGetAllBlogEntries } from "../../api/generated/hooks/useGetAllBlogEntries";
import type { BlogEntryResponse } from "../../api/generated/types";
import { Button } from "../../shared/Button";
import Page from "../../shared/layout/Page";
import ToolBar from "../../shared/layout/ToolBar";
import { Navigation } from "../../shared/nav/Navigation";
import { ThemeToggle } from "../home/ThemeToggle";
import { BlogEditorButton } from "./BlogEditorButton";

const Feed = styled.main`
  width: min(100%, 48rem);
  margin: 0 auto;
  overflow-wrap: anywhere;

  article { padding: 1.5rem 0; }
  article + article { border-top: 1px solid color-mix(in srgb, currentColor 20%, transparent); }
  header { display: flex; justify-content: space-between; align-items: start; gap: 1rem; }
  header > div { min-width: 0; }
  small { display: block; margin-top: 0.4rem; }
  .ql-editor { padding: 1rem 0 0; height: auto; line-height: 1.65; }
  .ql-editor a { color: inherit; text-decoration: underline; }
`;

// Keep Quill's text colours without allowing arbitrary layout or background styles.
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

function prepareEntries(entries: BlogEntryResponse[]) {
  return entries.map(entry => ({
    ...entry,
    content: sanitizer.sanitize(entry.content ?? "", {
      ALLOWED_TAGS: ["p", "br", "h1", "h2", "strong", "b", "em", "i", "u", "span", "ol", "ul", "li", "a", "div", "pre", "code"],
      ALLOWED_ATTR: ["class", "href", "style", "data-list"],
      ALLOW_DATA_ATTR: false,
    }),
  })).sort((a, b) => Date.parse(b.creationDateTime ?? "") - Date.parse(a.creationDateTime ?? ""));
}

const Blog = () => {
  const { data, isPending, isError, refetch } = useGetAllBlogEntries({
    query: { select: prepareEntries },
  });

  return (
    <Page>
      <ToolBar>
        <Navigation active="blog" />
        <BlogEditorButton />
        <ThemeToggle />
      </ToolBar>
      <Feed>
        <h1>Blog</h1>
        {isPending && <p role="status">Loading blog entries…</p>}
        {isError && (
          <div role="alert">
            <p>Could not load blog entries.</p>
            <Button onClick={() => void refetch()}>Try again</Button>
          </div>
        )}
        {data?.length === 0 && <p>No blog entries yet.</p>}
        {data?.map(entry => (
          <article key={entry.id?.toString() ?? entry.creationDateTime}>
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
              <BlogEditorButton entry={entry} />
            </header>
            <div className="ql-editor" dangerouslySetInnerHTML={{ __html: entry.content }} />
          </article>
        ))}
      </Feed>
    </Page>
  );
};

export default Blog;
