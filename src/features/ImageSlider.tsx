import styled from "@emotion/styled";
import { Galleria } from "primereact/galleria";
import { useState } from "react";
import { useTheme, type Theme } from "../theme";

export type Slide = {
  src: string;
  title: string;
  description?: string;
  thumbnail?: string;
};

const Frame = styled.section<{ theme: Theme }>`
  .stage {
    background: #111;
    border-radius: 0.75rem;
    overflow: hidden;
    position: relative;
  }
  .photo {
    display: block;
    width: 100%;
    height: clamp(14rem, 56dvh, 44rem);
    object-fit: contain;
    color: white;
  }
  .arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    margin: 0;
    z-index: 1;
    width: 2.75rem;
    height: 2.75rem;
    border-radius: 50%;
    color: white;
    background: rgb(0 0 0 / 60%);
    border: 1px solid #ffffff55;
  }
  .previous { left: 0.75rem; }
  .next { right: 0.75rem; }
  .arrow:hover, .arrow:focus-visible { background: ${({ theme }) => theme.colors.primary300}; }
  .strip { padding: 0.75rem 0; background: transparent; color: inherit; }
  .thumb { display: block; width: 100%; height: 4rem; object-fit: cover; border-radius: 0.35rem; }
  .preview { padding: 0.2rem; opacity: 0.55; }
  .preview[aria-current="page"], .preview:hover, .preview:focus-within { opacity: 1; }
  .preview[aria-current="page"] img { outline: 2px solid ${({ theme }) => theme.colors.primary300}; }
  footer { overflow-wrap: anywhere; margin-top: 0.5rem; }
  small { float: right; margin-left: 1rem; }
  p { margin: 0.4rem 0; white-space: pre-wrap; }
`;

function Photo({ slide }: { slide: Slide }) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <div className="photo" role="alert">Could not display this image.</div>
    : <img className="photo" src={slide.src} alt={slide.title} onError={() => setFailed(true)} />;
}

export function ImageSlider<T extends Slide>({ slides, label, renderActions }: {
  slides: T[];
  label: string;
  renderActions?: (slide: T) => React.ReactNode;
}) {
  const { theme } = useTheme();
  const [index, setIndex] = useState(0);
  const active = Math.min(index, slides.length - 1);
  const current = slides[active];
  if (!current) return null;

  return (
    <Frame theme={theme} aria-label={label}>
      <Galleria
        value={slides}
        activeIndex={active}
        onItemChange={event => setIndex(event.index)}
        circular
        showItemNavigators={slides.length > 1}
        showThumbnails={slides.length > 1}
        numVisible={Math.min(7, slides.length)}
        responsiveOptions={[{ breakpoint: "600px", numVisible: Math.min(3, slides.length) }]}
        item={(slide: Slide) => <Photo key={slide.src} slide={slide} />}
        thumbnail={(slide: Slide) => (
          <img className="thumb" loading="lazy" src={slide.thumbnail ?? slide.src} alt={slide.title} />
        )}
        pt={{
          itemContainer: { className: "stage" },
          previousItemButton: { className: "arrow previous", "aria-label": "Previous image" },
          nextItemButton: { className: "arrow next", "aria-label": "Next image" },
          thumbnailContainer: { className: "strip" },
          thumbnailItemContent: { className: "preview" },
          previousThumbnailButton: { "aria-label": "Previous thumbnails" },
          nextThumbnailButton: { "aria-label": "Next thumbnails" },
        }}
      />
      <footer aria-live="polite" aria-atomic="true">
        <small>{active + 1} / {slides.length}</small>
        <strong>{current.title}</strong>
        {current.description && <p>{current.description}</p>}
      </footer>
      {renderActions?.(current)}
    </Frame>
  );
}

