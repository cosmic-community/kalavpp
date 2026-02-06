// app/vendors/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getVendorBySlug, getProducts, getServices } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'
import ServiceCard from '@/components/ServiceCard'
import MarkdownRenderer from '@/components/MarkdownRenderer'

export default async function VendorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const vendor = await getVendorBySlug(slug)

  if (!vendor) {
    notFound()
  }

  const [allProducts, allServices] = await Promise.all([
    getProducts(),
    getServices(),
  ])

  const vendorProducts = allProducts.filter(
    (p) => p.metadata?.vendor?.slug === vendor.slug && p.metadata?.product_status?.key === 'active'
  )
  const vendorServices = allServices.filter(
    (s) => s.metadata?.vendor?.slug === vendor.slug
  )

  const displayName = vendor.metadata?.display_name ?? vendor.title
  const avatarUrl = vendor.metadata?.avatar?.imgix_url
  const bio = vendor.metadata?.bio
  const specialties = vendor.metadata?.specialties ?? []
  const portfolioUrl = vendor.metadata?.portfolio_url

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-ink-400">
          <li><Link href="/" className="hover:text-ink-900">Home</Link></li>
          <li>/</li>
          <li><Link href="/vendors" className="hover:text-ink-900">Artists</Link></li>
          <li>/</li>
          <li className="text-ink-900 font-medium truncate">{displayName}</li>
        </ol>
      </nav>

      {/* Profile Header */}
      <div className="bg-ink-50 rounded-2xl p-8 mb-10">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-ink-200 flex-shrink-0">
            {avatarUrl ? (
              <img
                src={`${avatarUrl}?w=200&h=200&fit=crop&auto=format,compress`}
                alt={displayName}
                className="w-full h-full object-cover"
                width={96}
                height={96}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-ink-400 text-3xl font-bold">
                {displayName.charAt(0)}
              </div>
            )}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-ink-900 mb-2">{displayName}</h1>
            {specialties.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {specialties.map((spec, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-white border border-ink-200 rounded-full text-sm text-ink-600"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            )}
            {portfolioUrl && (
              <a
                href={portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-brand-600 hover:text-brand-700 text-sm font-medium"
              >
                Visit Portfolio ↗
              </a>
            )}
          </div>
        </div>

        {bio && (
          <div className="mt-6 pt-6 border-t border-ink-200">
            <MarkdownRenderer content={bio} />
          </div>
        )}
      </div>

      {/* Vendor Products */}
      {vendorProducts.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-ink-900 mb-6">Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {vendorProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}

      {/* Vendor Services */}
      {vendorServices.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-ink-900 mb-6">Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {vendorServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      )}

      {vendorProducts.length === 0 && vendorServices.length === 0 && (
        <div className="text-center py-12 text-ink-400">
          <p className="text-lg">This artist hasn&apos;t listed any products or services yet.</p>
        </div>
      )}
    </div>
  )
}