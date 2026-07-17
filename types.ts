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

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface Region extends CosmicObject {
  type: 'regions';
  metadata: {
    region_name?: string;
    country_code?: string;
    default_language?: string;
    available_languages?: string[] | string;
    contact_phone?: string;
    business_hours?: string;
    brochure_enabled?: boolean;
  };
}

export interface Spec {
  label?: string;
  value?: string;
}

export interface Faq {
  question?: string;
  answer?: string;
}

export interface Product extends CosmicObject {
  type: 'products';
  metadata: {
    product_name?: string;
    category?: string;
    short_description?: string;
    description?: string;
    featured_image?: CosmicImage;
    gallery?: CosmicImage[];
    specifications?: Spec[];
    features?: string[];
    faqs?: Faq[];
    related_products?: Product[];
    safety_products?: Product[];
    related_solutions?: Solution[];
    related_case_studies?: CaseStudy[];
  };
}

export interface Solution extends CosmicObject {
  type: 'solutions';
  metadata: {
    solution_name?: string;
    short_description?: string;
    description?: string;
    featured_image?: CosmicImage;
    gallery?: CosmicImage[];
    industries_served?: string[];
    related_products?: Product[];
    related_case_studies?: CaseStudy[];
  };
}

export interface TimelineItem {
  date?: string;
  title?: string;
  description?: string;
}

export interface CaseStudy extends CosmicObject {
  type: 'case-studies';
  metadata: {
    case_study_title?: string;
    category?: string;
    region?: string;
    summary?: string;
    content?: string;
    featured_image?: CosmicImage;
    gallery?: CosmicImage[];
    timeline?: TimelineItem[];
    related_products?: Product[];
    related_solutions?: Solution[];
    related_case_studies?: CaseStudy[];
  };
}

export interface BranchLocation {
  name?: string;
  address?: string;
  phone?: string;
  country?: string;
}

export interface Statistic {
  label?: string;
  value?: string;
}

export interface Award {
  title?: string;
  year?: string;
  description?: string;
}

export interface CompanyInfo extends CosmicObject {
  type: 'company-info';
  metadata: {
    overview?: string;
    hero_image?: CosmicImage;
    branch_locations?: BranchLocation[];
    business_statistics?: Statistic[];
    awards?: Award[];
  };
}

export interface SafetyValue {
  title?: string;
  description?: string;
}

export interface Metric {
  label?: string;
  value?: string;
}

export interface SafetyResponsibility extends CosmicObject {
  type: 'safety-responsibility';
  metadata: {
    overview?: string;
    hero_image?: CosmicImage;
    safety_values?: SafetyValue[];
    training_info?: string;
    metrics?: Metric[];
    performance?: string;
    safety_equipment?: Product[];
    related_case_studies?: CaseStudy[];
  };
}

export interface Homepage extends CosmicObject {
  type: 'homepage';
  metadata: {
    hero_headline?: string;
    hero_subheadline?: string;
    hero_cta_label?: string;
    hero_cta_link?: string;
    hero_image?: CosmicImage;
    whats_new_products?: Product[];
    featured_solutions?: Solution[];
    featured_products?: Product[];
    featured_case_studies?: CaseStudy[];
  };
}

export interface NavItem {
  label?: string;
  link?: string;
}

export interface DownloadItem {
  label?: string;
  url?: string;
  type?: string;
}

export interface SocialLink {
  platform?: string;
  url?: string;
}

export interface SiteSettings extends CosmicObject {
  type: 'site-settings';
  metadata: {
    logo?: CosmicImage;
    contact_phone?: string;
    primary_navigation?: NavItem[];
    footer_links?: NavItem[];
    download_center?: DownloadItem[];
    social_links?: SocialLink[];
    career_redirect_url?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}