import Link from 'next/link'
import type { Service } from '@/types'

interface ServiceCardProps {
  service: Service
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const imageUrl = service.metadata?.featured_image?.imgix_url
  const price = service.metadata?.price ?? 0
  const duration = service.metadata?.duration
  const serviceType = service.metadata?.service_type?.value ?? 'Commission'
  const vendorName = service.metadata?.vendor?.metadata?.display_name ?? service.metadata?.vendor?.title
  const vendorAvatar = service.metadata?.vendor?.metadata?.avatar?.imgix_url
  const available = service.metadata?.available

  const badgeMap: Record<string, string> = {
    Commission: 'badge-commission',
    Education: 'badge-education',
    Professional: 'badge-professional',
  }

  return (
    <Link href={`/services/${service.slug}`} className="group block">
      <div className="bg-white rounded-xl border border-ink-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col sm:flex-row">
        {imageUrl && (
          <div className="sm:w-48 sm:flex-shrink-0 aspect-video sm:aspect-auto bg-ink-50 overflow-hidden">
            <img
              src={`${imageUrl}?w=400&h=300&fit=crop&auto=format,compress`}
              alt={service.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              width={200}
              height={150}
            />
          </div>
        )}
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${badgeMap[serviceType] ?? 'bg-gray-100 text-gray-800'}`}>
              {serviceType}
            </span>
            {!available && (
              <span className="text-xs font-medium text-red-600">Unavailable</span>
            )}
          </div>
          <h3 className="text-lg font-semibold text-ink-900 mb-1 group-hover:text-brand-600 transition-colors">
            {service.title}
          </h3>
          {vendorName && (
            <div className="flex items-center gap-2 mb-3">
              {vendorAvatar && (
                <img
                  src={`${vendorAvatar}?w=48&h=48&fit=crop&auto=format,compress`}
                  alt={vendorName}
                  className="w-5 h-5 rounded-full object-cover"
                  width={20}
                  height={20}
                />
              )}
              <span className="text-sm text-ink-500">{vendorName}</span>
            </div>
          )}
          <div className="mt-auto flex items-center justify-between pt-3 border-t border-ink-50">
            <div>
              <span className="text-xl font-bold text-ink-900">${price.toFixed(2)}</span>
              {duration && (
                <span className="text-sm text-ink-400 ml-2">· {duration}</span>
              )}
            </div>
            <span className="text-sm font-medium text-brand-600 group-hover:text-brand-700 transition-colors">
              Learn More →
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}