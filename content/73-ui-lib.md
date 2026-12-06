# UI 组件库：为什么几乎没人从零写按钮

> 你以为是在"省时间"，**其实是在省一整年的调试。**

## 一、从零写一个按钮有多难

看起来很简单：

```html
<button class="btn">按钮</button>
```

但一个能用的按钮要考虑：

| 问题 | 你要处理 |
|---|---|
| 主按钮/次按钮/危险按钮 | 三套样式 |
| 悬停/按下/禁用 | 三种状态 |
| 加载中 | 转圈 + 禁止点击 |
| 图标按钮 | 图标与文字间距 |
| 不同尺寸 | 小/中/大 |
| 键盘可访问 | focus 样式、Enter 触发 |
| 屏幕阅读器 | aria 属性 |

**一个组件库里的按钮，背后是几十行 CSS + 无障碍处理。**

## 二、组件库给你的真正价值

| 价值 | 说明 |
|---|---|
| **一致性** | 全站按钮长得一样 |
| **无障碍** | 键盘、读屏器能用 |
| **边界情况** | 长文本、空数据、加载失败都有处理 |
| **可维护** | 有文档、有社区、有更新 |

**你省的不是"写样式"的时间，是"想到这些情况"的时间。**

## 三、Vue 生态怎么选

| 库 | 风格 | 适合 |
|---|---|---|
| **Element Plus** | 企业后台 | 管理系统（最常用） |
| **Ant Design Vue** | 企业中台 | 数据密集页面 |
| **Naive UI** | 轻量、TypeScript 友好 | 新项目、喜欢简洁 |
| **Vant** | 移动端 | 微信 H5、手机页面 |
| **Tailwind CSS** | 原子化 CSS，不是组件库 | 想完全自定义 |

::: tip 选型建议
**做后台选 Element Plus，做手机页选 Vant，想自己设计就 Tailwind。**

别纠结太久，都能满足需求。
:::

## 四、Element Plus 上手

```bash
npm install element-plus
```

全局引入：

```js
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
app.use(ElementPlus)
```

用起来：

```vue
<el-button type="primary" @click="save">保存</el-button>
<el-table :data="list">
  <el-table-column prop="name" label="姓名" />
</el-table>
```

**不用写一行 CSS，样式已经是调好的。**

## 五、最值得先学的四个组件

| 组件 | 为什么重要 |
|---|---|
| `el-table` | 后台 80% 的页面都是表格 |
| `el-form` | 表单校验能省大量代码 |
| `el-dialog` | 弹窗，几乎所有增删改都要用 |
| `el-message` | 操作反馈，用户需要知道"成功了没" |

### 表单校验

```js
const rules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' },
    { min: 2, max: 12, message: '2~12 个字符', trigger: 'blur' }
  ]
}
```

```vue
<el-form :model="form" :rules="rules" ref="formRef">
  <el-form-item label="姓名" prop="name">
    <el-input v-model="form.name" />
  </el-form-item>
</el-form>
```

**校验逻辑写在配置里，不用手写 if。**

## 六、体积问题

全量引入会把整个库打进包（几百 KB）。

**按需引入**：

```js
import { ElButton, ElTable } from 'element-plus'
app.use(ElButton).use(ElTable)
```

或者用 `unplugin-vue-components` 自动按需（推荐）。

::: tip 这一项影响首屏
全量引入 + 没用代码分割，首屏可能多出 300KB。

**见 [前端性能优化](74-performance.html)。**
:::

## 七、组件库的三个坑

### ① 样式覆盖困难

组件库样式优先级高，直接改 class 常常不生效。

```css
/* 用 :deep() 穿透 scoped */
:deep(.el-button) {
  border-radius: 8px;
}
```

### ② 升级可能破坏

大版本升级经常改 props 名和 DOM 结构。

**锁版本，升级前看 CHANGELOG。**

### ③ 过度依赖

简单的东西（一个标签、一行分隔线）也用组件，反而累赘。

**能用一行 CSS 解决的，就别引组件。**

## 八、什么时候不该用组件库

| 场景 | 原因 |
|---|---|
| 设计感很强的官网 | 组件库风格太"后台" |
| 极小的页面 | 引库不划算 |
| 有严格设计规范 | 要完全自定义 |
| 学习阶段 | 先用原生写几个，理解原理 |

## 延伸阅读

- 表单细节：[表单与校验](125-vue-form.html)
- 项目实战：[项目实战](126-vue-project.html)
- 体积优化：[前端性能优化](74-performance.html)

## 下一步

表单怎么做：[表单与校验](125-vue-form.html)。

