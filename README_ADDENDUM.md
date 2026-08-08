### 配置与运行

- 环境变量（参考 .env.example）：
  - NEXTAUTH_URL - e.g. http://localhost:3000
  - NEXTAUTH_SECRET - 随机字符串
  - DATABASE_URL - MySQL 连接字符串
  - GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET （若启用 Google 登录）
  - GITHUB_ID / GITHUB_SECRET （若启用 GitHub 登录）
  - STRIPE_SECRET_KEY - Stripe 测试密钥（sk_test_...）
  - STRIPE_WEBHOOK_SECRET - Stripe webhook secret（若使用 webhook）

- 填写环境变量后：
  1. 启动数据库（docker-compose up -d）
  2. 安装依赖：npm install
  3. 生成 Prisma 客户端：npx prisma generate
  4. 运行迁移：npx prisma migrate dev --name init
  5. 填充示例数据：npm run seed
  6. 启动开发服务器：npm run dev

### NextAuth

- 本仓库在 `app/api/auth/[...nextauth]/route.ts` 中按条件启用了 Google 和 GitHub Provider：只在对应环境变量存在时启用。
- 请在 OAuth 提供方（Google Cloud Console / GitHub OAuth Apps）中设置回调 URL 为 `${NEXTAUTH_URL}/api/auth/callback/<provider>`。

### Stripe

- Stripe Checkout 调用在 `app/api/stripe/checkout/route.ts`，示例前端按钮位于 `components/AddToCart.tsx`。
- 如果要使用 webhook，请在 Stripe 控制台创建 webhook 指向 `${YOUR_PUBLIC_URL}/api/stripe/webhook`，并把签名密钥填入 `STRIPE_WEBHOOK_SECRET`。
  - 在本地开发时可用 `stripe listen --forward-to localhost:3000/api/stripe/webhook` 来接收 webhook。

### 后续建议

- 实现订单履行逻辑（在 webhook 中根据 session 创建 Order 记录）
- 添加更完整的购物车/结账流程、管理员后台、产品图片上传与 CDN
