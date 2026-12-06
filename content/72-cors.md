# 接口联调与跨域

> 「后端说接口好了，我一请求就报错」——**多半是跨域。**

::: tip 前置知识
先看 [一次网页访问的完整过程](31-http.html)。
:::

## 一、同源策略是什么

浏览器规定：**只有同源（协议+域名+端口都一样）的页面才能互相请求。**

```
http://localhost:5173  →  http://localhost:3000   跨端口 = 跨域
http://a.com           →  https://a.com            跨协议 = 跨域
```

**为什么要有这个？** 防止你打开的坏网站偷你另一个网站的登录态。

## 二、跨域报错长什么样

```
Access to XMLHttpRequest at 'http://localhost:3000/api'
from origin 'http://localhost:5173' has been blocked by CORS policy
```

**关键词：CORS、blocked。**

::: warn 注意
报错是**浏览器拦的**，不是服务器拒绝。

用 Postman / curl 请求是通的，所以后端会说"我这边没问题"。
:::

## 三、三种解决方式

### ① 后端加响应头（推荐）

```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: GET,POST,PUT,DELETE
Access-Control-Allow-Headers: Content-Type,Authorization
```

Node/Express：

```js
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', '*');
  next();
});
```

### ② 开发时用代理（最省事）

Vite 配置 `vite.config.js`：

```js
export default {
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
}
```

**前端请求 `/api/xxx`，开发服务器替你转发。** 浏览器看不到跨域。

### ③ Nginx 反代（生产环境）

```nginx
location /api/ {
  proxy_pass http://127.0.0.1:3000/;
}
```

**前后端同域，没有跨域问题。**

## 四、预检请求（OPTIONS）

复杂请求（带自定义头、用 PUT/DELETE）会先发一个 `OPTIONS` 探路。

后端要能正确响应 `OPTIONS`，否则报错。

## 五、联调三步法

```
1. 用 curl / Postman 测：接口本身通不通
2. 浏览器 F12 → Network 看：请求发到哪了、返回什么
3. 对照报错：CORS / 404 / 500 / 超时
```

::: tip 别猜
F12 里那个请求的 **URL、方法、请求体、响应**，全都能看到。

**看完再改，比瞎试快十倍。**
:::

## 六、常见坑

| 现象 | 原因 |
|---|---|
| 预检 403 | 后端没处理 OPTIONS |
| 带 Cookie 报错 | 需要 `credentials: 'include'` + 后端 `Allow-Credentials` |
| 生产环境好了，开发环境不行 | 生产用了反代 |
| 代理不生效 | 路径没匹配上 |

## 下一步

直接用现成的组件：[UI 组件库](73-ui-lib.html)。

