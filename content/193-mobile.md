# 移动端适配

> 你做的页面，**一半以上的人是用手机看的。**

## 一、先看最常见的三个翻车

```
① 手机上字小得像蚂蚁
② 出现横向滚动条
③ 按钮点不中
```

**原因分别是：没写 viewport、有元素超宽、点按区域太小。**

## 二、第一步：viewport

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

::: danger 不加会怎样
手机浏览器会**假装自己是 980px 宽的桌面屏**，然后把整页缩小。

结果：字小、点不准。

**这一行是移动适配的地基。**
:::

## 三、第二步：单位怎么选

| 单位 | 相对 | 场景 |
|---|---|---|
| `px` | 绝对 | 边框、1px 细线 |
| `%` | 父元素 | 宽度 |
| `rem` | 根字号 | 整体缩放 |
| `vw` | 视口宽 | 流式布局 |
| **`dvh`** | 动态视口高 | 全屏布局 |

::: warn 100vh 在手机上是错的
地址栏收起/展开会改变视口高度，`100vh` 会超出屏幕。

**用 `100dvh`。**
:::

## 四、第三步：布局

**优先用"自动换行"而不是媒体查询：**

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
}
```

**这一句就能自适应，不用写断点。**

需要断点时：

```css
@media (min-width: 768px) { ... }
```

**移动优先：先写小屏，再用 min-width 往上加。**

## 五、第四步：点击区域

```
最小 44 × 44 px（iOS 人机指南）
```

```css
.btn {
  min-height: 44px;
  min-width: 44px;
  padding: 10px 16px;
}
```

**手指比鼠标粗得多。**

## 六、第五步：输入框的两个坑

```css
input {
  font-size: 16px;      /* 小于 16px，iOS 会放大页面 */
  -webkit-appearance: none;
  border-radius: 0;
}
```

## 七、安全区（刘海屏）

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
```

```css
.footer {
  padding-bottom: env(safe-area-inset-bottom);
}
```

**不然底部按钮会被 iPhone 的横条挡住。**

## 八、1px 边框看起来太粗

高清屏上 `1px` 会被渲染成 2~3 个物理像素。

```css
.hairline {
  position: relative;
}
.hairline::after {
  content: "";
  position: absolute;
  left: 0; bottom: 0;
  width: 100%; height: 1px;
  background: #ddd;
  transform: scaleY(0.5);
  transform-origin: 0 0;
}
```

## 九、图片

```css
img { max-width: 100%; height: auto; display: block; }
```

**这一句能让图片永不撑破容器。**

高清屏用 2x：

```html
<img src="a.jpg" srcset="a@2x.jpg 2x" alt="">
```

## 十、滚动相关

```css
/* 顺滑 */
-webkit-overflow-scrolling: touch;

/* 弹窗时锁住背景 */
body { overflow: hidden; }

/* 长按不选中（按钮） */
.btn { user-select: none; }
```

## 十一、常见问题对照

| 现象 | 原因 | 解决 |
|---|---|---|
| 横向滚动 | 有元素超宽 | 找出来加 `max-width` |
| 字太小 | 没 viewport | 加 meta |
| 点了没反应 | 区域太小 | 加 padding |
| 键盘挡住输入框 | 没滚动 | 聚焦时滚动到可视区 |
| 弹窗时背景滚动 | 没锁 body | `overflow: hidden` |

### 找超宽元素的办法

**F12 → 逐个点元素，看宽度。** 或者临时：

```css
* { outline: 1px solid red; }
```

## 十二、测试

```
□ F12 手机模式（Ctrl+Shift+M）看一遍
□ 真机看一遍（模拟器不准）
□ 横屏
□ 弱网
□ 老机型
```

## 相关

- [响应式设计](111-css-responsive.html)
- [Flex 与 Grid](110-css-layout.html)
- [小程序入门](194-miniprogram.html)

