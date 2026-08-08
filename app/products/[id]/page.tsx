import prisma from '@/lib/prisma'
import AddToCart from '@/components/AddToCart'

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await prisma.product.findUnique({ where: { id: params.id } })
  if (!product) return <div>未找到该商品</div>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
      <p className="text-gray-700 mb-4">{product.description}</p>
      <p className="text-lg font-medium mb-4">{product.currency} {product.price}</p>
      <AddToCart product={product} />
    </div>
  )
}
