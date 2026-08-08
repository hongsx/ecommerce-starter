import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">欢迎 — 电商平台示例</h2>
      <p className="mb-4">已启用多语言（zh / en），集成 NextAuth（身份）和 Stripe（支付）的基础骨架。</p>

      <div className="space-x-2">
        <Link href="/products" className="text-blue-600 underline">查看商品列表</Link>
        <Link href="/api/auth/signin" className="text-blue-600 underline">登录 / 注册</Link>
      </div>
    </div>
  )
}
