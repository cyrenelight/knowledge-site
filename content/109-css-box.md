# 盒模型与尺寸

> 「为什么设置了宽度 100px，实际占 120px？」——**盒模型。**

::: tip 前置知识
先看 [CSS 选择器与优先级](108-css-selectors.html)。
:::

## 一、四层结构

```
┌───────── margin（外边距，推开别人）─────────┐
│  ┌──── border（边框）──────────────────┐    │
│  │  ┌─ padding（内边距，撑开自己）──┐  │    │
│  │  │      content（内容）           │  │    │
│  │  └───────────────────────────────┘  │    │
│  └─────────────────────────────────────┘    │
└─────────────────────────────────────────────┘
```

## 二、默认盒模型的问题

```css
.box {
  width: 100px;
  padding: 10px;
  border: 1px solid #000;
}
```

**实际占据宽度 = 100 + 10×2 + 1×2 = 122px。**

因为默认 `box-sizing: content-box`——宽度只算 content。

## 三、解决：border-box

```css
* { box-sizing: border-box; }
```

**之后 width 包含 padding 和 border**，设 100px 就是 100px。

::: tip 第一行 CSS 就该写这个
几乎每个项目都会全局设置 `border-box`。

**不设的话，两栏布局永远对不齐。**
:::

## 四、margin 的坑

### ① 垂直外边距合并

```css
.a { margin-bottom: 20px; }
.b { margin-top: 30px; }
```

**结果不是 50px，是 30px**（取较大值）。

| 场景 | 结果 |
|---|---|
| 正 + 正 | 取大的 |
| 正 + 负 | 相加 |
| 负 + 负 | 取绝对值大的 |

::: warn 怎么避免
- 用 `gap` 代替 margin（flex/grid）
- 或者只给一个方向设 margin（统一用 `margin-bottom`）
:::

### ② 父子 margin 塌陷

```html
<div class="parent"><div class="child"></div></div>
```

```css
.child { margin-top: 20px; }
```

**父子都没 padding 和 border 时，这个 margin 会"穿"出去作用到父元素上。**

解决：给父元素加 `padding-top: 1px` 或 `overflow: hidden`，或者改用 flex。

## 五、尺寸单位

| 单位 | 相对谁 | 场景 |
|---|---|---|
| `px` | 绝对 | 边框、固定尺寸 |
| `%` | 父元素 | 宽高、流式布局 |
| `em` | 当前字体大小 | 少用（会嵌套放大） |
| `rem` | 根字体（html） | 字号、间距 |
| `vw / vh` | 视口宽高 | 整屏布局 |
| `fr` | grid 的份数 | 网格布局 |

::: tip rem 的用法
```css
html { font-size: 16px; }
h1 { font-size: 2rem; }   /* 32px */
```

改一处 `html` 字号，全站等比缩放。
:::

## 六、让元素居中（四种）

```css
/* 1. flex（推荐） */
.parent { display: flex; justify-content: center; align-items: center; }

/* 2. grid */
.parent { display: grid; place-items: center; }

/* 3. 绝对定位 + transform */
.child { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); }

/* 4. margin auto（只适合块级定宽） */
.child { width: 300px; margin: 0 auto; }
```

## 七、overflow：内容超出怎么办

```css
.box { overflow: hidden; }   裁剪（会丢掉内容）
.box { overflow: auto; }     需要时才出滚动条
.box { overflow: scroll; }   总是有滚动条
```

**文字超出一行省略：**

```css
.text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
```

**多行省略（3 行）：**

```css
.text {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
```

## 八、border 的实用写法

```css
border: 1px solid #ddd;
border-radius: 12px;          圆角
border-top: 2px solid red;    只有上边
border: none;                 去掉
outline: none;                去掉输入框焦点框（慎用，影响无障碍）
```

**三角形（用 border 做）：**

```css
.triangle {
  width: 0; height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-top: 8px solid #333;
}
```

## 下一步

盒子会摆了，接下来是布局：[Flex 与 Grid](110-css-layout.html)。

