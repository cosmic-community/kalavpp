import Link from 'next/link'
import { getSiteSettings, getProductCategories, getProducts, getServices, getVendors } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'
import ServiceCard from '@/components/ServiceCard'
import VendorCard from '@/components/VendorCard'
import CategoryCard from '@/components/CategoryCard'

export default async function HomePage() {
  const [settings, categories, products, services, vendors] = await Promise.all([
    getSiteSettings(),
    getProductCategories(),
    getProducts(),
    getServices(),
    getVendors(),
  ])

  const siteName = settings?.metadata?.site_name ?? 'Kalavpp'
  const tagline = settings?.metadata?.tagline ?? 'Art, Craft & Creative Services Marketplace'
  const logoUrl = settings?.metadata?.logo?.imgix_url

  const featuredVendors = vendors.filter(v => v.metadata?.featured)
  const activeProducts = products.filter(p => p.metadata?.product_status?.key === 'active')
  const availableServices = services.filter(s => s.metadata?.available)

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-ink-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          {logoUrl && (
            <img
              src={`${logoUrl}?w=1920&h=800&fit=crop&auto=format,compress`}
              alt=""
              className="w-full h-full object-cover"
              width={1920}
              height={800}
            />
          )}
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
            {siteName}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mb-8">
            {tagline}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-colors"
            >
              Browse Art & Products
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg border border-white/20 transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-ink-900">Shop by Category</h2>
            <Link href="/products" className="text-brand-600 hover:text-brand-700 font-medium">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>
      )}

      {/* Products */}
      {activeProducts.length > 0 && (
        <section className="bg-ink-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-ink-900">Latest Products</h2>
              <Link href="/products" className="text-brand-600 hover:text-brand-700 font-medium">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {activeProducts.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {activeProducts.length === 0 && (
              <div className="text-center py-12 text-ink-400">
                <p className="text-lg">Products coming soon! Check back later.</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* No Products Placeholder */}
      {activeProducts.length === 0 && (
        <section className="bg-ink-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="py-16">
              <span className="text-6xl mb-4 block">🖼️</span>
              <h2 className="text-3xl font-bold text-ink-900 mb-4">Products Coming Soon</h2>
              <p className="text-ink-500 text-lg max-w-md mx-auto">
                Our artists are preparing their collections. Browse our creative services in the meantime!
              </p>
              <Link
                href="/services"
                className="inline-flex items-center mt-6 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-colors"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Services */}
      {availableServices.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-ink-900">Creative Services</h2>
            <Link href="/services" className="text-brand-600 hover:text-brand-700 font-medium">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {availableServices.slice(0, 4).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Artists */}
      {featuredVendors.length > 0 && (
        <section className="bg-ink-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold">Featured Artists</h2>
              <Link href="/vendors" className="text-brand-300 hover:text-brand-200 font-medium">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredVendors.map((vendor) => (
                <VendorCard key={vendor.id} vendor={vendor} variant="dark" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-ink-900 mb-4">
          Ready to discover unique art?
        </h2>
        <p className="text-ink-500 text-lg max-w-xl mx-auto mb-8">
          Every purchase supports an independent artist directly. Browse our catalog or commission a custom piece today.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/products"
            className="px-8 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-colors"
          >
            Shop Now
          </Link>
          <Link
            href="/vendors"
            className="px-8 py-3 bg-ink-100 hover:bg-ink-200 text-ink-900 font-semibold rounded-lg transition-colors"
          >
            Meet Our Artists
          </Link>
        </div>
      </section>
    </div>
  )
}