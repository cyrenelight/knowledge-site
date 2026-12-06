# 第 2 课：样式 CSS

> 上一课的页面，**内容对了，但丑。**

## 这一课在整条路的哪里

```
第1课 HTML
第2课 CSS ← 你在这里
第3课 JavaScript
```

## 一、CSS 是什么

**给 HTML 加样式的语言。**

```
HTML  →  结构和内容
CSS   →  长什么样（颜色、大小、位置）
```

三处都能写，但推荐第三种：

```html
<!-- ① 行内样式（少用） -->
<h1 style="color: red">标题</h1>

<!-- ② 页面内 style（简单页面用） -->
<style>
  h1 { color: red; }
</style>

<!-- ③ 独立文件（推荐） -->
<link rel="stylesheet" href="style.css">
```

```css
/* style.css */
h1 { color: red; }
```

::: tip 为什么推荐独立文件
**结构和样式分开**，改颜色不用翻 HTML。

而且浏览器能缓存 CSS 文件。
:::

## 二、一条 CSS 规则长什么样

```css
选择器 {
  属性: 值;
  属性: 值;
}
```

```css
h1 {
  color: #dd7a4e;
  font-size: 32px;
}
```

**读作：把所有 h1 的文字变成橙色、32 像素大。**

## 三、三种选择器

```css
/* 标签选择器：所有 p */
p { line-height: 1.8; }

/* 类选择器：class="card" 的元素（最常用） */
.card { border-radius: 12px; }

/* id 选择器：id="top" 的元素 */
#top { background: #fff; }
```

```html
<p class="intro">段落</p>
<div class="card">卡片</div>
```

| 选择器 | 写法 | 用在哪 |
|---|---|---|
| 标签 | `p` | 统一基础样式 |
| **类** | `.card` | **绝大多数情况** |
| id | `#top` | 页面上唯一的东西 |

::: warn 类名要以字母开头
`class="1st"` 无效，`class="item-1"` 可以。

**而且别用中文类名。**
:::

## 四、五个最常用的属性

```css
.card {
  color: #333;                /* 文字颜色 */
  background: #fff;           /* 背景色 */
  font-size: 16px;            /* 字号 */
  padding: 16px;              /* 内边距 */
  border-radius: 12px;        /* 圆角 */
}
```

| 属性 | 作用 |
|---|---|
| `color` | 文字颜色 |
| `background` | 背景 |
| `font-size` | 字号 |
| `padding` | 内边距（内容到边框） |
| `margin` | 外边距（自己和别人的距离） |

**`padding` 和 `margin` 是最容易搞混的一对。**

```
margin  ←  盒子外面的距离
padding ←  盒子内部的空间
```

## 五、颜色怎么写

```css
color: red;              /* 颜色名 */
color: #dd7a4e;          /* 十六进制（最常用） */
color: rgb(221, 122, 78);/* RGB */
color: rgba(221,122,78,.5);/* 带透明度 */
```

**取色方法**：F12 → 点元素 → 看 Styles 里的颜色块 → 点击弹出取色器。

## 六、字体

```css
body {
  font-family: -apple-system, "Microsoft YaHei", sans-serif;
  line-height: 1.7;
  font-size: 15px;
}
```

| 属性 | 建议 |
|---|---|
| `font-family` | 先英文字体，再中文字体 |
| `line-height` | 1.6~1.8，行距舒服 |
| `font-weight` | 400 正常 / 600 半粗 / 700 粗 |

::: tip 中文行距很重要
`line-height: 1.2` 的中文会挤成一团。

**1.7 左右最舒服。**
:::

## 七、盒子模型（必须懂）

**每个元素都是一个盒子：**

```
┌──── margin ────┐
│  ┌─ border ─┐  │
│  │ padding  │  │
│  │  内容    │  │
│  └──────────┘  │
└────────────────┘
```

```css
.box {
  width: 300px;
  padding: 16px;
  border: 1px solid #ddd;
  margin: 20px;
}
```

**问题**：这样实际宽度是 300 + 32 + 2 = 334px。

**解决**（几乎每个项目都会加）：

```css
* { box-sizing: border-box; }
```

**加了之后，`width: 300px` 就真的是 300px（含内边距和边框）。**

## 八、让元素居中

```css
/* 块级元素水平居中 */
.box { width: 300px; margin: 0 auto; }

/* 用 flex（推荐，垂直也能居中） */
.parent {
  display: flex;
  justify-content: center;   /* 水平 */
  align-items: center;       /* 垂直 */
}
```

**这是最常用的两段代码，背下来。**

## 九、响应式：手机上别挤成一团

```css
/* 默认手机样式 */
.card { width: 100%; }

/* 屏幕 ≥ 768px 时 */
@media (min-width: 768px) {
  .card { width: 48%; }
}
```

**先写小屏，再用 `min-width` 一层层加。**

## 十、一个完整的样式表

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>张三的主页</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, "Microsoft YaHei", sans-serif;
      line-height: 1.8;
      color: #333;
      background: #fdfaf5;
      max-width: 720px;
      margin: 0 auto;
      padding: 40px 20px;
    }
    h1 { color: #dd7a4e; font-size: 28px; }
    .card {
      background: #fff;
      padding: 20px;
      border-radius: 16px;
      box-shadow: 0 4px 16px rgba(0,0,0,.06);
    }
  </style>
</head>
<body>
  <h1>张三</h1>
  <div class="card">
    <p>计算机应用技术专业，正在学前端。</p>
  </div>
</body>
</html>
```

**同样的内容，加上这段样式，立刻不一样。**

## 十一、常见问题

| 现象 | 原因 |
|---|---|
| 样式没生效 | 路径错 / 选择器没匹配 / 被覆盖 |
| 改了没变化 | 浏览器缓存（`Ctrl + F5`） |
| 全都挤在一起 | 忘了 `line-height` 和 `margin` |
| 宽度算不对 | 没加 `box-sizing: border-box` |
| 手机上错位 | 没写 viewport meta |

::: tip 排查样式的问题
**F12 → 选中元素 → 看 Styles 面板。**

划掉的 = 被覆盖；灰色的 = 写错了。
:::

## 十二、课后练习

1. 给第 1 课的个人主页加上样式：背景色、卡片、圆角
2. 把主色改成你喜欢的颜色
3. 让页面在手机上也好看（加 viewport meta）
4. 给链接加悬停变色（`:hover`）

```css
a:hover { color: #dd7a4e; }
```

## 下一课

现在页面好看了，但**点了没反应**。

[第 3 课：JavaScript →](vue03-js.html)

## 想深入 CSS

- [CSS 选择器与优先级](108-css-selectors.html)
- [盒模型与尺寸](109-css-box.html)
- [Flex 与 Grid](110-css-layout.html)

