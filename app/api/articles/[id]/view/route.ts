import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

const BACKEND = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
const VIEW_TTL_SECONDS = 60 * 60 * 24

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const cookieName = `va_${id}`
  const cookieStore = await cookies()

  if (cookieStore.has(cookieName)) {
    return NextResponse.json({ skipped: true })
  }

  try {
    const res = await fetch(`${BACKEND}/api/articles/${id}/view`, {
      method: 'POST',
    })
    const data = await res.json()
    if (res.ok) {
      cookieStore.set(cookieName, '1', {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: VIEW_TTL_SECONDS,
      })
    }
    return NextResponse.json(data, { status: res.status })
  } catch {
    return NextResponse.json({ error: 'Backend unavailable' }, { status: 502 })
  }
}
