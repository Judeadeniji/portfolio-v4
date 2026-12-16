/**
 * Documentary photography for the pages that would otherwise be all text.
 *
 * Swiss pages are not text-only: Müller-Brockmann's posters set type against
 * objective photography on the same grid. These frames follow that rule —
 * placed on grid tracks, square corners, no border, mono caption — and,
 * like every image on the site, they are rendered black and white so the
 * photography sits inside the canvas/foreground palette.
 *
 * A plate must match its subject: a hotel scene for the booking platform,
 * marked papers for the grading platform, server racks for the bare-metal
 * deployment post. Where a project has a real product screenshot, that
 * screenshot is used instead and the plate only stands in when there is
 * none.
 */
const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=2000&auto=format&fit=crop`;

export interface SwissImage {
  src: string;
  alt: string;
  caption: string;
  credit?: string;
  /** Crop for the plate. "natural" shows the whole frame uncropped at
      every width — for generated plates like code screenshots, where a
      cover-crop would cut the content off on narrow viewports. */
  ratio?: "wide" | "standard" | "natural";
  /** Intrinsic size, when it differs from the photographic default. */
  width?: number;
  height?: number;
}

export const IMAGES: Record<string, SwissImage> = {
  /* Halftone engraving of a craftsman ruling a grid — signal bars, a
     square, an arrow and numerals already printed on his page. The
     glyph system's own origin picture; replaces the towers facade stock
     photograph in the hero. Shown whole (natural): a cover-crop would
     cut either the craftsman's head or the glyphs on the table. */
  craftsman: {
    src: "/images/craftsman-grid.jpg",
    alt: "Halftone engraving of a craftsman in a beret ruling a grid on a drawing table, signal bars, a square, an arrow and numerals printed on the page, a printing press and a domed skyline behind him",
    caption: "the working grid — drawn by hand, glyph by glyph",
    credit: "engraving · generated",
    ratio: "natural",
    width: 630,
    height: 630,
  },
  tiledBuilding: {
    src: unsplash("photo-1487958449943-2429e8be8625"),
    alt: "Angular white-tiled building with a gridded glass facade",
    caption: "tiled facade — geometry as structure",
    credit: "photo · unsplash",
  },
  hotel: {
    src: unsplash("photo-1564501049412-61c2a3083791"),
    alt: "Hotel building and its swimming pool at dusk",
    caption: "the stay — booking, arrival, departure",
    credit: "photo · unsplash",
  },
  study: {
    src: unsplash("photo-1454165804606-c3d57bc86b40"),
    alt: "Hands marking handwritten work on paper beside laptops",
    caption: "the review — work submitted, work returned",
    credit: "photo · unsplash",
  },
  code: {
    src: unsplash("photo-1498050108023-c5249f4df085"),
    alt: "Laptop showing source code on a bright desk",
    caption: "the working surface",
    credit: "photo · unsplash",
  },
  servers: {
    src: unsplash("photo-1484557052118-f32bd25b45b5"),
    alt: "Rows of bare-metal server units with mesh fronts and cabling",
    caption: "bare metal — managed above, machine below",
    credit: "photo · unsplash",
  },
  /* Generated once and committed as an asset: a minimal Go program using
     goroutines and a channel. It is the Go article's only honest plate —
     a photograph of a computer would say nothing about goroutines. */
  goroutineCode: {
    src: "/images/go-goroutine-code.png",
    alt: "Go code: a worker function ranging over a channel, started twice with the go keyword in main",
    caption: "go worker(jobs) — a goroutine is a stack, not a thread",
    /* 4:3 generated plate, shown whole: a cover-crop would cut code off. */
    ratio: "natural",
    width: 1600,
    height: 1200,
  },
  /* Companion-guide covers: geometric diagrams rather than photographs,
     because each guide is about a system you can count or measure. */
  faviconGuide: {
    src: "/images/blog/favicon-that-survives-16px/cover.png",
    alt: "The F. favicon mark at 128 units beside the same mark rendered as a true 16 by 16 pixel grid",
    caption: "the mark at 128 units and at true 16px — the tab size is the test",
    ratio: "natural",
    width: 1600,
    height: 1600,
  },
  paletteGuide: {
    src: "/images/blog/one-hue-opacity-palette/cover.png",
    alt: "Five tonal bars stepping from full ink to a pale surface tone on a measured grid",
    caption: "one hue, five steps: the hierarchy is opacity, not a second colour",
    ratio: "natural",
    width: 1600,
    height: 1600,
  },
  dotMatrixGuide: {
    src: "/images/blog/3x5-dot-matrix-font/cover.png",
    alt: "Two 3 by 5 dot matrices side by side with the single centre cell that separates M from N outlined",
    caption: "M and N differ by one centre dot; the outlined cell is the collision",
    ratio: "natural",
    width: 1600,
    height: 1600,
  },
};

/** Photographic plate for a project that has no product screenshot. */
export function projectPlate(slug: string): SwissImage | undefined {
  if (slug === "golodge") return IMAGES.hotel;
  if (slug === "testgraders") return IMAGES.study;
  return undefined;
}

/**
 * Cover plate for an article — not every post needs one. A plate is only
 * assigned where the image says something the title does not: the Go
 * article gets the goroutine code figure, the deployment post gets the
 * bare-metal servers. Posts whose MDX already opens with a screenshot
 * (go-ytm, the contractor piece) get none, and neither do purely personal
 * pieces where a stock photograph would only decorate, not explain.
 */
export function postPlate(postId: string): SwissImage | undefined {
  switch (postId) {
    case "why-does-go-feel-effortless":
      return IMAGES.goroutineCode;
    case "dual-binary-deployment-stack":
      return IMAGES.servers;
    case "favicon-that-survives-16px":
      return IMAGES.faviconGuide;
    case "one-hue-opacity-palette":
      return IMAGES.paletteGuide;
    case "3x5-dot-matrix-font":
      return IMAGES.dotMatrixGuide;
    default:
      return undefined;
  }
}
