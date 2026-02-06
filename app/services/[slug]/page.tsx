// app/services/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getServiceBySlug } from '@/lib/cosmic'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import AddToCartButton from '@/components/AddToCartButton'

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  const imageUrl = service.metadata?.featured_image?.imgix_url
  const price = service.metadata?.price ?? 0
  const duration = service.metadata?.duration
  const serviceType = service.metadata?.service_type?.value ?? 'Commission'
  const description = service.metadata?.description
  const bookingInstructions = service.metadata?.booking_instructions
  const vendor = service.metadata?.vendor
  const available = service.metadata?.available

  const badgeMap: Record<string, string> = {
    Commission: 'badge-commission',
    Education: 'badge-education',
    Professional: 'badge-professional',
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-ink-400">
          <li><Link href="/" className="hover:text-ink-900">Home</Link></li>
          <li>/</li>
          <li><Link href="/services" className="hover:text-ink-900">Services</Link></li>
          <li>/</li>
          <li className="text-ink-900 font-medium truncate">{service.title}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {imageUrl && (
            <div className="aspect-video rounded-xl overflow-hidden bg-ink-50 mb-8">
              <img
                src={`${imageUrl}?w=1200&h=600&fit=crop&auto=format,compress`}
                alt={service.title}
                className="w-full h-full object-cover"
                width={800}
                height={400}
              />
            </div>
          )}

          <div className="mb-4 flex items-center gap-3">
            <span className={`text-sm font-semibold px-3 py-1 rounded-full ${badgeMap[serviceType] ?? 'bg-gray-100 text-gray-800'}`}>
              {serviceType}
            </span>
            {!available && (
              <span className="text-sm font-medium text-red-600 bg-red-50 px-3 py-1 rounded-full">
                Currently Unavailable
              </span>
            )}
          </div>

          <h1 className="text-3xl font-bold text-ink-900 mb-6">{service.title}</h1>

          {description && <MarkdownRenderer content={description} />}

          {bookingInstructions && (
            <div className="mt-10 p-6 bg-brand-50 rounded-xl border border-brand-200">
              <MarkdownRenderer content={bookingInstructions} />
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white rounded-xl border border-ink-100 p-6 space-y-5">
            <div>
              <span className="text-3xl font-bold text-ink-900">${price.toFixed(2)}</span>
              {duration && (
                <p className="text-sm text-ink-500 mt-1">{duration}</p>
              )}
            </div>

            {vendor && (
              <Link
                href={`/vendors/${vendor.slug}`}
                className="flex items-center gap-3 p-3 bg-ink-50 rounded-lg group"
              >
                {vendor.metadata?.avatar?.imgix_url && (
                  <img
                    src={`${vendor.metadata.avatar.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                    alt={vendor.metadata?.display_name ?? vendor.title}
                    className="w-10 h-10 rounded-full object-cover"
                    width={40}
                    height={40}
                  />
                )}
                <div>
                  <p className="text-sm font-medium text-ink-900 group-hover:text-brand-600 transition-colors">
                    {vendor.metadata?.display_name ?? vendor.title}
                  </p>
                  <p className="text-xs text-ink-400">View Profile →</p>
                </div>
              </Link>
            )}

            {available && (
              <AddToCartButton
                item={{
                  id: service.id,
                  slug: service.slug,
                  title: service.title,
                  price,
                  quantity: 1,
                  image: imageUrl ? `${imageUrl}?w=200&h=200&fit=crop&auto=format,compress` : undefined,
                  type: 'service',
                }}
              />
            )}

            {!available && (
              <div className="text-center py-3 bg-ink-100 rounded-lg text-ink-500 text-sm font-medium">
                Currently Unavailable
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}