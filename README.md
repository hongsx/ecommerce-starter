# ecommerce-starter — i18n starter

已在分支 `feat/i18n-starter` 添加基础国际化样板文件：

包含的文件：
- next.config.js — Next.js i18n 配置
- middleware.ts — Edge middleware：基于 Accept-Language 与 cookie 自动重定向到子路径 locale
- locales/en/common.json, locales/zh-CN/common.json — 示例翻译文件
- pages/api/products/[slug].ts — 示例产品 API（返回本地化字段，含示例数据点）
- lib/format.ts — 价格格式化工具，使用 Intl
- schema/products.sql — PostgreSQL products 表样例（JSONB 存储翻译字段）

如何使用（本地运行）：
1. 在仓库根目录安装依赖：
   npm install next react react-dom
2. 启动开发服务器：
   npm run dev

后续建议：
- 选择 i18n 库（next-i18next 或 next-intl）并在 pages/_app 或 app/layout 中集成
- 替换 API 中的占位 DB 函数为真实 DB 查询（Prisma/TypeORM/pg）
- 配置 CI 自动翻译或连接 TMS（Lokalise/ Phrase）
- 创建 Pull Request 将 `feat/i18n-starter` 分支合并到默认分支

如果你希望，我可以：
- 为你创建一个 Pull Request（描述包含如何运行与合并步骤）；
- 或者再添加更多示例页面（商品页、语言切换组件、hreflang 生成）
