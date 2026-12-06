# 前端工程化

> 你写的代码，浏览器不能直接全跑。**中间那道工序叫"构建"。**

## 一、为什么要构建

| 你写的 | 浏览器 |
|---|---|
| `.vue` 单文件 | 不认 |
| SCSS / Less | 不认 |
| `import` 模块 | 需要打包 |
| 最新 JS 语法 | 老浏览器不认 |

**构建 = 翻译 + 打包 + 压缩。**

## 二、两条命令

```bash
npm run dev      # 开发：即时编译，改完自动刷新
npm run build    # 生产：打包压缩，输出 dist/
```

| 命令 | 产物 | 用途 |
|---|---|---|
| dev | 无（在内存里） | 本地开发 |
| build | `dist/` 目录 | **部署上线** |

::: danger 别把源码传上服务器
要传的是 `dist/`，不是整个项目。

**`node_modules` 几百 MB，传上去也没用。**
:::

## 三、dist 里有什么

```
dist/
├── index.html
└── assets/
    ├── index-a1b2c3.js    带哈希
    ├── index-d4e5f6.css
    └── logo-789abc.png
```

**文件名带哈希**：内容一变名字就变，浏览器不会用旧缓存。

**这就是为什么可以给静态资源设"缓存一年"。**

## 四、环境变量

```
.env                  所有环境
.env.development      开发
.env.production       生产
```

```ini
VITE_API_URL=https://api.example.com
```

```js
const url = import.meta.env.VITE_API_URL
```

::: warn 只有 VITE_ 开头才会进前端
其他变量不会被打包——**防止误传密钥**。

但反过来：**带 VITE_ 的东西，用户能在 F12 里看到。**
:::

## 五、路径问题（打包后白屏的头号原因）

```js
// vite.config.js
export default {
  base: './'      // 部署到子目录时必须改
}
```

| 部署位置 | base |
|---|---|
| 域名根目录 | `/`（默认） |
| 子目录 `/app/` | `./` 或 `/app/` |

## 六、代码分割

```js
// 路由懒加载
const About = () => import('./views/About.vue')
```

**首屏只加载首页的代码**，其他页面点了才下载。

## 七、常见现象对照

| 现象 | 原因 | 解决 |
|---|---|---|
| 打包后白屏 | 路径不对 | `base: './'` |
| 刷新 404 | history 路由 | nginx `try_files` |
| 环境变量 undefined | 没加前缀 | 改名字 |
| 图片 404 | 引用方式 | 用 `import` 引 |
| 构建特别慢 | 依赖太多 | 分析体积、分包 |

## 八、怎么看包体积

```bash
npm run build
```

终端会列出每个文件多大。

**找最大的那几个，通常是组件库或没按需引入的依赖。**

## 九、部署到哪

| 方式 | 说明 |
|---|---|
| 静态托管 | Vercel / Netlify / GitHub Pages |
| nginx | 把 dist 传上去 |
| Docker | 打包进镜像 |

## 十、常见误区

| 误区 | 真相 |
|---|---|
| dev 能跑就能上线 | 打包后可能白屏 |
| 把所有代码打成一个文件 | 首屏更慢 |
| 不用锁文件 | 依赖版本漂移 |
| 构建产物要提交 Git | 不用，构建能重现 |

## 相关

- [Node.js 与 npm](44-nodejs.html)
- [部署实战](79-deploy.html)
- [前端性能优化](74-performance.html)

