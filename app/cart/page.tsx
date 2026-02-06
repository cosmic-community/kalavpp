'use client'

import Link from 'next/link'
import { useCart } from '@/components/CartProvider'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart()

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-ink-900 mb-8">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <svg className="w-20 h-20 mx-auto text-ink-200 mb-6" fill="none" viewBox="0 0 24 24" strokeWidth={0.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
          </svg>
          <h2 className="text-2xl font-bold text-ink-900 mb-2">Your cart is empty</h2>
          <p className="text-ink-500 mb-6">Discover unique art and services from independent artists.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/products" className="px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-colors">
              Browse Products
            </Link>
            <Link href="/services" className="px-6 py-3 bg-ink-100 hover:bg-ink-200 text-ink-900 font-semibold rounded-lg transition-colors">
              Browse Services
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Cart Items */}
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 bg-white border border-ink-100 rounded-xl"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                    width={80}
                    height={80}
                  />
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-ink-900 truncate">{item.title}</h3>
                  <p className="text-sm text-ink-500">
                    ${item.price.toFixed(2)} × {item.quantity}
                  </p>
                  <span className="text-xs text-ink-400 uppercase">{item.type}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 flex items-center justify-center bg-ink-100 hover:bg-ink-200 rounded-lg text-ink-600 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center bg-ink-100 hover:bg-ink-200 rounded-lg text-ink-600 transition-colors"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <span className="font-bold text-ink-900 w-24 text-right">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
                <button
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-ink-400 hover:text-red-500 transition-colors"
                  aria-label="Remove item"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-ink-50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-semibold text-ink-900">Subtotal</span>
              <span className="text-2xl font-bold text-ink-900">${total.toFixed(2)}</span>
            </div>
            <p className="text-sm text-ink-500 mb-6">
              Taxes and shipping calculated at checkout.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex-1 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-colors">
                Proceed to Checkout
              </button>
              <button
                onClick={clearCart}
                className="py-3 px-6 bg-white border border-ink-200 hover:bg-ink-100 text-ink-600 font-medium rounded-lg transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}