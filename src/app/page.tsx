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
}

export default function Home() {
  const [reports, setReports] = useState<ReportMeta[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchReports() {
      try {
        const res = await fetch('/api/reports/')
        if (res.ok) {
          const data = await res.json()
          setReports(data)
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
  
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* 头部导航 */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary-600">
                🎮 游戏竞品分析平台
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/reports" 
                className="text-gray-600 hover:text-primary-600 transition-colors"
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
        {/* 欢迎区域 */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            游戏市场数据分析平台
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            提供游戏版本分析、市场表现对比、玩家舆情分析等深度报告，
            助您洞察市场趋势，制定精准策略。
          </p>
        </div>

        {/* 功能特性 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">数据分析</h3>
            <p className="text-gray-600">
              收入对比、榜单排名、用户增长等多维度数据分析
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">📈</div>
            <h3 className="text-xl font-semibold mb-2">可视化图表</h3>
            <p className="text-gray-600">
              交互式图表展示，直观呈现数据趋势和对比结果
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">深度报告</h3>
            <p className="text-gray-600">
              专业分析团队撰写的深度市场洞察报告
            </p>
          </div>
        </div>

        {/* 最新报告 */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-900">最新报告</h3>
            <Link 
              href="/reports" 
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              查看全部 →
            </Link>
          </div>
          
          {reports.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg">暂无报告</p>
              <p className="text-sm mt-2">请将报告文件放入 public/reports/ 目录</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reports.slice(0, 4).map((report) => (
                <Link 
                  key={report.slug}
                  href={`/reports/${report.slug}`}
                  className="border rounded-lg p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">
                      {report.title}
                    </h4>
                    <span className="text-sm text-gray-500">
                      {report.version}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {report.summary}
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <span className="mr-4">{report.game}</span>
                    <span>{report.date}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* 统计数据 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg">
            <div className="text-3xl font-bold mb-1">{reports.length}</div>
            <div className="text-blue-100">分析报告</div>
          </div>
          
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg">
            <div className="text-3xl font-bold mb-1">10+</div>
            <div className="text-green-100">数据图表</div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg">
            <div className="text-3xl font-bold mb-1">3</div>
            <div className="text-purple-100">游戏项目</div>
          </div>
          
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-lg">
            <div className="text-3xl font-bold mb-1">实时</div>
            <div className="text-orange-100">数据更新</div>
          </div>
        </div>
      </div>

      {/* 页脚 */}
      <footer className="bg-gray-900 text-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400 mb-2">
              © 2026 游戏竞品分析平台. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Powered by Next.js & Vercel
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
