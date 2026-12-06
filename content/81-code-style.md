# 代码规范与可读性

> 代码是写给人看的，**顺便让机器执行。**

## 一、为什么规范值得认真对待

先说一个场景：

三个月后你打开自己写的文件，看到：

```js
const d = new Date()
let x = arr.filter(i => i.s === 1).map(i => i.n)
if (x.length > 0) { ... }
```

`d`、`x`、`i.s`、`i.n`——**你要花三分钟才能想起来这是"筛选已完成的项并取出名字"。**

这就是"可读性成本"。它不体现为 bug，但每天都在消耗你。

## 二、命名：第一个也是最有效的规则

| 类型 | 规则 | 例子 |
|---|---|---|
| 变量/函数 | 小驼峰 | `userName` `getUserById` |
| 类/组件 | 大驼峰 | `UserCard` |
| 常量 | 全大写 | `MAX_RETRY` |
| 布尔值 | 加 is/has/can | `isLoading` `hasPermission` |
| 事件处理 | handle + 事件 | `handleSubmit` |
| 文件 | 短横线或小驼峰 | `user-card.vue` |

::: warn 三条禁止
1. **拼音**：`dqcl`、`xs` 谁也看不懂
2. **单字母**（除循环变量）：`a`、`b`、`x`
3. **缩写**：`usr`、`msg`、`btn`——省两个字母，换来每次都要辨认
:::

**判断标准：名字念出来，别人能听懂是什么。**

## 三、函数：短，且只做一件事

```js
// ❌ 一个函数干五件事
function processOrder(order) {
  // 校验、算钱、扣库存、发通知、写日志
}

// ✅ 拆开
function validateOrder(order) {}
function calculateTotal(order) {}
function deductStock(order) {}
function notifyUser(order) {}
```

**一个函数超过 50 行，就该问自己："它能不能拆？"**

### 参数别太多

```js
// ❌ 六个参数，调用时根本记不住顺序
createUser('张三', 18, 'a@b.com', '138...', '北京', 'avatar.png')

// ✅ 用对象
createUser({ name: '张三', age: 18, email: 'a@b.com' })
```

## 四、减少嵌套：提前返回

```js
// ❌ 三层 if，读到最里面已经忘了条件
function check(user) {
  if (user) {
    if (user.age > 18) {
      if (user.verified) {
        return true
      }
    }
  }
  return false
}

// ✅ 一路往下，一屏看完
function check(user) {
  if (!user) return false
  if (user.age <= 18) return false
  if (!user.verified) return false
  return true
}
```

**这个技巧叫"卫语句"，是提升可读性最快的一招。**

## 五、注释：写"为什么"，不写"是什么"

```js
// ❌ 废话
// 把 i 加 1
i++

// ✅ 有价值
// 后端返回的页码从 0 开始，这里要转成从 1 开始显示
const page = res.page + 1
```

::: tip 什么时候必须写注释
① 这段代码看起来"多余"（但实际不能删）
② 用了不直观的写法（性能原因）
③ 有业务规则（比如"金额必须四舍五入到分"）
④ 修复了某个具体 bug（写上 issue 号）
:::

## 六、格式交给工具

**别在格式上跟人争论，让工具统一。**

| 语言 | 格式化工具 |
|---|---|
| JS/TS/Vue | Prettier |
| Python | Black |
| Go | gofmt |
| Java | google-java-format |

```bash
npm install -D prettier
npx prettier --write .
```

配合编辑器"保存时自动格式化"，你根本不用想这件事。

## 七、Vue 组件里的顺序

固定顺序，别人一眼能找到：

```vue
<script setup>
// 1. 常量
const MAX_ITEMS = 20

// 2. 响应式状态
const list = ref([])
const loading = ref(false)

// 3. 计算属性
const count = computed(() => list.value.length)

// 4. 方法
async function load() {}

// 5. 生命周期
onMounted(load)
</script>
```

## 八、几个"代码异味"

| 味道 | 说明 | 怎么改 |
|---|---|---|
| 复制粘贴三遍以上 | 该抽函数 | 提取公共函数 |
| 函数超过 50 行 | 职责太多 | 拆 |
| 嵌套超过 3 层 | 难读 | 提前返回 |
| 魔法数字 | `if (status === 3)` | 定义常量 |
| 注释掉的代码 | 占地方 | 删掉，Git 里有 |
| 布尔参数 | `render(true, false)` | 用对象或拆函数 |

## 九、规范不是教条

::: tip 一条判断标准
**规范是为了让人更快看懂，不是为了好看。**

如果某条规则在你的场景里让代码更难懂，就可以不遵守——但要全项目一致。
:::

## 延伸阅读

- 更细的工程实践：[版本与发布](84-release.html)
- 测试怎么配合：[测试入门](83-testing.html)
- 审查别人的代码：[团队协作](96-team.html)

## 下一步

代码怎么证明是对的：[测试入门](83-testing.html)。

