# HTML 与 CSS 深入

> 上一篇只讲了最小必需。**这一篇讲怎么把页面真正做出来。**

## 一、HTML 的几个关键概念

### 语义化标签

```html
<header>页头</header>
<nav>导航</nav>
<main>
  <article>一篇文章</article>
  <aside>侧栏</aside>
</main>
<footer>页脚</footer>
```

**为什么不用一堆 `<div>`？**

- 屏幕阅读器能读懂（无障碍）
- 搜索引擎能理解结构（SEO）
- 你自己半年后能看懂

### 常用标签速查

| 标签 | 用途 |
|---|---|
| `div` / `span` | 块级 / 行内容器 |
| `h1`~`h6` | 标题（**一页只用一个 h1**） |
| `p` | 段落 |
| `a` | 链接（`target="_blank"` 新窗口） |
| `img` | 图片（`alt` 必写） |
| `ul` / `ol` / `li` | 列表 |
| `input` / `textarea` / `select` | 表单 |
| `button` | 按钮（比 `a` 更适合点击动作） |
| `table` | 表格（**只用于数据，不用于布局**） |

## 二、CSS 选择器优先级

```css
p                /* 元素 0,0,1 */
.card            /* 类   0,1,0 */
#top             /* id   1,0,0 */
div.card > p     /* 组合 0,1,2 */
```

**权重规则**：`!important` > 行内样式 > id > 类/属性/伪类 > 元素。

::: warn 不要用 !important 解决问题
它会让后面的样式再也覆盖不掉，越写越乱。

**优先加类名提高权重。**
:::

## 三、盒模型（必须搞懂）

每个元素都是一个盒子：

```
┌─────────── margin ───────────┐
│  ┌──────── border ────────┐  │
│  │  ┌──── padding ─────┐  │  │
│  │  │   ┌ content ┐    │  │  │
│  │  │   └─────────┘    │  │  │
│  │  └──────────────────┘  │  │
│  └────────────────────────┘  │
└──────────────────────────────┘
```

```css
.box {
  box-sizing: border-box;   /* 让 width 包含 padding 和 border */
  width: 300px;
  padding: 20px;
  border: 1px solid #ccc;
}
```

::: tip 第一件事
**永远在全局加 `box-sizing: border-box`**：

```css
* { box-sizing: border-box; }
```
:::

## 四、Flex 布局：90% 的排版靠它

```css
.row {
  display: flex;
  gap: 16px;              /* 子元素间距 */
  justify-content: center; /* 主轴对齐 */
  align-items: center;     /* 交叉轴对齐 */
  flex-wrap: wrap;         /* 放不下就换行 */
}
```

| 属性 | 作用 |
|---|---|
| `justify-content` | 主轴：`flex-start` / `center` / `space-between` / `space-around` |
| `align-items` | 交叉轴：`stretch` / `center` / `flex-start` |
| `flex: 1` | 子元素平分剩余空间 |
| `gap` | 子元素之间的间距（最好用） |

**垂直居中，三行搞定：**

```css
.parent { display: flex; justify-content: center; align-items: center; }
```

## 五、Grid：二维布局

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}
```

**这一句就能做出"自适应卡片墙"**——不用媒体查询。

| 场景 | 用哪个 |
|---|---|
| 一行内的排列 | **Flex** |
| 行列都要控制（比如照片墙） | **Grid** |

## 六、响应式：让手机也能看

```css
/* 默认手机样式 */
.card { width: 100%; }

/* 屏幕 ≥ 768px 时 */
@media (min-width: 768px) {
  .card { width: 48%; }
}

/* 屏幕 ≥ 1200px 时 */
@media (min-width: 1200px) {
  .card { width: 32%; }
}
```

::: tip 移动优先
先写小屏样式，再用 `min-width` 一层层加。

**反过来的话，样式会越写越乱。**
:::

## 七、三个常见效果

```css
/* 圆角卡片 + 阴影 */
.card {
  border-radius: 16px;
  box-shadow: 0 6px 24px rgba(0,0,0,.08);
  transition: transform .2s;
}
.card:hover { transform: translateY(-3px); }

/* 渐变背景 */
.hero {
  background: linear-gradient(135deg, #f2a170, #c95f4a);
}

/* 文字渐变色 */
.title {
  background: linear-gradient(90deg, #dd7a4e, #3f9d8f);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

## 八、调试 CSS 的方法

1. F12 打开开发者工具
2. 用"选择元素"箭头点中要查的元素
3. 右侧 Styles 面板**直接改数值**，实时看效果
4. 满意了再抄回代码文件

::: tip 被划线划掉的样式
表示**被更高优先级覆盖了**。看到划掉，就去查是不是有更具体的选择器。
:::

## 下一步

页面结构会了，让它动起来：[JavaScript 基础](42-js.html)。

