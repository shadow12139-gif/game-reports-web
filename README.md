# 🎮 游戏竞品分析报告平台

一个专业的游戏竞品分析报告展示平台，支持Markdown报告展示、数据可视化和交互式分析。

## ✨ 功能特性

- 📊 **报告展示** - 支持Markdown格式的报告展示和HTML渲染
- 📈 **数据可视化** - 集成ECharts图表库，支持交互式数据展示
- 🔍 **搜索筛选** - 按游戏、版本、标签等维度筛选报告
- 📱 **响应式设计** - 完美适配桌面和移动设备
- 🚀 **快速部署** - 支持Vercel一键部署，可配置自定义域名

## 🏃 快速开始

### 1. 安装依赖

```bash
cd game-reports-web
npm install
```

### 2. 添加报告

将Markdown报告文件放入 `public/reports/` 目录：

```bash
public/reports/
  ├── wuthering-waves-3.1-analysis.md
  ├── wuthering-waves-3.0-analysis.md
  └── ...
```

**报告元数据格式**：

```markdown
---
title: 报告标题
date: 2026-03-27
game: 游戏名称
version: 版本号
summary: 报告摘要（用于列表展示）
tags:
  - 标签1
  - 标签2
---

# 报告正文内容
...
```

### 3. 添加图表

将图表文件（PNG/JPG/SVG）放入 `public/charts/` 目录：

```bash
public/charts/
  ├── character_revenue_complete.png
  ├── ios_ranking_comparison.png
  └── ...
```

### 4. 本地预览

```bash
npm run dev
```

访问 http://localhost:3000 查看效果

### 5. 构建生产版本

```bash
npm run build
```

构建后的静态文件在 `out/` 目录

## 🚀 部署到Vercel

### 方法1：通过Vercel CLI

```bash
# 安装Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
vercel
```

### 方法2：通过GitHub自动部署

1. 将代码推送到GitHub仓库
2. 访问 [vercel.com](https://vercel.com)
3. 导入GitHub仓库
4. Vercel会自动检测Next.js项目并部署

### 方法3：配置自定义域名

部署完成后：

1. 进入Vercel项目设置
2. 选择 "Domains"
3. 添加你的自定义域名（如 `reports.yourdomain.com`）
4. 按照提示配置DNS记录
5. 等待SSL证书自动配置

## 📁 项目结构

```
game-reports-web/
├── public/
│   ├── reports/          # Markdown报告文件
│   ├── charts/           # 图表文件
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── page.tsx      # 首页
│   │   ├── reports/      # 报告页面
│   │   │   ├── page.tsx  # 报告列表
│   │   │   └── [slug]/   # 报告详情
│   │   ├── charts/       # 图表页面
│   │   └── about/        # 关于页面
│   └── styles/
├── package.json
├── next.config.js
└── README.md
```

## 🛠️ 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **Markdown**: react-markdown + remark-gfm
- **图表**: ECharts
- **部署**: Vercel

## 📝 如何添加新报告

1. 创建Markdown文件：

```bash
touch public/reports/new-report.md
```

2. 添加元数据和内容：

```markdown
---
title: 新报告标题
date: 2026-03-31
game: 游戏名称
version: 1.0版本
summary: 报告摘要
tags:
  - 分析
  - 数据
---

# 报告内容

这里是报告正文...
```

3. 重新构建：

```bash
npm run build
```

4. 部署更新：

```bash
vercel --prod
```

## 🎨 自定义样式

修改 `src/app/globals.css` 中的样式：

```css
.markdown-content h1 {
  @apply text-4xl font-bold mb-6 mt-8 text-gray-900;
}

.markdown-content h2 {
  @apply text-3xl font-bold mb-4 mt-6 text-gray-800;
}
```

## 🔗 在报告中引用图表

在Markdown报告中直接引用图表：

```markdown
![角色收入对比](/charts/character_revenue_complete.png)

![iOS畅销榜排名](/charts/ios_ranking_comparison.png)
```

## 📊 数据可视化

可以在报告详情页面添加交互式图表：

```tsx
import ReactECharts from 'echarts-for-react'

<ReactECharts
  option={{
    title: { text: '收入对比' },
    xAxis: { type: 'category', data: ['1.1', '1.2', '1.3'] },
    yAxis: { type: 'value' },
    series: [{ type: 'bar', data: [30, 9, 12] }]
  }}
/>
```

## ⚙️ 配置

### next.config.js

```js
const nextConfig = {
  output: 'export',      // 静态导出
  images: {
    unoptimized: true,   // 静态导出需要禁用图片优化
  },
  trailingSlash: true,   // URL尾部斜杠
}
```

## 📧 反馈与建议

如有问题或建议，请通过企业微信机器人或GitHub Issues反馈。

## 📄 许可证

MIT License

---

Powered by Next.js & Vercel
