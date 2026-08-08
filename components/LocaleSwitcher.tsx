'use client'

import Link from 'next/link'

export default function LocaleSwitcher() {
  return (
    <nav>
      <Link href="/" locale="zh" className="mr-2">中文</Link>
      <Link href="/" locale="en">English</Link>
    </nav>
  )
}
