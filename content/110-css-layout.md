# 布局：Flex 与 Grid

> 现代 CSS 布局，**这两个就够用了。**

::: tip 前置知识
先看 [盒模型与尺寸](109-css-box.html)。
:::

## 一、Flex：一维排列

```css
.row {
  display: flex;
  gap: 16px;
  justify-content: space-between;   /* 主轴 */
  align-items: center;              /* 交叉轴 */
}
```

### 主轴方向

```css
flex-direction: row;        /* 默认：横着排 */
flex-direction: column;     /* 竖着排 */
```

**改方向后，justify 和 align 的作用轴会互换。**

### 对齐方式

| 值 | 效果 |
|---|---|
| `flex-start` | 起点对齐 |
| `center` | 居中 |
| `flex-end` | 终点对齐 |
| `space-between` | 两端对齐，中间均分 |
| `space-around` | 每项两侧有间距 |
| `space-evenly` | 所有间距相等 |

### 子元素控制

```css
.item { flex: 1; }         平分剩余空间
.item { flex: 0 0 200px; } 不伸不缩，固定 200px
.item { flex-grow: 2; }    占两份
.item { order: -1; }       排到最前
.item { align-self: flex-end; }  单独对齐
```

::: tip flex: 1 是什么
`flex: 1` = `flex-grow:1; flex-shrink:1; flex-basis:0%`

**三个子元素都 `flex:1`，就是三等分。**
:::

## 二、Grid：二维网格

```css
.grid {
  display: grid;
  grid-template-columns: 200px 1fr 1fr;   /* 三列 */
  grid-template-rows: auto 1fr;
  gap: 16px;
}
```

### 常用写法

```css
/* 三等分 */
grid-template-columns: repeat(3, 1fr);

/* 自适应卡片墙（最常用） */
grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));

/* 自适应（不留空位） */
grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
```

::: tip auto-fill 和 auto-fit 的区别
- `auto-fill`：留空位（有空间就占格子，即使没内容）
- `auto-fit`：不留空位（内容少时就拉伸填满）

**做卡片墙通常用 auto-fit。**
:::

### 跨行跨列

```css
.header { grid-column: 1 / -1; }    横跨所有列
.side   { grid-row: 1 / 3; }        竖跨两行
```

### 命名区域（直观）

```css
.layout {
  display: grid;
  grid-template-areas:
    "header header"
    "side   main"
    "footer footer";
  grid-template-columns: 220px 1fr;
}
.header { grid-area: header; }
.side   { grid-area: side; }
.main   { grid-area: main; }
```

**一眼看出页面结构。**

## 三、怎么选

| 场景 | 用哪个 |
|---|---|
| 一行按钮/导航 | Flex |
| 卡片列表（要换行） | Grid |
| 页面整体框架 | Grid |
| 居中一个元素 | 都行（Flex 更简单） |
| 表格样式布局 | Grid |

**不用纠结：能用 Flex 就用 Flex，需要行列同时控制才上 Grid。**

## 四、常见布局套路

### ① 两栏（左固定右自适应）

```css
.layout { display: flex; }
.side { width: 240px; flex: 0 0 240px; }
.main { flex: 1; min-width: 0; }
```

::: warn min-width: 0 不能少
不加的话，右边内容太长（比如代码块）会把布局撑破。

**这是 Flex 布局最常见的坑。**
:::

### ② 三栏（中间自适应）

```css
.layout { display: flex; }
.left, .right { flex: 0 0 200px; }
.center { flex: 1; }
```

### ③ 等高卡片

```css
.list { display: flex; }
.card { flex: 1; display: flex; flex-direction: column; }
.card .foot { margin-top: auto; }   /* 底部对齐 */
```

### ④ 圣杯布局（头尾 + 中三栏）

```css
body {
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}
```

`1fr` 让中间自动填满剩余高度。

## 五、position：定位

| 值 | 行为 |
|---|---|
| `static` | 默认，正常流 |
| `relative` | 相对自己原位置偏移（**仍占位**） |
| `absolute` | 相对最近的定位祖先（**脱离文档流**） |
| `fixed` | 相对视口固定 |
| `sticky` | 滚动到阈值就粘住 |

```css
.parent { position: relative; }
.badge {
  position: absolute;
  top: 8px; right: 8px;
}
```

::: tip sticky 的用法
```css
.toc { position: sticky; top: 0; }
```

滚到顶部就粘住，做侧边目录、表头固定很方便。

**父元素不能有 overflow:hidden，否则失效。**
:::

## 六、z-index 层级

```css
.modal { z-index: 1000; }
```

**只对定位元素（relative/absolute/fixed/sticky）生效。**

层级比较发生在"同一个层叠上下文"内——父元素如果创建了新上下文（比如有 `transform`），子元素的 z-index 就只在父级内部比。

## 下一步

屏幕大小不同怎么办：[响应式设计](111-css-responsive.html)。

