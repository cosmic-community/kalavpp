// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type?: string;
  created_at?: string;
  modified_at?: string;
}

// Select dropdown value shape from Cosmic API
export interface SelectDropdownValue {
  key: string;
  value: string;
}

// File metafield shape
export interface CosmicFile {
  url: string;
  imgix_url: string;
}

// Social Links JSON
export interface SocialLinks {
  instagram?: string;
  twitter?: string;
  facebook?: string;
}

// Site Settings
export interface SiteSettings extends CosmicObject {
  metadata: {
    site_name: string;
    tagline?: string;
    logo?: CosmicFile;
    contact_email: string;
    currency: SelectDropdownValue;
    social_links?: SocialLinks;
    footer_text?: string;
  };
}

// Product Category
export interface ProductCategory extends CosmicObject {
  metadata: {
    name: string;
    description?: string;
    icon_emoji?: string;
    display_order?: number;
    featured_image?: CosmicFile;
  };
}

// Vendor
export interface Vendor extends CosmicObject {
  metadata: {
    display_name: string;
    bio?: string;
    avatar?: CosmicFile;
    portfolio_url?: string;
    specialties?: string[];
    commission_rate: number;
    featured?: boolean;
  };
}

// Product type literals
export type ProductTypeValue = 'Physical Art' | 'Digital Art' | 'Merchandise';
export type ProductStatusValue = 'Active' | 'Draft' | 'Archived';

// Product
export interface Product extends CosmicObject {
  metadata: {
    description?: string;
    category?: ProductCategory;
    product_type: SelectDropdownValue;
    price: number;
    compare_at_price?: number;
    stock_quantity?: number;
    sku?: string;
    featured_image?: CosmicFile;
    gallery?: CosmicFile[];
    digital_file?: CosmicFile;
    vendor?: Vendor;
    featured?: boolean;
    product_status: SelectDropdownValue;
  };
}

// Service type literals
export type ServiceTypeValue = 'Commission' | 'Professional' | 'Education';

// Service
export interface Service extends CosmicObject {
  metadata: {
    description?: string;
    service_type: SelectDropdownValue;
    price: number;
    duration?: string;
    vendor?: Vendor;
    available?: boolean;
    featured_image?: CosmicFile;
    booking_instructions?: string;
  };
}

// Order Item
export interface OrderItem {
  product_slug: string;
  title: string;
  quantity: number;
  unit_price: number;
}

// Shipping Address
export interface ShippingAddress {
  street?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
}

// Order status literals
export type OrderStatusValue = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
export type PaymentStatusValue = 'Unpaid' | 'Paid' | 'Refunded';

// Order
export interface Order extends CosmicObject {
  metadata: {
    order_number: string;
    customer_email: string;
    customer_name: string;
    order_items: OrderItem[];
    subtotal: number;
    tax?: number;
    total: number;
    order_status: SelectDropdownValue;
    payment_status: SelectDropdownValue;
    shipping_address?: ShippingAddress | null;
    vendor?: Vendor;
  };
}

// Page
export interface Page extends CosmicObject {
  metadata: {
    content?: string;
    featured_image?: CosmicFile;
    published?: boolean;
  };
}

// Cart item for client-side cart
export interface CartItem {
  id: string;
  slug: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
  type: 'product' | 'service';
}

// API response
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit?: number;
  skip?: number;
}