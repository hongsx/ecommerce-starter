import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const SUPPORTED = ['en', 'zh-CN', 'fr'];
const DEFAULT = 'zh-CN';

function pickLocale(accept) {
  if (!accept) return DEFAULT;
  const langs = accept.split(',').map(l => l.split(';')[0].trim());
  for (const l of langs) {
    if (SUPPORTED.includes(l)) return l;
    const prefix = l.split('-')[0];
    const found = SUPPORTED.find(s => s.startsWith(prefix));
    if (found) return found;
  }
  return DEFAULT;
}

export function middleware(req) {
  const url = req.nextUrl.clone();
  const pathname = url.pathname;

  if (SUPPORTED.some(l => pathname.startsWith(`/${l}`))) {
    return NextResponse.next();
  }

  const cookieLocale = req.cookies.get('NEXT_LOCALE')?.value;
  if (cookieLocale && SUPPORTED.includes(cookieLocale)) {
    url.pathname = `/${cookieLocale}${pathname}`;
    return NextResponse.redirect(url);
  }

  const accept = req.headers.get('accept-language');
  const locale = pickLocale(accept);
  url.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
