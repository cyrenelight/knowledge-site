# 小程序入门

> 不用下载就能用，**国内很常见的一种应用形态。**

::: tip 前置知识
先看 [网页三件套](11-web-basic.html)、[Vue 是什么](12-vue.html)。
:::

## 一、小程序是什么

运行在微信/支付宝里的"轻应用"。

| 特点 | 说明 |
|---|---|
| 免安装 | 扫一下就能用 |
| 有平台能力 | 支付、分享、定位 |
| 体积小 | 主包 ≤ 2MB |
| 审核 | 上线要过平台审核 |

## 二、技术栈

```
WXML  ≈ HTML（标签不一样）
WXSS  ≈ CSS
JS    ≈ JavaScript
JSON  ≈ 配置
```

**会前端，学小程序很快。**

## 三、项目结构

```
pages/
  index/
    index.wxml
    index.wxss
    index.js
    index.json
app.js
app.json
app.wxss
```

## 四、一个页面

```html
<!-- index.wxml -->
<view class="card">
  <text>{{ title }}</text>
  <button bindtap="onTap">点我</button>
</view>
```

```js
// index.js
Page({
  data: { title: '你好' },
  onTap() {
    this.setData({ title: '被点了' })
  }
})
```

| 概念 | 说明 |
|---|---|
| `data` | 页面数据 |
| `setData` | **唯一**能更新视图的方法 |
| `bindtap` | 点击事件 |

::: warn 不能直接改 data
```js
this.data.title = 'x'          // ❌ 视图不更新
this.setData({ title: 'x' })   // ✅
```
:::

## 五、常用组件

| 组件 | 作用 |
|---|---|
| `view` | 类似 div |
| `text` | 文本 |
| `image` | 图片 |
| `scroll-view` | 可滚动区域 |
| `swiper` | 轮播 |
| `button` | 按钮 |
| `input` | 输入框 |

## 六、请求

```js
wx.request({
  url: 'https://api.example.com/list',
  success: (res) => {
    this.setData({ list: res.data })
  }
})
```

::: danger 域名要备案并配置
小程序只能请求**已配置的白名单域名**，且必须 HTTPS。

**开发时可以在设置里关闭校验，上线前必须配。**
:::

## 七、登录

```
1. wx.login() 拿 code
2. 后端用 code + appid + secret 换 openid
3. 后端签发自己的 token
4. 之后带 token 请求
```

## 八、跨端方案

| 方案 | 说明 |
|---|---|
| 原生 | 性能最好，各平台要写两遍 |
| **uni-app** | Vue 语法，一套代码多端 |
| Taro | React 语法，多端 |
| 原生 + 分包 | 体积优化 |

**想快就用 uni-app。**

## 九、上线流程

```
1. 注册小程序（企业/个人）
2. 拿到 AppID
3. 开发 + 真机调试
4. 上传代码
5. 提交审核（1~7 天）
6. 发布
```

## 十、常见坑

| 坑 | 说明 |
|---|---|
| 包体积超 2MB | 用分包 / 压缩图片 |
| 域名没配 | 请求全部失败 |
| rpx 单位 | 750rpx = 屏幕宽 |
| 真机和模拟器不一致 | 一定真机测 |

## 十一、要不要学

| 场景 | 建议 |
|---|---|
| 找前端工作 | 加分项 |
| 做校园项目 | 很实用 |
| 个人产品 | 门槛低，好传播 |

## 下一步

office 自动化：[办公自动化](195-office-auto.html)。

