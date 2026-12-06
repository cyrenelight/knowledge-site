# 设计模式入门

> 不是要背 23 种，**是遇到"这个场景好像见过"时，有名字可叫。**

## 一、先放下"必须学"的执念

设计模式是**前人踩坑总结的名字**，不是技术门槛。

新手背 23 种模式，大概率是浪费时间——因为你没有对应的场景，背了也记不住，记住了也想不到用。

**正确顺序：先写代码 → 觉得别扭 → 发现"这里老是复制粘贴" → 才知道需要模式。**

## 二、单例：全局只有一个

**场景**：数据库连接池、全局配置、日志器——多份实例会出问题。

```js
let instance = null

function getConfig() {
  if (!instance) {
    instance = { apiUrl: '...', debug: false }
  }
  return instance
}
```

**前端的 axios 实例、Pinia 的 store，本质都是单例。**

## 三、工厂：把"创建"集中起来

**场景**：根据类型创建不同对象，创建逻辑复杂。

```js
function createButton(type) {
  if (type === 'primary') return new PrimaryButton()
  if (type === 'danger') return new DangerButton()
  return new Button()
}
```

**好处**：以后加一种按钮，只改这一处。

## 四、观察者：一个变了，通知所有关心它的

**场景**：数据变了，多个地方要更新。

```js
button.addEventListener('click', handler)   // 这就是观察者
```

**Vue 的响应式本质就是这个**：数据变了，通知所有依赖它的地方重新渲染。

理解了观察者，就理解了：
- 事件监听
- 发布订阅
- Vue 的依赖收集

## 五、策略：把 if-else 换成查表

**场景**：一堆并列的判断。

```js
// ❌ 越加越长
function getPrice(type) {
  if (type === 'vip') return 80
  if (type === 'svip') return 60
  if (type === 'normal') return 100
}

// ✅ 数据驱动
const PRICES = { vip: 80, svip: 60, normal: 100 }
function getPrice(type) {
  return PRICES[type] ?? 100
}
```

**这不只是好看——加新类型时你不用改函数逻辑。**

## 六、装饰器：不改原对象，加功能

**场景**：给函数加日志、加缓存、加重试，又不想改原函数。

```js
function withLogging(fn) {
  return function (...args) {
    console.log('调用', fn.name, args)
    return fn.apply(this, args)
  }
}

const safeFetch = withLogging(fetchData)
```

**中间件、高阶函数、Vue 的 composable，都是这个思路。**

## 七、什么时候该用

| 信号 | 该用的模式 |
|---|---|
| 写了很长的 if-else | 策略 |
| 到处 `new` 同一个东西 | 单例 |
| 改一个地方要改很多处 | 工厂 / 封装 |
| 加功能要改原代码 | 装饰器 |
| 一处变化要通知多处 | 观察者 |

::: warn 过度设计比没有设计更糟
**为了"将来可能需要"而抽象，是新手最容易犯的错。**

先写能跑的代码，**重复三遍再抽象**。
:::

## 八、一句话记住它们

```
单例   → 只能有一个
工厂   → 统一造
观察者 → 变了通知我
策略   → 用查表代替 if
装饰器 → 套一层，不改本体
```

## 延伸阅读

- 代码可读性：[代码规范](81-code-style.html)
- Vue 里的应用：[组合式 API 深入](118-vue-composition.html)
- 架构层面：[软件工程基础](171-software-eng.html)

## 下一步

怎么证明代码是对的：[测试入门](83-testing.html)。

