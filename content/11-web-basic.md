# 网页三件套

> 在学 Vue 之前，先要知道网页是由什么组成的。**这一篇只讲最小必需。**

## 三个文件，三种职责

| 文件 | 语言 | 管什么 | 比方 |
|---|---|---|---|
| `.html` | HTML | **有什么**（结构） | 房子的墙和房间 |
| `.css` | CSS | **长什么样**（样式） | 刷墙、摆家具 |
| `.js` | JavaScript | **能干什么**（行为） | 开关、水电 |

一个最简单的网页就是三个文件：

```html
<!-- index.html -->
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>你好</h1>
  <button id="btn">点我</button>
  <p id="out"></p>
  <script src="app.js"></script>
</body>
</html>
```

```css
/* style.css */
h1 { color: #4f46e5; }
button { padding: 8px 16px; border-radius: 8px; }
```

```js
// app.js
document.getElementById('btn').onclick = function () {
  document.getElementById('out').textContent = '你点了我！';
};
```

## HTML：标签就是「盒子」

```html
<h1>一级标题</h1>
<p>一段文字</p>
<div>一个容器（最常用）</div>
<a href="https://example.com">链接</a>
<img src="图片.png">
<ul>
  <li>列表项 1</li>
  <li>列表项 2</li>
</ul>
```

**记住四个就够了**：`div`（容器）、`p`（段落）、`a`（链接）、`img`（图片）。

## CSS：选择器 + 规则

```css
/* 选所有 class 为 card 的元素 */
.card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
}
```

常用属性：

| 属性 | 作用 |
|---|---|
| `color` | 文字颜色 |
| `background` | 背景 |
| `padding` | 内边距（往外撑） |
| `margin` | 外边距（往外推） |
| `border-radius` | 圆角 |
| `display: flex` | 弹性布局（最常用） |

::: tip 布局就记一句
`display: flex` 加 `gap: 16px`，能解决 80% 的排版问题。
:::

## JavaScript：让页面动起来

```js
let count = 0;                    // 变量
const name = '张三';               // 常量

function add() {                  // 函数
  count = count + 1;
  console.log(count);             // 打印到控制台（F12 看）
}

// 数组和循环
const list = ['苹果', '香蕉', '橙子'];
list.forEach(function (item) {
  console.log(item);
});
```

## 怎么运行

**方式一**：直接双击 `.html` 文件，浏览器会打开它

**方式二**：用 VS Code 装 Live Server 插件，右键「Open with Live Server」

::: warn 一个坑
直接双击打开的网页（`file://`）**功能受限**——不能发网络请求、不能读本地文件。
要完整功能，得跑一个本地服务器（Vue 项目就自带）。
:::

## 为什么还需要框架

网页越写越大，只用原生 JS 会遇到问题：

```js
// 数据变了，要手动找到元素、手动改文字
document.getElementById('count').textContent = count;
document.getElementById('total').textContent = count * price;
// ...改一处要写五处
```

**Vue 就是来解决这个的**——数据一变，界面自动跟着变。

## 下一步

[Vue 是什么](12-vue.html)。

