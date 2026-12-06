# Node.js 与 npm

> 前端项目离不开它。**理解这两个词，很多报错就懂了。**

## 一、Node.js 是什么

**让 JavaScript 跑在浏览器外面。**

浏览器里的 JS 只能操作页面；Node 里的 JS 能读写文件、开服务器、跑脚本。

| 环境 | JS 能干什么 |
|---|---|
| 浏览器 | 操作 DOM、发请求 |
| Node.js | 读文件、起服务、跑构建 |

## 二、npm 是什么

**Node 的包管理器**——装别人写好的代码（叫"包"或"依赖"）。

```
npm install vue        → 把 vue 下载到 node_modules/
```

## 三、三个核心文件

### `package.json`

项目的"身份证"：

```json
{
  "name": "my-app",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "vue": "^3.4.0"
  },
  "devDependencies": {
    "vite": "^5.0.0"
  }
}
```

| 字段 | 作用 |
|---|---|
| `scripts` | 自定义命令（`npm run dev`） |
| `dependencies` | 运行时需要的包 |
| `devDependencies` | 只有开发时需要的包 |

### `package-lock.json`

**锁定每个包的确切版本**。保证你和小伙伴装出来一模一样。

**要提交到 Git**（package.json 也提交，node_modules 不提交）。

### `node_modules/`

装下来的包都在这。**体积巨大，永远不提交。**

```gitignore
node_modules/
```

::: tip 为什么它这么大
一个包依赖十个包，那十个又各依赖十个……所以几万个文件很正常。
:::

## 四、最常用的命令

```bash
npm init -y            生成 package.json
npm install            按 package.json 装全部依赖
npm install vue        装一个包（会写进 dependencies）
npm install -D vite    装开发依赖
npm uninstall vue      卸载
npm run dev            运行 scripts 里的 dev
npm run build          运行构建
npm list               看装了哪些
npm outdated           看哪些有新版本
```

::: tip 换国内镜像
```bash
npm config set registry https://registry.npmmirror.com
```

装包速度会快很多。
:::

## 五、版本号怎么读

```
^3.4.0
↑ ↑ ↑
│ │ └── 修订号：修 bug
│ └──── 次版本：加功能，兼容
└────── 主版本：可能不兼容
```

| 写法 | 允许更新到 |
|---|---|
| `3.4.0` | 只有 3.4.0 |
| `^3.4.0` | 3.x.x 最新（**默认**） |
| `~3.4.0` | 3.4.x 最新 |
| `*` | 任何版本（危险） |

## 六、常见报错

| 报错 | 原因 | 解决 |
|---|---|---|
| `Cannot find module 'xxx'` | 没装依赖 | `npm install` |
| `EACCES permission denied` | 权限问题 | 别用 sudo，改目录权限 |
| `ERR_OSSL_EVP_UNSUPPORTED` | Node 版本太新 | 换 Node 版本 |
| `npm ERR! code ERESOLVE` | 依赖冲突 | `npm install --legacy-peer-deps` |
| `EJSONPARSE` | package.json 格式错 | 检查逗号、引号 |
| 装到一半卡住 | 网络 | 换镜像源 |

::: warn 别用 sudo npm install
会把 node_modules 变成 root 所有，之后你自己删都删不掉。

**实在有权限问题，修复目录所有者，不是加 sudo。**
:::

## 七、nvm：管理多个 Node 版本

不同项目要不同 Node 版本时，用它切换。

```bash
nvm install 20         装 20 版
nvm use 20             切到 20
nvm list               看装了哪些
```

Windows 版叫 `nvm-windows`。

## 八、一个项目从零到跑到

```bash
npm create vite@latest my-app -- --template vue
cd my-app
npm install
npm run dev
```

浏览器打开终端提示的地址（通常 `http://localhost:5173`）。

| 命令 | 做了什么 |
|---|---|
| `npm create vite` | 用模板生成项目骨架 |
| `npm install` | 下载所有依赖 |
| `npm run dev` | 启动开发服务器（热更新） |
| `npm run build` | 打包成静态文件（放 `dist/`） |

::: tip dev 和 build 的区别
`dev`：本地开发用，改代码自动刷新，**不能直接上线**。
`build`：生成压缩过的静态文件，**这才是要部署的**。
:::

## 下一步

项目写好了，怎么让别人访问？[域名、DNS 与建站](45-domain.html)。

