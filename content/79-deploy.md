# 部署实战

> "我电脑上能跑"和"别人能访问"，**中间隔着一整套流程。**

## 一、先搞清楚你要部署什么

| 类型 | 产物 | 部署到哪 |
|---|---|---|
| 纯静态（HTML/CSS/JS） | 一个文件夹 | 静态托管 / nginx |
| 前端 SPA（Vue/React） | `dist/` | 静态托管 / nginx |
| 后端接口 | 一个常驻进程 | 服务器 + systemd |
| 前后端都要 | 两者都部署 | 同上 + 反代 |

**先分清类型，再选方案。**

## 二、先本地构建成功

```bash
npm run build
```

**产物在 `dist/`。**

::: danger 构建不过就别谈部署
先解决构建报错。

**`npm run dev` 能跑 ≠ `npm run build` 能过。**
:::

## 三、方案一：静态托管（最省事）

**Vercel / Netlify / GitHub Pages**

```
1. 代码推到 GitHub
2. 平台连仓库
3. 自动识别框架、自动构建
4. 得到网址
```

**每次 push 自动更新**——这就是"持续部署"。

**适合**：纯前端、个人项目、演示。

## 四、方案二：nginx（最常见）

### ① 传文件

```bash
scp -r dist/* root@服务器IP:/var/www/html/
```

### ② 装 nginx

```bash
sudo apt update
sudo apt install nginx
```

### ③ 配置

`/etc/nginx/sites-available/default`：

```nginx
server {
    listen 80;
    server_name 你的域名或IP;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### ④ 测试并重载

```bash
sudo nginx -t
sudo systemctl reload nginx
```

::: warn try_files 那行不能少
Vue/React 用 history 路由时，**刷新子页面会 404**。

`try_files ... /index.html` 就是把找不到的路径交给前端处理。
:::

## 五、后端怎么跑

**别用 `node index.js` 裸跑**——关掉 SSH 就停了。

### 方式一：pm2

```bash
npm install -g pm2
pm2 start index.js --name myapi
pm2 save
pm2 startup
```

### 方式二：systemd（更标准）

`/etc/systemd/system/myapi.service`：

```ini
[Unit]
Description=My API
After=network.target

[Service]
ExecStart=/usr/bin/node /var/www/api/index.js
Restart=always
User=www-data
WorkingDirectory=/var/www/api

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now myapi
```

**四个关键：绝对路径、非 root、崩溃重启、开机自启。**

## 六、前后端一起：反代

```nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:3000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

**前端和接口同域，跨域问题直接消失。**

::: warn 反代路径的斜杠
```nginx
proxy_pass http://127.0.0.1:3000/;   # /api/user → /user
proxy_pass http://127.0.0.1:3000;    # /api/user → /api/user
```

**多一个斜杠，路径就变了。**
:::

## 七、配 HTTPS

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d 你的域名
```

**自动申请、自动配置、自动续期。**

## 八、部署后检查清单

```
□ 域名能访问
□ HTTPS 正常（锁是绿的）
□ 刷新子页面不 404
□ 接口能通（F12 看）
□ 手机能打开
□ 静态资源不 404
□ 日志能看
```

## 九、出问题怎么查

| 现象 | 原因 |
|---|---|
| 502 Bad Gateway | 后端没起 / 端口不对 |
| 403 Forbidden | 文件权限 / 目录没 index |
| 404 | 路径不对 / try_files 没配 |
| 白屏 | 静态资源路径错（base） |
| 打开是旧页面 | 缓存 / 没重新构建 |

**看日志**：

```bash
sudo tail -f /var/log/nginx/error.log
journalctl -u myapi -f
```

## 十、回滚

```
1. 保留上一个版本的构建产物
2. 出问题 → 切回去
3. 排查 → 修 → 再发
```

**这就是为什么不要覆盖旧版本。**

## 十一、常见误区

| 误区 | 真相 |
|---|---|
| 本地能跑就能上线 | 打包后可能白屏 |
| 传源码上去 | 要传 dist |
| 上线不用备份 | 出事回不去 |
| 周五下午发布 | 出事没人 |

## 相关

- [nginx 配置详解](147-nginx.html)
- [Linux 第 8 课：实战搭网站](linux08-deploy.html)
- [Git Hooks 与 CI/CD](165-cicd.html)

