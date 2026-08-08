import prisma from '@/lib/prisma'

export default async function ProductsPage() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } })

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">商品列表</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {products.map((p) => (
          <div key={p.id} className="border p-4 rounded">
            <h2 className="text-lg font-semibold">{p.title}</h2>
            <p className="text-sm text-gray-600">{p.description}</p>
            <p className="mt-2 font-medium">{p.currency} {p.price}</p>
            <a className="text-blue-600 underline mt-2 block" href={`/products/${p.id}`}>查看详情</a>
          </div>
        ))}
      </div>
    </div>
  )
}
