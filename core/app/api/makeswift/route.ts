import { NextRequest, NextResponse } from 'next/server'
import { client } from '@/lib/makeswift/client'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const path = searchParams.get('path')

  if (!path) {
    return NextResponse.json({ error: 'Path parameter is required' }, { status: 400 })
  }

  try {
    const page = await client.getPageByPath(path)
    
    if (!page) {
      return NextResponse.json({ error: 'Page not found' }, { status: 404 })
    }

    return NextResponse.json(page)
  } catch (error) {
    console.error('Makeswift API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
