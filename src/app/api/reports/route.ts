import { NextResponse } from 'next/server'
import { readdirSync, readFileSync } from 'fs'
import { join } from 'path'
import matter from 'gray-matter'

interface ReportMeta {
  slug: string
  title: string
  date: string
  game: string
  version: string
  summary: string
}

export async function GET() {
  try {
    const reportsDir = join(process.cwd(), 'public', 'reports')
    const files = readdirSync(reportsDir).filter(file => file.endsWith('.md'))
    
    const reports: ReportMeta[] = files.map(file => {
      const filePath = join(reportsDir, file)
      const fileContent = readFileSync(filePath, 'utf-8')
      const { data } = matter(fileContent)
      
      return {
        slug: file.replace('.md', ''),
        title: data.title || file.replace('.md', ''),
        date: typeof data.date === 'object' && data.date instanceof Date 
          ? data.date.toISOString().split('T')[0] 
          : data.date || '',
        game: data.game || '未知游戏',
        version: data.version || '',
        summary: data.summary || '',
      }
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    
    return NextResponse.json(reports)
  } catch (error) {
    console.error('Error fetching reports:', error)
    return NextResponse.json([], { status: 200 })
  }
}

