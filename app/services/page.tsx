import { getServices } from '@/lib/cosmic'
import ServiceCard from '@/components/ServiceCard'

export const metadata = {
  title: 'Creative Services — Kalavpp',
  description: 'Book commissions, workshops, and professional creative services from independent artists.',
}

export default async function ServicesPage() {
  const services = await getServices()
  const availableServices = services.filter((s) => s.metadata?.available)
  const unavailableServices = services.filter((s) => !s.metadata?.available)

  // Group by service type
  const commissions = availableServices.filter(
    (s) => s.metadata?.service_type?.key === 'commission'
  )
  const education = availableServices.filter(
    (s) => s.metadata?.service_type?.key === 'education'
  )
  const professional = availableServices.filter(
    (s) => s.metadata?.service_type?.key === 'professional'
  )

  const sections = [
    { title: '🎨 Commissions', items: commissions },
    { title: '📚 Education & Workshops', items: education },
    { title: '💼 Professional Services', items: professional },
  ].filter((section) => section.items.length > 0)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-ink-900 mb-2">Creative Services</h1>
        <p className="text-ink-500 text-lg">
          Book custom commissions, workshops, and professional art services directly from our artists.
        </p>
      </div>

      {sections.length > 0 ? (
        <div className="space-y-12">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-2xl font-bold text-ink-900 mb-6">{section.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {section.items.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <span className="text-6xl block mb-4">🛎️</span>
          <h2 className="text-2xl font-bold text-ink-900 mb-2">Services Coming Soon</h2>
          <p className="text-ink-500">Our artists are preparing their service offerings.</p>
        </div>
      )}

      {unavailableServices.length > 0 && (
        <div className="mt-16">
          <h2 className="text-xl font-bold text-ink-400 mb-6">Currently Unavailable</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 opacity-60">
            {unavailableServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}