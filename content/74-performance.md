# 前端性能优化

> 用户等 3 秒就关页面。**快，就是体验。**

::: tip 前置知识
先看 [浏览器开发者工具](43-devtools.html) 的 Network 面板。
:::

## 一、先测量，再优化

```
F12 → Lighthouse（或 Performance 面板）→ 生成报告
```

关注四个指标：

| 指标 | 含义 | 目标 |
|---|---|---|
| FCP | 首次渲染 | < 1.8s |
| LCP | 最大内容渲染 | < 2.5s |
| CLS | 布局偏移 | < 0.1 |
| TTI | 可交互时间 | < 3.8s |

::: warn 别看感觉
"我觉得挺快的"不算数。**用数据说话。**
:::

## 二、加载优化（最见效）

### ① 图片

| 做法 | 效果 |
|---|---|
| 压缩（TinyPNG） | 体积减半 |
| 用 WebP | 比 JPG 小 30% |
| 懒加载 | 首屏只加载可见的 |
| 设置宽高 | 防布局抖动（CLS） |

```html
<img src="a.webp" width="600" height="400" loading="lazy" alt="">
```

### ② 代码分割

```js
// 路由懒加载
const Detail = () => import('./views/Detail.vue')
```

**首屏只加载首页的代码。**

### ③ 压缩与 CDN

- 构建工具会自动压缩 JS/CSS
- 静态资源走 CDN

## 三、渲染优化

| 问题 | 解决 |
|---|---|
| 长列表卡 | 虚拟滚动 |
| 频繁重排 | 用 `transform` 代替 `top` |
| 计算太重 | 用 `computed` 缓存 |
| 大量 DOM | 分页 / 懒渲染 |

## 四、Vue 特有的优化

```js
// 1. 大列表用 v-once（只渲染一次）
<div v-once>{{ staticText }}</div>

// 2. v-for 一定要 :key
<li v-for="item in list" :key="item.id">

// 3. 避免在模板里写复杂表达式
// 用 computed

// 4. 图片组件用异步
const Img = defineAsyncComponent(() => import('./HeavyImg.vue'))
```

## 五、缓存策略

```
强缓存：Cache-Control: max-age=31536000
协商缓存：ETag / Last-Modified
```

**带哈希的文件名可以设长缓存**，因为内容变了名字就变了。

## 六、一个优化清单

```
□ 图片压缩 + WebP
□ 图片懒加载
□ 路由懒加载
□ 按需引入组件库
□ 开 gzip / brotli 压缩
□ 静态资源上 CDN
□ 去掉没用到的依赖
□ 首屏不做重计算
```

## 七、常见的"优化误区"

| 误区 | 真相 |
|---|---|
| 把所有代码打包成一个文件 | 首屏更慢 |
| 疯狂用 `v-if` 替代 `v-show` | 频繁切换时更慢 |
| 加一堆动画 | 增加 GPU 负担 |
| 不测就优化 | 可能优化了不重要的部分 |

## 下一步

后端接口怎么设计：[HTTP API 设计](75-api.html)。

