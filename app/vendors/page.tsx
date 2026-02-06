import { getVendors } from '@/lib/cosmic'
import VendorCard from '@/components/VendorCard'

export const metadata = {
  title: 'Our Artists — Kalavpp',
  description: 'Meet the independent artists and creators behind Kalavpp.',
}

export default async function VendorsPage() {
  const vendors = await getVendors()

  const featuredVendors = vendors.filter((v) => v.metadata?.featured)
  const otherVendors = vendors.filter((v) => !v.metadata?.featured)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-ink-900 mb-2">Our Artists</h1>
        <p className="text-ink-500 text-lg">
          Meet the talented independent creators behind Kalavpp.
        </p>
      </div>

      {featuredVendors.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-ink-900 mb-6">⭐ Featured Artists</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredVendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        </div>
      )}

      {otherVendors.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-ink-900 mb-6">All Artists</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherVendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        </div>
      )}

      {vendors.length === 0 && (
        <div className="text-center py-20">
          <span className="text-6xl block mb-4">👤</span>
          <h2 className="text-2xl font-bold text-ink-900 mb-2">Artists Coming Soon</h2>
          <p className="text-ink-500">We&apos;re onboarding talented artists. Stay tuned!</p>
        </div>
      )}
    </div>
  )
}