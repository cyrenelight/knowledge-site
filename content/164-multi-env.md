# 多环境配置

> 开发、测试、生产，**配置不能写死。**

::: tip 前置知识
先看 [前端工程化](71-build.html)、[部署实战](79-deploy.html)。
:::

## 一、为什么需要多环境

| 环境 | 用途 | 接口地址 |
|---|---|---|
| development | 本地开发 | `http://localhost:3000` |
| test | 测试服 | `http://test.api.com` |
| production | 线上 | `https://api.com` |

**写死在代码里，每次发版都要改。**

## 二、.env 文件

```
.env                  所有环境共用
.env.development      开发
.env.production       生产
```

```ini
# .env.production
VITE_API_URL=https://api.example.com
VITE_APP_TITLE=学生管理系统
```

```js
const url = import.meta.env.VITE_API_URL
const isDev = import.meta.env.DEV
```

::: tip Vite 只暴露 VITE_ 开头
其他变量（比如数据库密码）**不会进前端代码**。

这是防止误泄露。
:::

## 三、不同工具的前缀

| 工具 | 前缀 |
|---|---|
| Vite | `VITE_` |
| Vue CLI | `VUE_APP_` |
| Create React App | `REACT_APP_` |
| Next.js | `NEXT_PUBLIC_` |

## 四、构建时注入

```bash
npm run dev              # 读 .env.development
npm run build            # 读 .env.production
npm run build -- --mode test   # 指定模式
```

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "build:test": "vite build --mode test"
}
```

## 五、.env 不要提交

```gitignore
.env.local
.env.*.local
```

::: danger 千万别把密钥提交
前端的环境变量**会被打包进 JS**，任何人打开 F12 都能看到。

**密钥必须在后端。**
:::

## 六、后端配置

```js
// Node
require('dotenv').config()

const port = process.env.PORT || 3000
const dbUrl = process.env.DATABASE_URL
```

```ini
# .env（不要提交）
PORT=3000
DATABASE_URL=mysql://root:pass@localhost:3306/db
JWT_SECRET=xxxxx
```

**生产环境用服务器上真实的环境变量，不用 .env 文件。**

## 七、配置文件分层

```js
// config/index.js
const configs = {
  development: {
    api: 'http://localhost:3000',
    debug: true
  },
  production: {
    api: 'https://api.example.com',
    debug: false
  }
}

export default configs[import.meta.env.MODE]
```

## 八、部署时的环境变量

| 平台 | 怎么设 |
|---|---|
| Vercel | 项目设置 → Environment Variables |
| GitHub Actions | Secrets |
| Docker | `-e` 或 `.env` |
| systemd | `Environment=` |

随便贴一段：

```ini
[Service]
Environment=NODE_ENV=production
Environment=PORT=3000
```

## 九、常见问题

| 现象 | 原因 |
|---|---|
| 变量是 undefined | 没加前缀 / 改完没重启 |
| 生产用了测试接口 | 构建时模式选错 |
| 密钥泄漏 | 用了 VITE_ 前缀放敏感值 |
| 改了不生效 | dev server 要重启 |

::: warn 改 .env 必须重启
开发服务器只在启动时读一次。
:::

## 十、一份检查清单

```
□ .env.example 提交了（给同事参考）
□ 真实 .env 在 .gitignore 里
□ 生产密钥只在服务器/平台配置
□ 构建产物里没有密钥（grep 一下）
□ 各环境接口地址正确
```

## 下一步

自动化：Git 钩子与 CI：[Git Hooks 与 CI/CD](165-cicd.html)。

