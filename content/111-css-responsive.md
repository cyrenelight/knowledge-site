# 响应式设计

> 一个页面，**手机上也能看。**

::: tip 前置知识
先看 [Flex 与 Grid](110-css-layout.html)。
:::

## 一、第一步：viewport

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

**不加这行，手机浏览器会假装自己是 980px 宽的桌面屏**，然后整体缩小，字小到看不清。

## 二、媒体查询

```css
/* 默认：手机样式 */
.card { width: 100%; }

/* ≥ 768px（平板） */
@media (min-width: 768px) {
  .card { width: 48%; }
}

/* ≥ 1200px（桌面） */
@media (min-width: 1200px) {
  .card { width: 32%; }
}
```

::: tip 移动优先
**先写小屏，再用 min-width 往上加。**

反过来（max-width 从大往小写）也行，但覆盖关系容易乱。
:::

### 常用断点

| 宽度 | 设备 |
|---|---|
| < 576 | 手机 |
| 576~768 | 大手机 |
| 768~992 | 平板 |
| 992~1200 | 小桌面 |
| > 1200 | 桌面 |

**不用死记，按你的设计稿定。**

## 三、流式布局（不用媒体查询）

```css
.container {
  width: min(1200px, 92%);
  margin: 0 auto;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}
```

**`auto-fit + minmax` 会自动换行，不需要断点。**

::: tip 这招最省事
卡片墙、图片墙、标签列表——都能用这一句搞定。

**先试这个，不够再上媒体查询。**
:::

## 四、响应式单位

| 单位 | 说明 |
|---|---|
| `%` | 相对父元素 |
| `vw / vh` | 相对视口 |
| `rem` | 相对根字号 |
| `clamp(最小, 理想, 最大)` | **自适应字号神器** |

```css
h1 { font-size: clamp(24px, 5vw, 48px); }
```

**意思是：最小 24px，随屏幕缩放，最大 48px。**

## 五、图片响应式

```css
img {
  max-width: 100%;
  height: auto;
}
```

**这一句能让图片永不超过容器。**

### 按屏幕加载不同图

```html
<picture>
  <source media="(min-width: 800px)" srcset="big.jpg">
  <img src="small.jpg" alt="示例">
</picture>
```

## 六、隐藏元素（按设备）

```css
.mobile-only { display: none; }
@media (max-width: 767px) {
  .mobile-only { display: block; }
  .desktop-only { display: none; }
}
```

::: warn 别用 display:none 藏重要内容
搜索引擎和屏幕阅读器可能看不到。

**重要信息用布局调整，不要直接隐藏。**
:::

## 七、Flex 的换行

```css
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.item {
  flex: 1 1 200px;   /* 最小 200px，能换行 */
}
```

**`flex: 1 1 200px` 配合 wrap，也能做自适应。**

## 八、常见坑

| 现象 | 原因 |
|---|---|
| 手机上出现横向滚动 | 有元素超宽（固定 px 或图片没设 max-width） |
| 文字太小 | 缺 viewport meta |
| 点击区域太小 | 按钮要 ≥ 44×44px |
| 输入框聚焦时页面放大 | iOS 会放大字号 < 16px 的输入框 |
| 100vh 不准 | 手机地址栏导致，用 `100dvh` |

### 横向滚动的排查

```css
* { outline: 1px solid red; }   /* 临时看谁超宽 */
```

或者 F12 里逐个元素看宽度。

## 九、测试方法

1. F12 → 手机图标（`Ctrl+Shift+M`）
2. 选设备型号
3. 拖动改变宽度，看断点
4. **真机测试**（模拟器不完全准）

## 下一步

网页加载慢在哪：[HTTP 缓存](112-http-cache.html)。

