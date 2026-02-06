import { createBucketClient } from '@cosmicjs/sdk'
import type {
  SiteSettings,
  ProductCategory,
  Product,
  Service,
  Vendor,
  Order,
  Page,
} from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

// Site Settings (singleton)
export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const response = await cosmic.objects
      .find({ type: 'site-settings' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
      .limit(1)
    const objects = response.objects as SiteSettings[]
    return objects[0] ?? null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch site settings')
  }
}

// Product Categories
export async function getProductCategories(): Promise<ProductCategory[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'product-categories' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    const categories = response.objects as ProductCategory[]
    return categories.sort((a, b) => {
      const orderA = a.metadata?.display_order ?? 99
      const orderB = b.metadata?.display_order ?? 99
      return orderA - orderB
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch product categories')
  }
}

// Products
export async function getProducts(): Promise<Product[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'products' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Product[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch products')
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'products',
      slug,
    }).props(['id', 'title', 'slug', 'metadata']).depth(1)
    return response.object as Product
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch product')
  }
}

// Services
export async function getServices(): Promise<Service[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'services' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Service[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch services')
  }
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'services',
      slug,
    }).props(['id', 'title', 'slug', 'metadata']).depth(1)
    return response.object as Service
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch service')
  }
}

// Vendors
export async function getVendors(): Promise<Vendor[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'vendors' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Vendor[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch vendors')
  }
}

export async function getVendorBySlug(slug: string): Promise<Vendor | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'vendors',
      slug,
    }).props(['id', 'title', 'slug', 'metadata']).depth(1)
    return response.object as Vendor
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch vendor')
  }
}

// Orders
export async function getOrders(): Promise<Order[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'orders' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Order[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch orders')
  }
}

// Pages
export async function getPages(): Promise<Page[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'pages' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Page[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch pages')
  }
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'pages',
      slug,
    }).props(['id', 'title', 'slug', 'metadata']).depth(1)
    return response.object as Page
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch page')
  }
}