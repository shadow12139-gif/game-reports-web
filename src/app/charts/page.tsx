'use client'

import Link from 'next/link'
import Image from 'next/image'
import { readdirSync } from 'fs'
import { join } from 'path'
import { useState } from 'react'

// 图表配置
const chartCategories = [
  {
    name: '版本收入对比',
    description: '各版本收入数据对比',
    charts: [
      { id: 'version_revenue', name: '版本收入对比柱状图', file: 'version_revenue_comparison.png' },
    ]
  },
  {
    name: '角色收入分析',
    description: '角色收入数据对比',
    charts: [
      { id: 'character_revenue', name: '角色收入对比图', file: 'character_revenue_complete.png' },
    ]
  },
  {
    name: 'iOS畅销榜排名',
    description: '各地区iOS畅销榜排名趋势',
    charts: [
      { id: 'ios_ranking_cn', name: '中国iOS畅销榜排名', file: 'rank_comparison_中国iOS.png' },
      { id: 'ios_ranking_jp', name: '日本iOS畅销榜排名', file: 'rank_comparison_日本iOS.png' },
      { id: 'ios_ranking_us', name: '美国iOS畅销榜排名', file: 'rank_comparison_美国iOS.png' },
      { id: 'ios_ranking_kr', name: '韩国iOS畅销榜排名', file: 'rank_comparison_韩国iOS.png' },
    ]
  },
  {
    name: '分区域收入占比',
    description: '各区域收入分布情况',
    charts: [
      { id: 'region_pie', name: '分区域收入占比饼图', file: 'region_revenue_pie.png' },
    ]
  },
]

export default function ChartsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  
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
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                所有报告
              </Link>
              <Link 
                href="/charts" 
                className="text-primary-600 font-medium"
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
        <h1 className="text-4xl font-bold text-gray-900 mb-8">数据图表</h1>
        
        {/* 分类标签 */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full transition-colors ${
              selectedCategory === null
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            全部
          </button>
          {chartCategories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`px-4 py-2 rounded-full transition-colors ${
                selectedCategory === category.name
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* 图表展示 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {chartCategories
            .filter(cat => selectedCategory === null || cat.name === selectedCategory)
            .map((category) => (
              category.charts.map((chart) => (
                <div 
                  key={chart.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="p-4 border-b">
                    <h3 className="text-lg font-semibold text-gray-900">{chart.name}</h3>
                    <p className="text-sm text-gray-600">{category.description}</p>
                  </div>
                  
                  <div className="p-4">
                    <div className="relative w-full" style={{ height: '400px' }}>
                      <img
                        src={`/charts/${chart.file}`}
                        alt={chart.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gray-50 border-t">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">{category.name}</span>
                      <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                        查看详情 →
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ))}
        </div>
      </div>
    </main>
  )
}
