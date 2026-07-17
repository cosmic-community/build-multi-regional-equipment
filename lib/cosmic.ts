import { createBucketClient } from '@cosmicjs/sdk'
import type {
  Product,
  Solution,
  CaseStudy,
  CompanyInfo,
  SafetyResponsibility,
  Homepage,
  SiteSettings,
  Region,
} from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export async function getHomepage(): Promise<Homepage | null> {
  try {
    const { object } = await cosmic.objects
      .findOne({ type: 'homepage' })
      .depth(1)
    return object as Homepage
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch homepage')
  }
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const { object } = await cosmic.objects
      .findOne({ type: 'site-settings' })
      .depth(1)
    return object as SiteSettings
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch site settings')
  }
}

export async function getRegions(): Promise<Region[]> {
  try {
    const { objects } = await cosmic.objects
      .find({ type: 'regions' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return objects as Region[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch regions')
  }
}

export async function getProducts(): Promise<Product[]> {
  try {
    const { objects } = await cosmic.objects
      .find({ type: 'products' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return objects as Product[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch products')
  }
}

export async function getProduct(slug: string): Promise<Product | null> {
  try {
    const { object } = await cosmic.objects
      .findOne({ type: 'products', slug })
      .depth(1)
    return object as Product
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch product')
  }
}

export async function getSolutions(): Promise<Solution[]> {
  try {
    const { objects } = await cosmic.objects
      .find({ type: 'solutions' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return objects as Solution[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch solutions')
  }
}

export async function getSolution(slug: string): Promise<Solution | null> {
  try {
    const { object } = await cosmic.objects
      .findOne({ type: 'solutions', slug })
      .depth(1)
    return object as Solution
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch solution')
  }
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  try {
    const { objects } = await cosmic.objects
      .find({ type: 'case-studies' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return objects as CaseStudy[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch case studies')
  }
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  try {
    const { object } = await cosmic.objects
      .findOne({ type: 'case-studies', slug })
      .depth(1)
    return object as CaseStudy
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch case study')
  }
}

export async function getCompanyInfo(): Promise<CompanyInfo | null> {
  try {
    const { object } = await cosmic.objects
      .findOne({ type: 'company-info' })
      .depth(1)
    return object as CompanyInfo
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch company info')
  }
}

export async function getSafety(): Promise<SafetyResponsibility | null> {
  try {
    const { object } = await cosmic.objects
      .findOne({ type: 'safety-responsibility' })
      .depth(1)
    return object as SafetyResponsibility
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch safety info')
  }
}