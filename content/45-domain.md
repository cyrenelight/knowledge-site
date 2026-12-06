# 域名、DNS 与建站

> 从"我电脑上能跑"到"别人能访问"，中间隔着这几件事。

## 一、一个网址是怎么工作的

```
你输入 www.example.com
   ↓ DNS 解析成 123.45.67.89
   ↓ 浏览器连 123.45.67.89 的 443 端口
   ↓ 服务器返回网页
```

## 二、域名的结构

```
www.example.com.
 ↑    ↑     ↑  ↑
 子域 主域 顶级域 根
```

| 部分 | 说明 | 例子 |
|---|---|---|
| 顶级域 (TLD) | `.com` `.cn` `.org` `.net` | 通用 |
| 主域 | 你买的那部分 | `example` |
| 子域 | 自己随便加 | `www` `blog` `api` |

::: tip 子域不用另买
买了 `example.com`，`blog.example.com`、`api.example.com` 都能免费用。
:::

## 三、DNS 记录类型

| 类型 | 作用 | 例子 |
|---|---|---|
| **A** | 域名 → IPv4 | `@ → 123.45.67.89` |
| **AAAA** | 域名 → IPv6 | |
| **CNAME** | 域名 → 另一个域名 | `www → example.com` |
| **MX** | 邮件服务器 | |
| **TXT** | 验证/说明文本 | 域名验证、SPF |
| **NS** | 指定由哪台 DNS 服务器管 | |

**新手只需要会 A 和 CNAME。**

## 四、建站的四种方式

| 方式 | 成本 | 适合 |
|---|---|---|
| **GitHub Pages** | 免费 | 静态网页、作品集 |
| **静态托管**（Vercel / Netlify） | 免费额度 | 前端项目 |
| **云服务器**（ECS/轻量） | 几十~几百/年 | 需要后端 |
| **本地电脑 + 内网穿透** | 免费 | 临时演示 |

### GitHub Pages（最简单）

1. 把网页推到仓库
2. Settings → Pages → 选分支
3. 得到 `https://用户名.github.io/仓库名/`

**不需要买服务器，不需要域名。**

### 静态托管（Vercel）

1. 注册，连 GitHub 账号
2. 选仓库 → 自动识别框架
3. 自动构建、自动部署，给你一个网址

**每次 push 自动更新**，这就是"持续部署"。

### 云服务器

```
买服务器（1核2G 够用）→ 装系统（Ubuntu）→
装 nginx → 把打包好的 dist 传上去 → 配域名解析
```

常用的还有宝塔面板（图形化管理）。

## 五、备案（中国大陆要注意）

::: warn 域名指向国内服务器必须备案
在中国大陆，**域名解析到境内服务器**需要 ICP 备案。

- 不备案：80/443 端口会被拦
- 备案：需要主体信息、拍照核验，耗时 1~3 周

**如果只是学习/演示，用 GitHub Pages 或境外服务器就不涉及备案。**
:::

## 六、HTTPS 证书

现在的浏览器对 http 会标"不安全"。

| 方案 | 成本 |
|---|---|
| **Let's Encrypt** | 免费，90 天自动续 |
| 云厂商免费证书 | 免费，一年 |
| 付费证书 | 几百~几千/年 |

用 nginx + certbot：

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d 你的域名
```

**它会自动配置证书、自动续期。**

## 七、部署一个 Vue 项目（完整流程）

```bash
# 1. 本地打包
npm run build          # 生成 dist/

# 2. 传到服务器
scp -r dist/* 用户名@服务器IP:/var/www/html/

# 3. 服务器上装 nginx
sudo apt install nginx

# 4. 配置指向
# /etc/nginx/sites-available/default 改 root 指向 /var/www/html

# 5. 重启
sudo systemctl restart nginx
```

::: tip 前端路由的坑
Vue Router 用 history 模式时，刷新子页面会 404。

nginx 要加：

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```
:::

## 八、CDN：让全国都变快

服务器在一个地方，远的用户就慢。

**CDN 把静态文件复制到各地节点**，用户就近取。

| 服务 | 说明 |
|---|---|
| Cloudflare | 免费额度大，全球节点 |
| 阿里云 CDN | 国内快，需要备案 |
| jsDelivr | 免费加速开源库 |

## 九、一条完整的建站清单

```
□ 买个域名（可选）
□ 有个能跑的项目（npm run build 通过）
□ 选托管方式（Pages / Vercel / 服务器）
□ 配 DNS 解析
□ 配 HTTPS
□ 测试手机访问
□ 加 404 页面
□ 加访问统计（可选）
```

## 下一步

服务器怎么远程操作：[SSH 远程连接](46-ssh.html)。

