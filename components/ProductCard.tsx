'use client'

import Link from 'next/link'
import type { Product } from '@/types'
import { useCart } from '@/components/CartProvider'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const imageUrl = product.metadata?.featured_image?.imgix_url
  const price = product.metadata?.price ?? 0
  const comparePrice = product.metadata?.compare_at_price
  const productType = product.metadata?.product_type?.value ?? 'Physical Art'
  const vendorName = product.metadata?.vendor?.metadata?.display_name ?? product.metadata?.vendor?.title
  const stock = product.metadata?.stock_quantity ?? 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id: product.id,
      slug: product.slug,
      title: product.title,
      price,
      quantity: 1,
      image: imageUrl ? `${imageUrl}?w=200&h=200&fit=crop&auto=format,compress` : undefined,
      type: 'product',
    })
  }

  const typeColorMap: Record<string, string> = {
    'Physical Art': 'bg-amber-100 text-amber-800',
    'Digital Art': 'bg-sky-100 text-sky-800',
    'Merchandise': 'bg-pink-100 text-pink-800',
  }

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="bg-white rounded-xl border border-ink-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
        <div className="aspect-square relative bg-ink-50 overflow-hidden">
          {imageUrl ? (
            <img
              src={`${imageUrl}?w=600&h=600&fit=crop&auto=format,compress`}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              width={300}
              height={300}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-ink-300">
              <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" strokeWidth={0.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
              </svg>
            </div>
          )}
          {comparePrice && comparePrice > price && (
            <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
              SALE
            </span>
          )}
          <span className={`absolute top-3 right-3 text-xs font-medium px-2 py-1 rounded-md ${typeColorMap[productType] ?? 'bg-gray-100 text-gray-800'}`}>
            {productType}
          </span>
        </div>
        <div className="p-4">
          {vendorName && (
            <p className="text-xs text-ink-400 font-medium mb-1">{vendorName}</p>
          )}
          <h3 className="text-sm font-semibold text-ink-900 line-clamp-2 mb-2 group-hover:text-brand-600 transition-colors">
            {product.title}
          </h3>
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-ink-900">${price.toFixed(2)}</span>
              {comparePrice && comparePrice > price && (
                <span className="text-sm text-ink-400 line-through">${comparePrice.toFixed(2)}</span>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              disabled={stock === 0 && productType === 'Physical Art'}
              className="p-2 bg-brand-500 hover:bg-brand-600 disabled:bg-ink-200 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
              aria-label="Add to cart"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}