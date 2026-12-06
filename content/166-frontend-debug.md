# 前端排错实战

> 前端报错看着吓人，**其实套路就那几个。**

::: tip 前置知识
先看 [浏览器开发者工具](43-devtools.html)、[调试与排错思维](80-debug.html)。
:::

## 一、五类常见问题

```
① 页面白屏
② 样式不对
③ 点击没反应
④ 接口报错
⑤ 打包后不正常
```

## 二、白屏怎么查

```
1. F12 → Console，看有没有红字
2. Network，看 JS 有没有 404
3. 看 Elements，body 里有没有内容
```

| 现象 | 原因 |
|---|---|
| Console 有 `Unexpected token` | 语法错误 / 浏览器不支持 |
| 资源 404 | 路径错（尤其打包后） |
| 只显示 HTML 骨架 | JS 报错，没挂载 |
| `Cannot read property of undefined` | 数据没拿到就渲染了 |

::: tip 白屏第一步永远是看 Console
**不打开控制台就问"为什么白了"，等于闭着眼睛修车。**
:::

## 三、样式不对

```
1. F12 选中元素
2. 看 Styles 面板
3. 划掉的 = 被覆盖
4. 灰色的 = 语法错误/无效
```

常见原因：

| 原因 | 排查 |
|---|---|
| 优先级不够 | 提高选择器权重 |
| 作用域问题 | `scoped` 导致选择不到 |
| 被全局样式覆盖 | 看最终生效值 |
| 类名拼错 | 对比代码与 DOM |

::: warn Vue 的 scoped
`<style scoped>` 只作用于当前组件。

**想改子组件内部样式，用 `:deep()`。**
:::

## 四、点击没反应

```
1. 事件绑定了吗（写没写 @click）
2. 方法名对得上吗
3. 有报错吗（Console）
4. 被别的元素挡住了吗（Elements 看层级）
5. 是 disabled 状态吗
```

**加一句 `console.log` 最快确认。**

## 五、接口问题

```
1. Network 里有没有发出去
2. URL 对不对（大小写、斜杠）
3. 方法对不对（GET/POST）
4. 参数格式对不对
5. 请求头有没有（token）
6. 响应是什么
```

| 状态 | 方向 |
|---|---|
| 404 | 地址错 |
| 401 | 没登录/token 过期 |
| 403 | 没权限 |
| 500 | 后端错 |
| CORS 报错 | 跨域 |
| 无请求 | 代码没执行到 |

## 六、打包后不正常

**开发正常，build 后出问题** —— 三个常见原因：

| 现象 | 原因 | 解决 |
|---|---|---|
| 白屏 | 资源路径绝对 | `base: './'` |
| 刷新 404 | history 模式 | nginx `try_files` |
| 环境变量没生效 | 前缀不对 | 检查前缀 |

## 七、Vue 特有

| 报错 | 原因 |
|---|---|
| `Property "xxx" was accessed during render but is not defined` | 模板用了没定义的变量 |
| `Avoid mutating a prop directly` | 直接改 props |
| `Maximum recursive updates exceeded` | watch/computed 死循环 |
| `Failed to resolve component` | 组件没引入 / 没注册 |

## 八、调试技巧

```js
console.log(变量)             普通
console.table(数组)           表格
console.time/timeEnd          计时
debugger                      断点
JSON.stringify(obj, null, 2)  看对象
```

**F12 → Sources 里可以打断点，比 console.log 强。**

## 九、排查顺序（背下来）

```
1. Console 有没有红字
2. Network 请求成不成功
3. 数据有没有拿到
4. 模板有没有渲染
5. 样式对不对
```

**按这个顺序，90% 的问题能定位。**

## 十、几个真实场景

**① 数据拿到了但页面不显示**

```
检查：是不是 ref 忘了 .value（在 JS 里）
     是不是 v-for 的 key 有问题
     是不是 v-if 条件写反了
```

**② 改了代码页面没变**

```
检查：热更新失效 → 重启 dev server
     浏览器缓存 → Ctrl+F5
```

**③ 手机上正常，电脑上不对（或反过来）**

```
检查：响应式断点
     浏览器兼容性
     缓存的旧版本
```

## 下一步

开始做饭：[做饭入门](167-cooking.html)。

