# CSS 选择器与优先级

> 样式不生效，**90% 是优先级的问题。**

::: tip 前置知识
先看 [HTML 与 CSS 深入](41-html-css.html)。
:::

## 一、五类基础选择器

```css
* { }                通配，所有元素（慎用，性能差）
p { }                元素选择器
.card { }            类选择器（最常用）
#top { }             id 选择器（一个页面只能有一个）
a:hover { }          伪类
```

## 二、组合选择器

| 写法 | 含义 | 例子 |
|---|---|---|
| `A B` | 后代（任意层级） | `.card p` |
| `A > B` | 直接子元素 | `.list > li` |
| `A + B` | 紧邻的下一个兄弟 | `h2 + p` |
| `A ~ B` | 后面所有兄弟 | `h2 ~ p` |
| `A, B` | 并列 | `h1, h2` |

**`>` 和空格差很多**：前者只选直接子级。

## 三、属性选择器

```css
input[type="text"] { }
a[href^="https"] { }      以 https 开头
a[href$=".pdf"] { }       以 .pdf 结尾
a[href*="github"] { }     包含 github
```

**按特征选中元素**，比加类名灵活。

## 四、伪类：按状态选

| 伪类 | 什么时候 |
|---|---|
| `:hover` | 鼠标悬停 |
| `:focus` | 获得焦点 |
| `:active` | 正在点击 |
| `:first-child` | 是第一个子元素 |
| `:last-child` | 是最后一个 |
| `:nth-child(2n)` | 第偶数个 |
| `:not(.active)` | 排除 |

```css
li:nth-child(odd) { background: #f7f7f7; }   /* 隔行变色 */
```

## 五、伪元素：造内容

```css
h2::before { content: "▍"; }
.clearfix::after { content: ""; display: block; clear: both; }
p::first-line { font-weight: 700; }
```

**`::before` / `::after` 不写在 HTML 里，但能显示。**

## 六、优先级（重点）

权重从高到低：

```
!important  >  行内 style  >  #id  >  .class/:hover/[attr]  >  元素
```

用"三位数"估算法：

| 选择器 | 权重 |
|---|---|
| `p` | 0,0,1 |
| `.card` | 0,1,0 |
| `#top` | 1,0,0 |
| `div.card > p` | 0,1,2 |

**逐位比较，不进制转换**——11 个类名也比不过 1 个 id。

::: warn !important 的代价
它会把这条规则抬到最高优先级，**后面再也覆盖不掉**。

用它一次，以后都要用它。**能加类名就别用 important。**
:::

## 七、为什么样式不生效

按顺序查：

```
1. 选择器写对了吗（名字拼错、大小写）
2. 被更高优先级覆盖了吗（F12 看划掉的）
3. 属性拼错了吗（backgroud → background）
4. 单位漏了吗（width: 100 无效）
5. 元素根本不存在吗（JS 渲染的，看 DOM）
```

::: tip F12 是唯一可靠的方法
点中元素，右侧 Styles 面板：

- **划掉的** = 被覆盖
- **灰色的** = 无效属性
- **最下面的** = 最终生效值
:::

## 八、三个实用写法

```css
/* 只选有内容的空元素 */
div:empty { display: none; }

/* 选中除了第一个之外的所有 */
.item:not(:first-child) { margin-top: 8px; }

/* 鼠标悬停时显示子元素 */
.card:hover .actions { opacity: 1; }
```

## 下一步

选择器会了，看盒子怎么算：[盒模型与尺寸](109-css-box.html)。

