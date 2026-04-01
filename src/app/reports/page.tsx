'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

interface ReportMeta {
  slug: string
  title: string
  date: string
  game: string
  version: string
  summary: string
  tags: string[]
}

export default function ReportsPage() {
  const [reports, setReports] = useState<ReportMeta[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedGame, setSelectedGame] = useState<string | null>(null)

  useEffect(() => {
    async function fetchReports() {
      try {
        const res = await fetch('/api/reports/')
        if (res.ok) {
          const data = await res.json()
          setReports(data.map((r: any) => ({
            ...r,
            tags: Array.isArray(r.tags) ? r.tags : []
          })))
        } else {
          console.error('API response not ok:', res.status, res.statusText)
        }
      } catch (error) {
        console.error('Failed to fetch reports:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchReports()
  }, [])

  // 按游戏分组
  const groupedReports = reports.reduce((acc, report) => {
    const game = report.game
    if (!acc[game]) {
      acc[game] = []
    }
    acc[game].push(report)
    return acc
  }, {} as Record<string, ReportMeta[]>)

  const games = Object.keys(groupedReports)
  
  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">📚</div>
          <div className="text-gray-600">加载中...</div>
        </div>
      </main>
    )
  }
  
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* 头部导航 */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-primary-600">
                🎮 游戏竞品分析平台
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/reports" 
                className="text-primary-600 font-medium"
              >
                所有报告
              </Link>
              <Link 
                href="/charts" 
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                数据图表
              </Link>
              <Link 
                href="/about" 
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                关于
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">所有报告</h1>
        
        {reports.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📭</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">暂无报告</h2>
            <p className="text-gray-600">
              请将Markdown报告文件放入 <code className="bg-gray-100 px-2 py-1 rounded">public/reports/</code> 目录
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(groupedReports).map(([game, gameReports]) => (
              <div key={game}>
                <div className="flex items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">{game}</h2>
                  <span className="ml-3 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                    {gameReports.length} 个报告
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gameReports.map((report) => (
                    <Link 
                      key={report.slug}
                      href={`/reports/${report.slug}`}
                      className="bg-white border rounded-lg p-6 hover:shadow-lg transition-all hover:border-primary-300"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                          {report.title}
                        </h3>
                      </div>
                      
                      {report.version && (
                        <div className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm mb-3">
                          {report.version}
                        </div>
                      )}
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {report.summary}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {report.tags.slice(0, 3).map((tag) => (
                          <span 
                            key={tag}
                            className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="text-sm text-gray-500">
                        {report.date}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
