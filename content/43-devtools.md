# 浏览器开发者工具

> F12 打开的东西，**90% 的人只用过 10%。**

## 一、五个常用面板

| 面板 | 干什么 |
|---|---|
| **Elements** | 看 HTML 结构、改 CSS |
| **Console** | 看报错、执行 JS |
| **Sources** | 调试代码、打断点 |
| **Network** | 看请求、看加载时间 |
| **Application** | 看 Cookie / LocalStorage / 缓存 |

## 二、Elements：改样式

1. 点左上角的**箭头图标**（或 `Ctrl+Shift+C`）
2. 点页面上的元素
3. 右侧看到 HTML 和 CSS
4. **直接双击改数值**，实时生效

::: tip 被划掉的样式
说明被更高优先级覆盖了。

看右下角 **Computed** 能知道最终生效的是哪条。
:::

**常用操作**：

| 操作 | 快捷键 |
|---|---|
| 检查元素 | `Ctrl + Shift + C` |
| 编辑 HTML | 双击标签 |
| 加样式 | 右侧 Styles 面板点 `+` |
| 强制状态 | 右键元素 → `:hover` / `:focus` |

## 三、Console：最直接的求助

```js
document.querySelectorAll('.card').length
$0                      // 当前选中的元素
$$('.card')             // 类似 jQuery 的快捷选择
copy(obj)               // 复制对象到剪贴板
```

::: tip 报错先看 Console
红色那行就是错误。点右边文件链接能跳到出错代码行。

**看第一行，不是最后一行**（最后是调用栈）。
:::

## 四、Network：排查"为什么慢"

打开后刷新页面，看到所有请求。

| 列 | 看什么 |
|---|---|
| **Name** | 请求了什么 |
| **Status** | 200 成功 / 404 不存在 / 500 服务器错 |
| **Type** | document / xhr / img / css |
| **Size** | 多大 |
| **Time** | 多久 |

### 三个关键筛选

| 筛选 | 用途 |
|---|---|
| **Fetch/XHR** | 只看接口请求 |
| **Img** | 只看图片 |
| **JS / CSS** | 看资源 |

::: tip 判断"接口挂了"还是"前端挂了"
Network 里那个请求：

- **红的 / 4xx / 5xx** → 后端或地址问题
- **200 但页面不对** → 前端渲染问题

**这一眼能省半小时。**
:::

### 看请求详情

点某个请求：

| 标签 | 看什么 |
|---|---|
| **Headers** | 请求头、响应头、状态码 |
| **Payload** | 发了什么数据 |
| **Preview / Response** | 返回了什么 |

## 五、Application：看存储

| 项 | 是什么 |
|---|---|
| **Local Storage** | 持久化数据 |
| **Session Storage** | 会话数据 |
| **Cookies** | 登录态常见存放处 |
| **Cache Storage** | Service Worker 缓存 |

::: warn 清不掉的旧页面
「明明改了代码，页面还是旧的」——多半是缓存。

Application → Storage → **Clear site data**。
:::

## 六、Sources：打断点

1. 左侧找到文件
2. 在行号上点一下 = 打断点
3. 刷新页面，代码会停在断点
4. 右侧看变量、单步执行

**比 `console.log` 高级得多**，尤其是循环里出问题时。

## 七、手机模拟

点左上角的**手机图标**（`Ctrl+Shift+M`）。

可以：

- 选设备型号（iPhone / 安卓）
- 改屏幕尺寸
- 模拟慢速网络（Network → Throttling）

::: tip 响应式必查
写完页面一定用这个看一眼手机效果。

**很多"电脑上好好的"问题，就是这么发现的。**
:::

## 八、截图与定位小技巧

| 技巧 | 做法 |
|---|---|
| 元素截图 | 右键元素 → Capture node screenshot |
| 全页截图 | `Ctrl+Shift+P` → 输入 `screenshot` → 全页 |
| 查层级 | Elements 里悬停，页面上会高亮对应区域 |

## 九、几个救命场景

**① 页面白屏**
Console 看报错 → 通常是 JS 语法错误或资源 404。

**② 样式不生效**
Elements 看是不是被划掉了 → 提高选择器权重。

**③ 接口 404**
Network 看实际请求的 URL → 和你以为的可能不一样。

**④ 登录状态丢了**
Application 看 Cookie 有没有、过期时间。

## 下一步

前端写完了，怎么跑起来、怎么装依赖：[Node.js 与 npm](44-nodejs.html)。

