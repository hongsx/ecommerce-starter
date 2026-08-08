import { NextResponse } from 'next/server'
import stripe from '@/lib/stripe'

export async function POST(req: Request) {
  const { items } = await req.json()

  const line_items = (items || []).map((it: any) => ({
    price_data: {
      currency: it.currency || 'cny',
      product_data: {
        name: it.name,
      },
      unit_amount: Math.round(it.price * 100),
    },
    quantity: it.quantity || 1,
  }))

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items,
    mode: 'payment',
    success_url: `${process.env.NEXTAUTH_URL}/success`,
    cancel_url: `${process.env.NEXTAUTH_URL}/cancel`,
  })

  return NextResponse.json({ url: session.url })
}
