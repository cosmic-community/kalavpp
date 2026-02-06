import { getOrders } from '@/lib/cosmic'
import Link from 'next/link'

export const metadata = {
  title: 'Orders — Kalavpp',
  description: 'View and track your orders.',
}

export default async function OrdersPage() {
  const orders = await getOrders()

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-emerald-100 text-emerald-800',
    cancelled: 'bg-red-100 text-red-800',
  }

  const paymentColors: Record<string, string> = {
    unpaid: 'bg-red-100 text-red-800',
    paid: 'bg-emerald-100 text-emerald-800',
    refunded: 'bg-gray-100 text-gray-800',
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-ink-900 mb-2">Orders</h1>
        <p className="text-ink-500 text-lg">Track and manage your orders.</p>
      </div>

      {orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map((order) => {
            const orderStatus = order.metadata?.order_status
            const paymentStatus = order.metadata?.payment_status
            const items = order.metadata?.order_items ?? []
            const statusKey = orderStatus?.key ?? 'pending'
            const paymentKey = paymentStatus?.key ?? 'unpaid'

            return (
              <div
                key={order.id}
                className="bg-white border border-ink-100 rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-ink-900">
                      {order.metadata?.order_number ?? order.title}
                    </h3>
                    <p className="text-sm text-ink-500">
                      {order.metadata?.customer_name} · {order.metadata?.customer_email}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[statusKey] ?? 'bg-gray-100 text-gray-800'}`}>
                      {orderStatus?.value ?? 'Pending'}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${paymentColors[paymentKey] ?? 'bg-gray-100 text-gray-800'}`}>
                      {paymentStatus?.value ?? 'Unpaid'}
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="border-t border-ink-50 pt-4">
                  <ul className="space-y-2">
                    {items.map((item, index) => (
                      <li key={index} className="flex items-center justify-between text-sm">
                        <span className="text-ink-700">
                          {item.title} × {item.quantity}
                        </span>
                        <span className="font-medium text-ink-900">
                          ${(item.unit_price * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-ink-50">
                    <div className="text-sm text-ink-500">
                      {order.metadata?.vendor && (
                        <Link
                          href={`/vendors/${order.metadata.vendor.slug}`}
                          className="text-brand-600 hover:text-brand-700"
                        >
                          Vendor: {order.metadata.vendor.metadata?.display_name ?? order.metadata.vendor.title}
                        </Link>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-ink-500">Total: </span>
                      <span className="text-lg font-bold text-ink-900">
                        ${order.metadata?.total?.toFixed(2) ?? '0.00'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-20">
          <span className="text-6xl block mb-4">📦</span>
          <h2 className="text-2xl font-bold text-ink-900 mb-2">No Orders Yet</h2>
          <p className="text-ink-500 mb-6">Start shopping to see your orders here.</p>
          <Link
            href="/products"
            className="inline-flex px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-colors"
          >
            Browse Products
          </Link>
        </div>
      )}
    </div>
  )
}