// middleware.ts
import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const userAgent = request.headers.get('user-agent') || ''

  const isMobile = /Android|iPhone|iPad|iPod/i.test(userAgent)
  const url = request.nextUrl.clone()

  if (url.pathname === '/') {
    url.pathname = isMobile ? '/mobile' : '/real-content'
    return NextResponse.rewrite(url)
  }

  return NextResponse.next()
}

// Sadece ana sayfa (/) isteğinde çalışsın
export const config = {
  matcher: ['/'],
}
