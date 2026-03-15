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
  theme: 'dark' | 'light';
}

/** Raw DB row types (snake_case) */
export interface DbWork {
  id: string;
  image: string;
  image_preview?: string;
  image_hires?: string;
  title: string;
  sort_order: number;
  series: string;
  visible: boolean;
  year?: string;
  medium?: string;
  dimensions?: string;
  bento_modifier?: string;
  updated_at?: string;
}

export interface DbSettings {
  id: number;
  artist_name: string;
  subtitle: string;
  about_heading: string;
  about_text: string;
  instagram_url: string;
  colors: Colors;
  noise: number;
  theme?: string;
  updated_at?: string;
}
