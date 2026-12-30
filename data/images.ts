/** A real photograph or screenshot stored in /public. */
export type PortfolioImage = {
  /** Path under /public. Match the filename's case exactly. */
  src: string;
  alt: string;
  caption?: string;
  /** CSS object-position, used where a thumbnail crops the photo. */
  objectPosition?: string;
  credit?: string;
  /** Upright photos are shown whole in the event slideshows. */
  tall?: boolean;
  /** Set to false to hide the image everywhere. */
  published?: boolean;
  /** Original pixel size. Only needed for screenshots shown uncropped. */
  width?: number;
  height?: number;
};
