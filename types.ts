// Comprehensive type definitions for BB Collections Gallery

// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Category type for gallery items
export interface CategoryOption {
  key: 'painting' | 'jewel' | 'artifact' | 'timepiece';
  value: string;
}

// Gallery Item interface
export interface GalleryItem extends CosmicObject {
  type: 'gallery-items';
  metadata: {
    item_name: string;
    category: CategoryOption;
    image?: {
      url: string;
      imgix_url: string;
    };
    estimated_value?: string;
    description?: string;
    historical_significance?: string;
    creator_origin?: string;
    year?: string;
  };
}

// Leadership interface
export interface Leader extends CosmicObject {
  type: 'leadership';
  metadata: {
    full_name: string;
    title?: string;
    portrait?: {
      url: string;
      imgix_url: string;
    };
    bio?: string;
    signature_quote?: string;
    display_order?: number;
  };
}

// Creative Visionary interface
export interface CreativeVisionary extends CosmicObject {
  type: 'creative-visionaries';
  metadata: {
    full_name: string;
    title_designation?: string;
    specializations?: string;
    portrait?: {
      url: string;
      imgix_url: string;
    };
    logo_emblem?: {
      url: string;
      imgix_url: string;
    };
    philosophy_quote?: string;
    achievements?: string;
  };
}

// Review interface
export interface Review extends CosmicObject {
  type: 'reviews';
  metadata: {
    reviewer_name: string;
    title_profession?: string;
    profile_photo?: {
      url: string;
      imgix_url: string;
    };
    review_text: string;
    rating?: number;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit?: number;
  skip?: number;
}

// Type guards
export function isGalleryItem(obj: CosmicObject): obj is GalleryItem {
  return obj.type === 'gallery-items';
}

export function isLeader(obj: CosmicObject): obj is Leader {
  return obj.type === 'leadership';
}

export function isCreativeVisionary(obj: CosmicObject): obj is CreativeVisionary {
  return obj.type === 'creative-visionaries';
}

export function isReview(obj: CosmicObject): obj is Review {
  return obj.type === 'reviews';
}