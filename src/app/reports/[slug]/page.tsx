'use client'

import { notFound } from 'next/navigation'
import { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import rehypeRaw from 'rehype-raw'
import Link from 'next/link'
import 'highlight.js/styles/github-dark.css'

interface ReportData {
  slug: string
  title: string
  date: string
  game: string
  version: string
  summary: string
  tags: string[]
  content: string
}

export default function ReportPage({ params }: { params: { slug: string } }) {
  const [report, setReport] = useState<ReportData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    async function fetchReport() {
      try {
        const res = await fetch(`/api/reports/${params.slug}/`)
        if (res.ok) {
          const data = await res.json()
          setReport(data)
        } else {
          setError(true)
        }
      } catch (error) {
        setError(true)
      } finally {
        setLoading(false)
      }
    }
    fetchReport()
  }, [params.slug])

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">📄</div>
          <div className="text-gray-600">加载中...</div>
        </div>
      </main>
    )
  }

  if (error || !report) {
    notFound()
  }
  
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* 头部导航 */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-10">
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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 返回按钮 */}
        <Link 
          href="/reports" 
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-8"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          返回报告列表
        </Link>

        {/* 报告头部 */}
        <article className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-8">
            <h1 className="text-4xl font-bold mb-4">{report.title}</h1>
            
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {report.date}
              </div>
              
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                {report.game}
              </div>
              
              {report.version && (
                <div className="px-3 py-1 bg-white/20 rounded-full">
                  {report.version}
                </div>
              )}
            </div>
            
            {report.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {report.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="px-3 py-1 bg-white/20 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          
          {report.summary && (
            <div className="p-6 bg-blue-50 border-b">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">摘要</h3>
              <p className="text-gray-700">{report.summary}</p>
            </div>
          )}
        </article>

        {/* 报告内容 */}
        <article className="bg-white rounded-lg shadow-md p-8">
          <div className="markdown-content prose prose-lg max-w-none">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight, rehypeRaw]}
              components={{
                // 自定义图片渲染，支持本地图片
                img: ({ node, ...props }) => {
                  const src = props.src || ''
                  // 如果是相对路径，添加 /reports/ 前缀
                  const imgSrc = src.startsWith('http') || src.startsWith('/') 
                    ? src 
                    : `/reports/${src}`
                  return (
                    <img 
                      {...props} 
                      src={imgSrc} 
                      alt={props.alt || ''} 
                      className="rounded-lg shadow-md"
                    />
                  )
                },
              }}
            >
              {report.content}
            </ReactMarkdown>
          </div>
        </article>

        {/* 底部导航 */}
        <div className="flex justify-between items-center mt-8">
          <Link 
            href="/reports" 
            className="inline-flex items-center text-primary-600 hover:text-primary-700"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            返回报告列表
          </Link>
          
          <div className="text-sm text-gray-500">
            最后更新: {report.date}
          </div>
        </div>
      </div>
    </main>
  )
}
