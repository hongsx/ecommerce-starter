'use client'
import React from 'react'

export default function AddToCart({ product }: any) {
  const handleBuy = async () => {
    const res = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: [{ name: product.title, price: product.price, quantity: 1, currency: product.currency?.toLowerCase() || 'cny' }] })
    })
    const data = await res.json()
    if (data.url) {
      window.location.href = data.url
    }
  }

  return (
    <div>
      <button onClick={handleBuy} className="bg-blue-600 text-white px-4 py-2 rounded">立即购买</button>
    </div>
  )
}
