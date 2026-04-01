import { NextResponse } from 'next/server'
import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
import matter from 'gray-matter'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const filePath = join(process.cwd(), 'public', 'reports', `${slug}.md`)
    
    if (!existsSync(filePath)) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 })
    }
    
    const fileContent = readFileSync(filePath, 'utf-8')
    const { data, content } = matter(fileContent)
    
    const report = {
      slug: slug,
      title: data.title || slug,
      date: typeof data.date === 'object' && data.date instanceof Date 
        ? data.date.toISOString().split('T')[0] 
        : data.date || '',
      game: data.game || '未知游戏',
      version: data.version || '',
      summary: data.summary || '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      content,
    }
    
    return NextResponse.json(report)
  } catch (error) {
    console.error('Error loading report:', error)
    return NextResponse.json({ error: 'Failed to load report' }, { status: 500 })
  }
}

