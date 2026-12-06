# CSS 动画与过渡

> 不写 JS，**也能做出很顺的效果。**

## 一、浏览器怎么画出动画

```
样式变化 → 重新计算样式 → 布局(layout) → 绘制(paint) → 合成(composite)
```

**每一层都有开销。能跳过层的属性，就快。**

| 属性 | 触发什么 | 开销 |
|---|---|---|
| `width` / `height` | 布局 + 绘制 + 合成 | **高** |
| `background` / `color` | 绘制 + 合成 | 中 |
| **`transform` / `opacity`** | 只合成 | **低** |

::: tip 记住这一条
**动画只用 `transform` 和 `opacity`。**

用这两个属性，浏览器会把它提到独立的合成层，GPU 直接处理。
:::

## 二、transition：状态变化时的过渡

```css
.btn {
  background: #dd7a4e;
  transform: translateY(0);
  transition: transform .25s ease, background .25s ease;
}

.btn:hover {
  background: #c95f4a;
  transform: translateY(-2px);
}
```

**四个要素**：

| 部分 | 含义 |
|---|---|
| `transform` | 对哪些属性做过渡 |
| `.25s` | 时长（150~300ms 最自然） |
| `ease` | 速度曲线 |
| 延迟（可省） | 第 4 个值 |

### 常见缓动

| 值 | 感觉 |
|---|---|
| `linear` | 匀速（适合旋转、进度条） |
| `ease` | 默认，先快后慢 |
| `ease-in` | 加速进入 |
| `ease-out` | 减速结束（**进场动画常用**） |
| `cubic-bezier(.4,0,.2,1)` | 自定义 |

::: warn transition 只对"两个值之间"生效
`display: none → block` 不能过渡（值不连续）。

要淡入淡出，用 `opacity` + `visibility`。
:::

## 三、transform：变换

```css
transform: translateY(-8px);       /* 位移 */
transform: scale(1.05);            /* 缩放 */
transform: rotate(45deg);          /* 旋转 */
transform: translateX(-50%) translateY(-50%);  /* 组合 */
transform-origin: center;          /* 变换基点 */
```

**多个变换从左到右依次应用，顺序会影响结果。**

## 四、animation：关键帧

```css
@keyframes float {
  0%   { transform: translateY(0); }
  50%  { transform: translateY(-8px); }
  100% { transform: translateY(0); }
}

.card {
  animation: float 3s ease-in-out infinite;
}
```

| 值 | 含义 |
|---|---|
| `float` | 关键帧名 |
| `3s` | 时长 |
| `ease-in-out` | 缓动 |
| `infinite` | 无限循环 |

还可以加：

```css
animation: float 3s ease-in-out infinite alternate both;
/*                                   ↑循环方向  ↑前后状态 */
animation-delay: .2s;
animation-play-state: paused;   /* 悬停暂停 */
```

## 五、常用的五个效果

### ① 从下滑入

```css
@keyframes slideUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
.modal { animation: slideUp .3s ease-out both; }
```

### ② 骨架屏闪光

```css
@keyframes shimmer {
  to { background-position: -200% 0; }
}
.skeleton {
  background: linear-gradient(90deg, #eee 25%, #f5f5f5 50%, #eee 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
}
```

### ③ 加载圈

```css
.spinner {
  width: 20px; height: 20px;
  border: 2px solid rgba(255,255,255,.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin .8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
```

### ④ 按钮点击反馈

```css
.btn:active { transform: scale(.97); }
```

### ⑤ 呼吸光晕

```css
@keyframes glow {
  to { box-shadow: 0 0 24px rgba(221,122,78,.5); }
}
.glow { animation: glow 2s ease-in-out infinite alternate; }
```

## 六、性能建议

| 做 | 不做 |
|---|---|
| `transform` / `opacity` | `width` / `height` / `top` |
| 少量元素动画 | 整页都动 |
| `will-change` 提前声明 | 滥用（占内存） |

```css
.will-move {
  will-change: transform;    /* 提前提示浏览器 */
}
```

::: warn will-change 别乱加
它是"提前分配资源"，加多了反而更慢。

**只给确实要动的元素加，动画结束可以移除。**
:::

## 七、可访问性：尊重系统设置

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
}
```

**有人会因为动画头晕，系统里会开"减少动态效果"。**

## 八、常见坑

| 坑 | 说明 |
|---|---|
| 动画不触发 | transition 前没有初始值 |
| 闪一下 | 用了 `display` 切换 |
| 卡顿 | 动了 `width` / `top` |
| 动画结束停在起点 | 忘了 `forwards` / `both` |
| `:hover` 移开不回弹 | 过渡写在了 `:hover` 里 |

## 延伸阅读

- 布局基础：[Flex 与 Grid](110-css-layout.html)
- 性能：[前端性能优化](74-performance.html)

## 下一步

页面怎么布局：[Flex 与 Grid](110-css-layout.html)。

