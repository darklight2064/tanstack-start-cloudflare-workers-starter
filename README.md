# todo
- [ ] 把测试，整个开发流程，再弄一遍
    - [] (应该形成文档) 从测试入手，假设我现在要开发一个新功能，流程应该是什么样的？
- [ ] .agent 文件夹

# 项目目标
我的 starter, 开发新项目只需要 clone，无痛上线。
基于：[better-auth-d1-cloudflare-tanstack-start](https://github.com/chao800404/better-auth-d1-cloudflare-tanstack-start/)

- 这个主题可以参考： https://shadcn-admin.netlify.app/tasks
- pocketbase 的 admin panel 最喜欢！！！就抄这个！！


📖 **开发工作流**: [devlogs/development-workflow.md](devlogs/development-workflow.md)

# 如何使用
- antigravity 进行开发
- 用 mbp 进行开发，但 mbp 不支持最新的 wrangler，一切测试用 macmini， vscode-ssh-remote
- 初始设置: 📋 **详细步骤**: [devlogs/initial-setup.md](devlogs/initial-setup.md)

## test
📖 详见 [devlogs/development-workflow.md](devlogs/development-workflow.md#2-测试)

## Changelog

| 日期 | 变更 |
|------|------|
| 2026-01-10 | Symlink `.agent/workflows/*.md` → `~/.claude/skills/*/SKILL.md`，实现 Antigravity 与 Claude Code 双向同步 |
| 2025-12-28 | E2E 测试架构重构 — 放弃复杂的 `auth.setup.ts` 登录态保持方案，改用简单的匿名登录流程，解决持续数天的测试稳定性问题 |
| 2025-12-25 | Axiom 错误捕获改进 — patch `console.error` 捕获框架内部错误，添加 `http.user_agent` 属性 |
| 2025-12-24 | E2E 调试基础设施 — 自动注入 `X-Debug-Trace-ID`，测试失败时用 Axiom 查询精确日志 |
| 2025-12-24 | 集成 Axiom (OpenTelemetry) — 自动采集所有请求、D1 查询、KV 操作、错误日志 |


# TanStack Start + Cloudflare Workers + Better Auth Starter

A production-ready starter template for building full-stack applications with:

- ⚡️ **TanStack Start** - Full-stack React framework with file-based routing
- ☁️ **Cloudflare Workers** - Edge deployment with global performance
- 🔐 **Better Auth** - Modern authentication with session management
- 🗄️ **Drizzle ORM** + **D1** - Type-safe database with SQLite at the edge
- 🎨 **shadcn/ui** - Beautiful, accessible UI components
- 📊 **OpenTelemetry** (Axiom) - Observability and error tracking
- 🧪 **Playwright** + **Vitest** - E2E and unit testing

## Quick Start

```bash
# Clone the starter
git clone https://github.com/YOUR_USERNAME/tanstack-start-cloudflare-workers-starter.git my-app
cd my-app

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Set up Cloudflare resources (D1 database, KV namespace)
npm run setup:cloudflare

# Run migrations
npm run db:migrate:dev

# Start development server
npm run dev
```

## Project Structure

```
src/
├── auth/           # Better Auth configuration
├── components/     # Reusable UI components (shadcn/ui)
├── db/             # Drizzle schema and database config
├── features/       # Feature-based organization
│   ├── auth/       # Auth components and hooks
│   └── dashboard/  # Dashboard layout and components
├── lib/            # Utilities
├── routes/         # File-based routing
└── server/         # Server functions
```

## Development

```bash
# Development server
npm run dev

# Run tests
npm run test

# Build for production
npm run build

# Deploy to Cloudflare
npm run deploy
```

## Database

```bash
# Generate migrations after schema changes
npm run db:generate

# Apply migrations
npm run db:migrate:dev

# Open Drizzle Studio
npm run db:studio:dev
```

## Adding New Features

1. Create feature directory: `src/features/your-feature/`
2. Add components, API, types, and schemas
3. Create route: `src/routes/your-feature/index.tsx`
4. Add database schema: `src/db/your-feature.schema.ts`
5. Export schema in `src/db/schema.ts`
6. Generate and apply migrations

## Tech Stack Details

| Technology | Purpose |
|------------|---------|
| TanStack Start | Full-stack React meta-framework |
| TanStack Query | Server state management |
| TanStack Form | Form handling |
| Cloudflare Workers | Edge runtime |
| Cloudflare D1 | SQLite database |
| Cloudflare KV | Key-value storage |
| Better Auth | Authentication |
| Drizzle ORM | Database ORM |
| shadcn/ui | UI components |
| Tailwind CSS | Styling |
| Playwright | E2E testing |
| Vitest | Unit testing |
| Axiom | Observability |

## License

MIT
