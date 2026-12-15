/**
 * Documentary photography for the pages that would otherwise be all text.
 *
 * Swiss pages are not text-only: Müller-Brockmann's posters set type against
 * objective photography on the same grid. These frames follow that rule —
 * placed on grid tracks, square corners, hairline border, mono caption —
 * and are rendered monochrome (.photo-mono) so the photography sits inside
 * the canvas/foreground palette instead of importing new colours.
 *
 * Project screenshots stay in colour: they are evidence of the work itself.
 * Where a project has no screenshot, a photographic plate stands in and the
 * caption says what it is.
 */
const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=2000&auto=format&fit=crop`;

export interface SwissImage {
  src: string;
  alt: string;
  caption: string;
  credit?: string;
}

export const IMAGES: Record<string, SwissImage> = {
  towers: {
    src: unsplash("photo-1486406146926-c627a92ad1ab"),
    alt: "Low-angle view of dark glass office towers against a pale sky",
    caption: "facade study — the grid, made visible",
    credit: "photo · unsplash",
  },
  tiledBuilding: {
    src: unsplash("photo-1487958449943-2429e8be8625"),
    alt: "Angular white-tiled building with a gridded glass facade",
    caption: "tiled facade — geometry as structure",
    credit: "photo · unsplash",
  },
  hotel: {
    src: unsplash("photo-1566073771259-6a8506099945"),
    alt: "Resort lodge and pool deck at dusk",
    caption: "the stay — booking, arrival, departure",
    credit: "photo · unsplash",
  },
  study: {
    src: unsplash("photo-1522202176988-66273c2fd55f"),
    alt: "People working at a table with laptops, reviewing work together",
    caption: "the review — work submitted, work returned",
    credit: "photo · unsplash",
  },
  code: {
    src: unsplash("photo-1555066931-4365d14bab8c"),
    alt: "Source code on a screen",
    caption: "the working surface",
    credit: "photo · unsplash",
  },
  circuit: {
    src: unsplash("photo-1518770660439-4636190af475"),
    alt: "Macro photograph of a circuit board",
    caption: "below the language — the machine",
    credit: "photo · unsplash",
  },
  office: {
    src: unsplash("photo-1497366216548-37526070297c"),
    alt: "Open-plan office interior with desks and plants",
    caption: "the room where the work happens",
    credit: "photo · unsplash",
  },
};

/** Photographic plate for a project that has no product screenshot. */
export function projectPlate(slug: string): SwissImage | undefined {
  if (slug === "golodge") return IMAGES.hotel;
  if (slug === "testgraders") return IMAGES.study;
  return undefined;
}

/**
 * Cover plate for an article. Posts whose MDX already opens with a project
 * screenshot (go-ytm, the contractor piece) get none — the plate would only
 * repeat the first figure in the text.
 */
export function postPlate(postId: string): SwissImage | undefined {
  switch (postId) {
    case "why-does-go-feel-effortless":
      return IMAGES.circuit;
    case "dual-binary-deployment-stack":
      return IMAGES.code;
    case "i-am-quitting":
      return IMAGES.office;
    default:
      return undefined;
  }
}
