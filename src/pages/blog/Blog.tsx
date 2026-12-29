import styled from "@emotion/styled";
import { useGetAllBlogEntries } from "../../api/generated/hooks/useGetAllBlogEntries";
import type { BlogEntryResponse } from "../../api/generated/types";
import { Button } from "../../shared/Button";
import Page from "../../shared/layout/Page";
import ToolBar from "../../shared/layout/ToolBar";
import { Navigation } from "../../shared/nav/Navigation";
import { ThemeToggle } from "../home/ThemeToggle";
import { BlogEditorButton } from "./BlogEditorButton";
import { BlogEntry } from "./BlogEntry";

const Feed = styled.main`
  width: min(100%, 48rem);
  margin: 0 auto;
`;

function newestFirst(entries: BlogEntryResponse[]) {
  return [...entries].sort((a, b) => Date.parse(b.creationDateTime ?? "") - Date.parse(a.creationDateTime ?? ""));
}

const Blog = () => {
  const { data, isPending, isError, refetch } = useGetAllBlogEntries({
    query: { select: newestFirst },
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
        {data?.map(entry =>
          <BlogEntry key={entry.id?.toString() ?? entry.creationDateTime} entry={entry} />
        )}
      </Feed>
    </Page>
  );
};

export default Blog;
