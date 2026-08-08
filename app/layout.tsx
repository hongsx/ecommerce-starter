import './styles/globals.css'
import LocaleSwitcher from '../components/LocaleSwitcher'

export const metadata = {
  title: '电商平台 / Ecommerce Starter',
  description: 'A starter e-commerce platform with i18n, NextAuth and Stripe integration.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh">
      <body>
        <header className="border-b p-4">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-lg font-bold">电商平台</h1>
            <LocaleSwitcher />
          </div>
        </header>
        <main className="container mx-auto p-4">{children}</main>
      </body>
    </html>
  )
}
