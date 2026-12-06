# 第 3 课：JavaScript

> HTML 管结构，CSS 管样子，**JS 管"点了会怎样"。**

## 这一课在整条路的哪里

```
第1课 HTML
第2课 CSS
第3课 JavaScript ← 你在这里
第4课 Vue
```

## 一、为什么需要 JS

上一课的页面，不管你怎么点，**它什么都不做**。

因为 HTML 是"死的"——它只描述"有什么"，不描述"会怎样"。

| 需求 | 谁来管 |
|---|---|
| 页面上有按钮 | HTML |
| 按钮是圆的、橙色 | CSS |
| **点按钮数字加一** | **JavaScript** |

## 二、第一个 JS

**写在 HTML 里**（最简单）：

```html
<!DOCTYPE html>
<html>
<body>
  <button id="btn">点我</button>

  <script>
    document.getElementById("btn").onclick = function () {
      alert("你点了我");
    };
  </script>
</body>
</html>
```

**关键：`<script>` 放在 `<body>` 末尾**，这样按钮已经存在了。

::: warn 放 head 里会报错
`<script>` 在 `<head>` 里时，下面的按钮还没被解析。

`document.getElementById("btn")` 会拿到 `null`，然后报错。

**要么放底部，要么加 `defer`。**
:::

## 三、变量

```js
let count = 0;        // 会变
const name = "张三";   // 不会变（推荐优先用）
```

| 关键字 | 用在哪 |
|---|---|
| `let` | 后面要改的值 |
| `const` | 不会改的值 |
| `var` | **别用**（老语法，作用域奇怪） |

```js
let count = 0;
count = count + 1;      // 可以
count++;                // 简写：加一

const name = "张三";
name = "李四";           // ❌ 报错
```

## 四、类型与运算

```js
let n = 10;              // 数字
let s = "你好";           // 字符串
let ok = true;           // 布尔
let empty = null;        // 空
let notReady = undefined; // 未定义

10 + 3      // 13
"你好" + "世界"   // 你好世界
10 / 3      // 3.3333（JS 里除法就是小数）
```

**拼字符串用模板字符串**（反引号）：

```js
let name = "张三";
let age = 18;
console.log(`我叫${name}，今年${age}岁`);
```

## 五、函数

```js
function add(a, b) {
  return a + b;
}

add(1, 2);      // 3
```

箭头函数（更简洁）：

```js
const add = (a, b) => a + b;
```

::: tip 现在只用一种写法就好
刚开始统一用 `function`，看懂了箭头函数再用。

**混着写容易晕。**
:::

## 六、操作页面：DOM

**在页面上找东西，改它。**

```html
<h1 id="title">旧标题</h1>
<p class="intro">一段话</p>
```

```js
// 找一个
const h = document.getElementById("title");
const p = document.querySelector(".intro");

// 改文字
h.textContent = "新标题";

// 改样式
h.style.color = "red";

// 加/去掉 class
h.classList.add("big");
h.classList.toggle("active");
```

| 方法 | 用途 |
|---|---|
| `getElementById("id")` | 按 id 找 |
| `querySelector(".cls")` | 按 CSS 选择器找第一个 |
| `querySelectorAll(".cls")` | 找全部 |
| `.textContent` | 读写文字 |
| `.style.xxx` | 改样式 |
| `.classList` | 增删类名 |

::: warn querySelector 用 CSS 选择器写法
```js
document.querySelector("intro")     // ❌ 找 <intro> 标签
document.querySelector(".intro")    // ✅ 找 class="intro"
document.querySelector("#intro")    // ✅ 找 id="intro"
```
:::

## 七、事件：用户做了什么

```html
<button id="btn">+1</button>
<span id="num">0</span>
```

```js
let count = 0;
const btn = document.getElementById("btn");
const num = document.getElementById("num");

btn.addEventListener("click", function () {
  count = count + 1;
  num.textContent = count;
});
```

**拆开读**：

```
找到按钮 → 监听 click 事件 → 发生时就执行这个函数
```

| 事件 | 什么时候 |
|---|---|
| `click` | 点击 |
| `input` | 输入内容变了 |
| `submit` | 表单提交 |
| `keydown` | 按键按下 |

## 八、完整例子：计数器

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>计数器</title>
  <style>
    body { font-family: sans-serif; text-align: center; padding: 40px; }
    #num { font-size: 48px; font-weight: bold; color: #dd7a4e; }
    button { font-size: 18px; padding: 8px 20px; margin: 4px; }
  </style>
</head>
<body>
  <h1>计数器</h1>
  <div id="num">0</div>
  <button id="plus">+1</button>
  <button id="minus">-1</button>
  <button id="reset">归零</button>

  <script>
    let count = 0;
    const num = document.getElementById("num");

    function render() {
      num.textContent = count;
    }

    document.getElementById("plus").addEventListener("click", () => {
      count++;
      render();
    });

    document.getElementById("minus").addEventListener("click", () => {
      count--;
      render();
    });

    document.getElementById("reset").addEventListener("click", () => {
      count = 0;
      render();
    });
  </script>
</body>
</html>
```

**三段点击逻辑，都调同一个 `render()` 更新界面。**

::: tip 记住这个模式
**改数据 → 调 render 更新界面。**

你会看到，这个模式在 Vue 里被自动化了——**下一课就讲。**
:::

## 九、常见错误

| 错误 | 原因 |
|---|---|
| `Cannot read properties of null` | 元素还没加载（script 放太前 / id 写错） |
| 点了没反应 | 事件名写错 / 选择器没匹配 |
| 数字变成"01" | `count` 变成了字符串，用 `Number()` 转 |
| 改了没显示 | 只改了变量，没更新 DOM |
| `console` 里没东西 | 没打开 F12，或脚本报错中断了 |

## 十、怎么调试

**F12 → Console**：

```js
console.log(count);        // 打印变量
console.log("进来了");      // 确认代码有没有执行
```

**遇到"点了没反应"，第一件事就是加 `console.log`。**

## 十一、课后练习

1. 把计数器改成"每次加 2"
2. 加一个"翻倍"按钮
3. 做一个输入框，边打字边把内容显示在下面
4. 做三个按钮，点了分别把背景色改成红/绿/蓝

## 下一课

现在你知道了：**改数据，然后手动更新界面。**

Vue 就是来消除"手动更新"这一步的。

[第 4 课：Vue 是什么 →](vue04-vue.html)

