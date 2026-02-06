import Link from 'next/link'
import type { ProductCategory } from '@/types'

interface CategoryCardProps {
  category: ProductCategory
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const imageUrl = category.metadata?.featured_image?.imgix_url
  const emoji = category.metadata?.icon_emoji
  const description = category.metadata?.description

  return (
    <Link href={`/products?category=${category.slug}`} className="group block">
      <div className="relative rounded-xl overflow-hidden aspect-[3/2] bg-ink-100">
        {imageUrl && (
          <img
            src={`${imageUrl}?w=800&h=500&fit=crop&auto=format,compress`}
            alt={category.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            width={400}
            height={250}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-center gap-2 mb-1">
            {emoji && <span className="text-2xl">{emoji}</span>}
            <h3 className="text-xl font-bold text-white">{category.title}</h3>
          </div>
          {description && (
            <p className="text-sm text-gray-200 line-clamp-2">{description}</p>
          )}
        </div>
      </div>
    </Link>
  )
}