# Ecommerce Starter

这是一个 Next.js + Prisma + MySQL 的电商平台骨架，包含：
- 多语言支持（zh, en）
- NextAuth 身份集成（示例配置）
- Stripe 支付示例（Checkout Session）

快速开始：

1. 复制环境变量：
   cp .env.example .env
   并编辑 .env 中的值（DATABASE_URL, NEXTAUTH_SECRET, STRIPE_SECRET_KEY 等）。

2. 本地启动 MySQL（可用 docker-compose）：
   docker-compose up -d

3. 安装依赖并生成 Prisma 客户端：
   npm install
   npx prisma generate

4. 运行迁移（开发）：
   npx prisma migrate dev --name init

5. 启动开发服务器：
   npm run dev

更多说明参见仓库文件。
