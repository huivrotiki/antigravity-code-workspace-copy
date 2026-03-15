/** Frontend Work type — consumed by Gallery, GalleryItem, ImageViewer */
export interface Work {
  id: string;
  src: string;
  srcHires: string;
  title: string;
  idx: string;
  series: string;
  visible: boolean;
  year: string;
  medium: string;
  dimensions: string;
  bentoClass: string;
  sortOrder: number;
}

export interface Colors {
  bg: string;
  fg: string;
  accent: string;
  orb: string;
}

export interface Settings {
  artistName: string;
  subtitle: string;
  aboutHeading: string;
  aboutText: string;
  instagramUrl: string;
  colors: Colors;
  noise: number;
  theme: 'dark' | 'light' | 'custom';
}
