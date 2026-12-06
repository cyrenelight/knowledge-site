# HTTP 缓存

> 用户第二次打开页面，**应该几乎是瞬间的。**

::: tip 前置知识
先看 [一次网页访问的完整过程](31-http.html)。
:::

## 一、两种缓存

| 类型 | 判断依据 | 结果 |
|---|---|---|
| **强缓存** | 浏览器自己判断，**不问服务器** | 直接用本地文件 |
| **协商缓存** | 问服务器"变了吗" | 没变 → 304，用本地 |

**强缓存快，协商缓存准。**

## 二、强缓存的两个头

```
Cache-Control: max-age=31536000
Expires: Wed, 21 Oct 2026 07:28:00 GMT
```

| 头 | 说明 |
|---|---|
| `Cache-Control` | 相对时间（秒），**优先** |
| `Expires` | 绝对时间，老写法 |

### 常见值

| 值 | 含义 |
|---|---|
| `no-store` | 完全不缓存 |
| `no-cache` | 可以存，但**每次都要验证** |
| `max-age=3600` | 1 小时内直接用 |
| `public` | 可被 CDN 缓存 |
| `private` | 只浏览器缓存 |

::: warn no-cache ≠ 不缓存
`no-store` 才是完全不存。

`no-cache` 是"存但要问一下"——它其实属于协商缓存。
:::

## 三、协商缓存的两个组合

**① ETag + If-None-Match**（内容指纹）

```
响应：ETag: "abc123"
下次请求：If-None-Match: "abc123"
没变 → 304 Not Modified
```

**② Last-Modified + If-Modified-Since**（时间）

```
响应：Last-Modified: Wed, 05 Dec 2026 10:00:00 GMT
下次请求：If-Modified-Since: 同时间
没变 → 304
```

**ETag 更精确**（同一秒改了内容也能发现）。

## 四、实际策略（重点）

**静态资源带哈希 + 长缓存：**

```
/assets/index-a1b2c3.js
Cache-Control: public, max-age=31536000, immutable
```

内容一变，文件名就变，**所以可以设一年**。

**HTML 不缓存（或短缓存）：**

```
index.html
Cache-Control: no-cache
```

**因为 HTML 里引用的文件名会变**，必须每次拿到最新的。

::: tip 这是现代前端的标准做法
```
HTML：no-cache
JS/CSS/图片（带哈希）：max-age=1年
```

用户每次拿到最新 HTML，静态资源却永远走缓存。
:::

## 五、Nginx 配置示例

```nginx
# HTML 不缓存
location ~* \.html$ {
    add_header Cache-Control "no-cache";
}

# 带哈希的静态资源，长缓存
location ~* \.(js|css|woff2|png|jpg|svg)$ {
    add_header Cache-Control "public, max-age=31536000, immutable";
}
```

## 六、缓存的三种"奇怪现象"

### ① 改了代码，页面没变

**原因**：文件名没变（没用哈希），浏览器用了旧缓存。

**解决**：`Ctrl + F5` 强制刷新；或者给资源加版本号。

### ② 用户看到旧页面，清缓存才好

**原因**：HTML 被缓存了。

**解决**：给 HTML 设 `no-cache`。

### ③ 手机上有问题，电脑正常

**原因**：手机缓存更顽固（尤其微信内置浏览器）。

**解决**：加查询参数 `?v=20261205` 强制更新。

## 七、CDN 与缓存

```
用户 → CDN 节点 → 源站
      （有缓存就直接返回）
```

| 场景 | 建议 |
|---|---|
| 图片、JS、CSS | 长缓存 + 版本化 |
| API 接口 | 不缓存，或短缓存 |
| 用户私有数据 | `private`，别让 CDN 存 |

## 八、验证方法

F12 → Network：

| 列/字段 | 看什么 |
|---|---|
| `Size` 显示 `(disk cache)` | 命中强缓存 |
| `Status` 是 `304` | 命中协商缓存 |
| `Cache-Control` | 响应头里的策略 |

**右键请求 → Headers，能看到完整的缓存头。**

## 九、到底该缓存多久

| 资源 | 建议 |
|---|---|
| 带哈希的 JS/CSS | 1 年 |
| 图片（不常变） | 30 天 |
| HTML | 不缓存 |
| API 数据 | 按业务（几秒到几分钟） |
| 用户信息 | 不缓存 |

::: warn 缓存是双刃剑
缓存太久 → 用户看到旧内容。

不缓存 → 每次都慢。

**关键是给"会变的东西"加上版本号。**
:::

## 下一步

Git 那些进阶操作：[Git 深入](113-git-deep.html)。

