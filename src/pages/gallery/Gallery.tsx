import styled from "@emotion/styled";
import { useGetAllGalleryImages } from "../../api/generated/hooks/useGetAllGalleryImages";
import type { GalleryImageResponse } from "../../api/generated/types";
import { ImageSlider } from "../../features/ImageSlider";
import { Button } from "../../shared/Button";
import Page from "../../shared/layout/Page";
import ToolBar from "../../shared/layout/ToolBar";
import { Navigation } from "../../shared/nav/Navigation";
import { ThemeToggle } from "../home/ThemeToggle";
import { UploadImageButton } from "./UploadImageButton";

const GalleryContent = styled.main`
  width: min(100%, 64rem);
  min-width: 0;
  margin: 0 auto;
  h1 { margin-bottom: 1rem; }
`;

function toSlides(entries: GalleryImageResponse[]) {
  return entries.flatMap(entry => entry.id == null ? [] : [{
    src: new URL(`/api/gallery/${entry.id}/data`, import.meta.env.VITE_API_URL).href,
    title: entry.title || entry.fileName || "Untitled image",
    description: entry.description,
  }]);
}

export default function Gallery() {
  const { data, isPending, isError, refetch } = useGetAllGalleryImages({
    query: { select: toSlides },
  });

  return (
    <Page>
      <ToolBar>
        <Navigation active="gallery" />
        <UploadImageButton />
        <ThemeToggle />
      </ToolBar>
      <GalleryContent>
        <h1>Gallery</h1>
        {isPending && <p role="status">Loading images…</p>}
        {isError && (
          <div role="alert">
            <p>Could not load the gallery.</p>
            <Button onClick={() => void refetch()}>Try again</Button>
          </div>
        )}
        {data?.length === 0 && <p>No images yet.</p>}
        {data && <ImageSlider slides={data} label="Gallery images" />}
      </GalleryContent>
    </Page>
  );
}
