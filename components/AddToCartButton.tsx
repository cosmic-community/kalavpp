'use client'

import { useState } from 'react'
import { useCart } from '@/components/CartProvider'
import type { CartItem } from '@/types'

interface AddToCartButtonProps {
  item: CartItem
}

export default function AddToCartButton({ item }: AddToCartButtonProps) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(item)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <button
      onClick={handleAdd}
      className={`w-full py-3 px-6 font-semibold rounded-lg transition-all duration-200 ${
        added
          ? 'bg-emerald-500 text-white'
          : 'bg-brand-500 hover:bg-brand-600 text-white'
      }`}
    >
      {added ? '✓ Added to Cart' : 'Add to Cart'}
    </button>
  )
}