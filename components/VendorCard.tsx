import Link from 'next/link'
import type { Vendor } from '@/types'

interface VendorCardProps {
  vendor: Vendor
  variant?: 'light' | 'dark'
}

export default function VendorCard({ vendor, variant = 'light' }: VendorCardProps) {
  const avatarUrl = vendor.metadata?.avatar?.imgix_url
  const displayName = vendor.metadata?.display_name ?? vendor.title
  const specialties = vendor.metadata?.specialties ?? []
  const portfolioUrl = vendor.metadata?.portfolio_url

  const isDark = variant === 'dark'

  return (
    <Link href={`/vendors/${vendor.slug}`} className="group block">
      <div className={`rounded-xl p-6 ${isDark ? 'bg-white/5 hover:bg-white/10 border border-white/10' : 'bg-white border border-ink-100 hover:shadow-lg'} transition-all duration-300`}>
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full overflow-hidden bg-ink-200 flex-shrink-0">
            {avatarUrl ? (
              <img
                src={`${avatarUrl}?w=120&h=120&fit=crop&auto=format,compress`}
                alt={displayName}
                className="w-full h-full object-cover"
                width={56}
                height={56}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-ink-400 text-xl font-bold">
                {displayName.charAt(0)}
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className={`text-lg font-semibold mb-1 ${isDark ? 'text-white group-hover:text-brand-300' : 'text-ink-900 group-hover:text-brand-600'} transition-colors`}>
              {displayName}
            </h3>
            {specialties.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {specialties.slice(0, 3).map((spec, index) => (
                  <span
                    key={index}
                    className={`text-xs px-2 py-0.5 rounded-full ${isDark ? 'bg-white/10 text-gray-300' : 'bg-ink-100 text-ink-600'}`}
                  >
                    {spec}
                  </span>
                ))}
                {specialties.length > 3 && (
                  <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-ink-400'}`}>
                    +{specialties.length - 3} more
                  </span>
                )}
              </div>
            )}
            {portfolioUrl && (
              <p className={`text-xs mt-2 ${isDark ? 'text-gray-400' : 'text-ink-400'}`}>
                Portfolio ↗
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}