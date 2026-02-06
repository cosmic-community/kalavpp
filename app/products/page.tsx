import { getProducts, getProductCategories } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'

export const metadata = {
  title: 'Products — Kalavpp',
  description: 'Browse original art, digital downloads, and merchandise from independent artists.',
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const params = await searchParams
  const [products, categories] = await Promise.all([
    getProducts(),
    getProductCategories(),
  ])

  const activeProducts = products.filter(
    (p) => p.metadata?.product_status?.key === 'active'
  )

  const filteredProducts = params.category
    ? activeProducts.filter(
        (p) => p.metadata?.category?.slug === params.category
      )
    : activeProducts

  const activeCategory = params.category ?? null

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-ink-900 mb-2">Products</h1>
        <p className="text-ink-500 text-lg">
          Discover original art, digital downloads, and artist-made merchandise.
        </p>
      </div>

      {/* Category Filter */}
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <Link
            href="/products"
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              !activeCategory
                ? 'bg-ink-900 text-white'
                : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
            }`}
          >
            All
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat.slug
                  ? 'bg-ink-900 text-white'
                  : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
              }`}
            >
              {cat.metadata?.icon_emoji && <span className="mr-1">{cat.metadata.icon_emoji}</span>}
              {cat.title}
            </Link>
          ))}
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <span className="text-6xl block mb-4">🖼️</span>
          <h2 className="text-2xl font-bold text-ink-900 mb-2">No Products Yet</h2>
          <p className="text-ink-500 mb-6">
            {activeCategory
              ? 'No products found in this category. Try another category!'
              : 'Products will be available soon. Check out our services in the meantime!'}
          </p>
          <Link
            href="/services"
            className="inline-flex px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-colors"
          >
            Browse Services
          </Link>
        </div>
      )}
    </div>
  )
}