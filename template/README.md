# {{PROJECT_NAME}}

全栈 Sui dApp 脚手架：Next.js 前端 + API 后端 + Move 合约。

## 项目结构

```
{{PROJECT_NAME}}/
├── contracts/          # Sui Move 智能合约
│   └── counter/        # 示例计数器模块
├── web/                # Next.js 15 前端 + API Routes
│   ├── app/            # 页面与 /api 后端接口
│   ├── contracts/      # 链上配置与查询（TypeScript）
│   ├── hooks/          # 交易 Hook
│   └── utils/          # 工具与 sui-query 解码器
└── package.json        # 根脚本（统一 dev / build / contract:*）
```

## 快速开始

### 1. 安装依赖

```bash
npm install --prefix web
```

### 2. 配置环境变量

```bash
cp web/env.example web/.env
```

编辑 `web/.env`，填入网络与 Package ID（部署合约后填写）。

### 3. 构建与测试合约

```bash
# 需要已安装 Sui CLI: https://docs.sui.io/guides/developer/getting-started/sui-install
npm run contract:build
npm run contract:test
```

### 4. 发布合约到 testnet

```bash
cd contracts/counter
sui client publish --gas-budget 100000000
```

将返回的 Package ID 写入 `web/.env` 中的 `TESTNET_PACKAGE_ID`。

### 5. 启动前端

```bash
npm run dev
```

访问 http://localhost:3000

## 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动 Next.js 开发服务器 |
| `npm run build` | 构建前端 |
| `npm run contract:build` | 编译 Move 合约 |
| `npm run contract:test` | 运行 Move 单元测试 |

## 技术栈

- **前端**: Next.js 15, React 18, Tailwind CSS, shadcn/ui
- **链交互**: @mysten/sui, @mysten/dapp-kit, @mysten/enoki
- **后端**: Next.js API Routes（赞助交易等）
- **合约**: Sui Move (2024 edition)
