// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProductBySlug } from '@/lib/cosmic'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import AddToCartButton from '@/components/AddToCartButton'

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const imageUrl = product.metadata?.featured_image?.imgix_url
  const gallery = product.metadata?.gallery ?? []
  const price = product.metadata?.price ?? 0
  const comparePrice = product.metadata?.compare_at_price
  const productType = product.metadata?.product_type?.value ?? 'Physical Art'
  const description = product.metadata?.description
  const vendor = product.metadata?.vendor
  const stock = product.metadata?.stock_quantity ?? 0
  const sku = product.metadata?.sku

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-ink-400">
          <li><Link href="/" className="hover:text-ink-900">Home</Link></li>
          <li>/</li>
          <li><Link href="/products" className="hover:text-ink-900">Products</Link></li>
          <li>/</li>
          <li className="text-ink-900 font-medium truncate">{product.title}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square rounded-xl overflow-hidden bg-ink-50">
            {imageUrl ? (
              <img
                src={`${imageUrl}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={product.title}
                className="w-full h-full object-cover"
                width={600}
                height={600}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-ink-300 text-6xl">
                🖼️
              </div>
            )}
          </div>
          {gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-2">
              {gallery.map((img, i) => (
                <div key={i} className="aspect-square rounded-lg overflow-hidden bg-ink-50">
                  <img
                    src={`${img.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                    alt={`${product.title} gallery ${i + 1}`}
                    className="w-full h-full object-cover"
                    width={150}
                    height={150}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <span className="text-sm font-medium text-brand-600 mb-2 inline-block">{productType}</span>
          <h1 className="text-3xl font-bold text-ink-900 mb-4">{product.title}</h1>

          {vendor && (
            <Link
              href={`/vendors/${vendor.slug}`}
              className="flex items-center gap-2 mb-4 group"
            >
              {vendor.metadata?.avatar?.imgix_url && (
                <img
                  src={`${vendor.metadata.avatar.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                  alt={vendor.metadata?.display_name ?? vendor.title}
                  className="w-8 h-8 rounded-full object-cover"
                  width={32}
                  height={32}
                />
              )}
              <span className="text-sm text-ink-500 group-hover:text-brand-600 transition-colors">
                by {vendor.metadata?.display_name ?? vendor.title}
              </span>
            </Link>
          )}

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-ink-900">${price.toFixed(2)}</span>
            {comparePrice && comparePrice > price && (
              <span className="text-xl text-ink-400 line-through">${comparePrice.toFixed(2)}</span>
            )}
          </div>

          <div className="flex items-center gap-4 mb-6 text-sm text-ink-500">
            {sku && <span>SKU: {sku}</span>}
            {productType === 'Physical Art' && (
              <span>{stock > 0 ? `${stock} in stock` : 'Out of stock'}</span>
            )}
            {productType === 'Digital Art' && <span>Instant download</span>}
          </div>

          <AddToCartButton
            item={{
              id: product.id,
              slug: product.slug,
              title: product.title,
              price,
              quantity: 1,
              image: imageUrl ? `${imageUrl}?w=200&h=200&fit=crop&auto=format,compress` : undefined,
              type: 'product',
            }}
          />

          {description && (
            <div className="mt-8 pt-8 border-t border-ink-100">
              <MarkdownRenderer content={description} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}