# TypeScript 入门

> JavaScript 加类型，**大项目少踩一半坑。**

## 一、先看一个真实场景

```js
function add(a, b) { return a + b }

add(1, 2)        // 3    ✅
add("1", 2)      // "12" 不报错，但结果不对
add({}, [])      // 运行时才炸
```

**JS 的错误要到运行时才暴露。**

```ts
function add(a: number, b: number): number { return a + b }

add("1", 2)   // 编辑器直接标红，根本不用运行
```

**这就是 TS 的全部价值：把错误提前到写代码的时候。**

## 二、基本类型

```ts
let name: string = "张三"
let age: number = 18
let ok: boolean = true
let list: number[] = [1, 2, 3]
let list2: Array<number> = [1, 2, 3]
```

| 类型 | 用在哪 |
|---|---|
| `any` | **关闭检查**（尽量别用） |
| `unknown` | 安全版 any（用之前要判断） |
| `void` | 函数没有返回值 |
| `never` | 永远不会返回（抛错/死循环） |

## 三、接口与类型别名

```ts
interface User {
  id: number
  name: string
  age?: number            // 可选
  readonly email: string  // 只读
}

type Point = { x: number; y: number }
```

| | interface | type |
|---|---|---|
| 扩展 | `extends` | `&` |
| 同名合并 | ✅ 自动合并 | ❌ |
| 联合类型 | ❌ | ✅ |

**对象用 interface，联合/工具类型用 type。**

## 四、联合类型与收窄

```ts
type Status = "loading" | "success" | "error"

function render(s: Status) {
  if (s === "loading") return "加载中"
  if (s === "success") return "成功"
  return "失败"
}
```

**只有这几种值，写错了编辑器立刻报红。**

**收窄**（union → 具体类型）：

```ts
function len(x: string | number) {
  if (typeof x === "string") return x.length   // 这里 x 是 string
  return String(x).length
}
```

## 五、函数类型

```ts
function add(a: number, b: number): number { return a + b }

const fn: (x: number) => string = (x) => String(x)

function greet(name: string, age = 18): string {
  return `${name} ${age}`
}
```

**可选参数 `?` 必须放在最后。**

## 六、泛型：类型也能当参数

```ts
function first<T>(arr: T[]): T | undefined {
  return arr[0]
}

first([1, 2])       // number
first(["a"])        // string
```

**常见用法**：

```ts
interface ApiResult<T> {
  code: number
  data: T
  message: string
}

type UserResult = ApiResult<User>
```

## 七、工具类型（写业务最常用）

| 类型 | 作用 |
|---|---|
| `Partial<T>` | 全部变可选 |
| `Required<T>` | 全部变必填 |
| `Pick<T, K>` | 挑几个字段 |
| `Omit<T, K>` | 去掉几个字段 |
| `Record<K, V>` | 键值映射 |

```ts
type UserPreview = Pick<User, "id" | "name">
type UserUpdate = Partial<Omit<User, "id">>
```

**为什么有用**：不用手写重复的接口。

## 八、在 Vue 里怎么用

```vue
<script setup lang="ts">
import { ref, computed } from 'vue'

interface Student {
  id: number
  name: string
  score: number
}

const list = ref<Student[]>([])

const avg = computed<number>(() =>
  list.value.length
    ? list.value.reduce((s, i) => s + i.score, 0) / list.value.length
    : 0
)

function add(item: Student): void {
  list.value.push(item)
}
</script>
```

**`ref<Student[]>` 这一句，就让 `list.value` 里的每一项都有提示。**

## 九、tsconfig 关键项

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "strict": true,
    "paths": { "@/*": ["src/*"] }
  }
}
```

::: tip 新项目直接开 strict
一开始报错会多，但**能挡住大量低级错误**。

老项目可以逐步开。
:::

## 十、常见坑

| 坑 | 说明 |
|---|---|
| 到处 `any` | 等于没用 TS |
| 滥用 `as` | 骗过编译器，运行时可能错 |
| 忽略 `null` | strict 会提醒 |
| 类型和值混用 | `interface` 不能当值 |
| 第三方库没类型 | 装 `@types/xxx` |

::: warn as 是"我保证"
```ts
const x = data as User    // 你保证 data 是 User
```

**但运行时不检查。** 它崩了，就是你保证错了。
:::

## 十一、要不要学

| 场景 | 建议 |
|---|---|
| 课程作业 | 可以不用 |
| 找前端工作 | **必须会** |
| 大型项目 | 必须 |

## 相关

- [JavaScript 基础](42-js.html)
- [Vue 第 5 课：模板与指令](vue05-template.html)
- [前端工程化](71-build.html)

