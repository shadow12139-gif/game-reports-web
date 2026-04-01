import Link from 'next/link'

export default function AboutPage() {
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
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                数据图表
              </Link>
              <Link 
                href="/about" 
                className="text-primary-600 font-medium"
              >
                关于
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">关于本平台</h1>
          
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">🎯 平台简介</h2>
            <p className="text-gray-700 mb-6">
              这是一个专业的游戏竞品分析报告平台，提供游戏版本分析、市场表现对比、
              玩家舆情分析等深度报告。我们致力于帮助游戏从业者洞察市场趋势，
              制定精准策略。
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">📊 数据来源</h2>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Databrain 数据平台 - 官方市场数据</li>
              <li>App Annie / Sensor Tower - 应用市场数据</li>
              <li>社交媒体平台 - 玩家舆情数据</li>
              <li>官方公告和新闻 - 版本更新信息</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">🔍 分析框架</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">📈 市场表现</h3>
                <p className="text-sm text-gray-600">
                  收入数据、榜单排名、用户增长等多维度分析
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">👥 玩家舆情</h3>
                <p className="text-sm text-gray-600">
                  社交媒体讨论、玩家反馈、舆情趋势分析
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">🎮 版本内容</h3>
                <p className="text-sm text-gray-600">
                  新角色、新活动、新玩法等内容更新追踪
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">💡 综合评价</h3>
                <p className="text-sm text-gray-600">
                  横向对比、纵向分析、未来预测等综合判断
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">🛠️ 技术栈</h2>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>Next.js 14 - React 框架</li>
              <li>TypeScript - 类型安全</li>
              <li>Tailwind CSS - 样式框架</li>
              <li>React Markdown - Markdown 渲染</li>
              <li>ECharts - 数据可视化</li>
              <li>Vercel - 部署平台</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">📧 联系我们</h2>
            <p className="text-gray-700 mb-6">
              如有合作需求或问题反馈，欢迎通过以下方式联系：
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>企业微信机器人</li>
              <li>GitHub Issues</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">📝 更新日志</h2>
            <div className="border-l-4 border-primary-500 pl-4 mb-6">
              <div className="mb-4">
                <div className="font-semibold text-gray-900">v1.0.0 - 2026-03-31</div>
                <p className="text-sm text-gray-600">平台正式上线，支持报告展示和数据可视化</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
