export type Locale = 'en' | 'ar';

/** A string available in both languages. */
export type Localized<T = string> = { en: T; ar: T };

export type ProjectCategory =
  | 'web'
  | 'erp'
  | 'pos'
  | 'ecommerce'
  | 'mobile'
  | 'automation'
  | 'other';

export type ProjectVisibility = 'public' | 'private' | 'concept';
export type ProjectStatus = 'live' | 'in-progress' | 'completed' | 'concept';
export type CoverType = 'screenshot' | 'typographic';
export type Device = 'desktop' | 'mobile';

export interface GalleryImage {
  /** Path under /public, e.g. /images/projects/tawsil/home.webp */
  src: string;
  alt: Localized;
  device: Device;
  /** The capture already includes its own phone frame: show it as-is, without our CSS frame. */
  framed?: boolean;
  width: number;
  height: number;
}

/**
 * Case study content for one locale. Every field is optional: an empty or missing
 * field is simply not rendered on the project page (no placeholder text).
 */
export interface CaseStudy {
  introduction?: string;
  overview?: string;
  problem?: string;
  solution?: string;
  features?: string[];
  architecture?: string;
  challenges?: string;
  outcome?: string;
}

export interface Project {
  id: number;
  slug: string;
  title: Localized;
  /** One or two sentences used on cards. */
  description: Localized;
  /** Primary category drives filters; extra categories make the project appear in more filters. */
  category: ProjectCategory;
  extraCategories?: ProjectCategory[];
  technologies: string[];
  /** Leave undefined when the year is not confirmed. Never guess. */
  year?: number;
  featured: boolean;
  /** Always shown as a small card on the projects grid (minor or practice work). */
  compact?: boolean;
  visibility: ProjectVisibility;
  status: ProjectStatus;
  /** Optional status detail shown next to the badge, e.g. "UI design phase". */
  statusNote?: Localized;
  coverType: CoverType;
  /** Required when coverType is 'screenshot'. */
  coverImage?: GalleryImage;
  /** CSS object-position for the cover crop (e.g. 'right top' for right-aligned Arabic sites). Default 'center top'. */
  coverFocus?: string;
  /** Short list shown on typographic covers (e.g. module names). */
  coverModules?: Localized<string[]>;
  /** Marks a placeholder that still waits for real screenshots from Tarek. */
  awaitingScreenshots?: boolean;
  gallery: GalleryImage[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudy: Localized<CaseStudy>;
}

export interface Technology {
  name: string;
  category: TechCategory;
  /** Optional, intentionally undefined for every entry until Tarek decides to show levels. */
  level?: 'familiar' | 'proficient' | 'advanced';
}

export type TechCategory =
  | 'frontend'
  | 'backend'
  | 'mobile'
  | 'databases'
  | 'apis'
  | 'devops'
  | 'design';
