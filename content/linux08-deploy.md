# 第 8 课：实战——用 nginx 跑一个网站

> 前七课都是零件。**这一课把它们装成一台能用的网站服务器。**

## 这一课在整条路的哪里

```
第6课 进程与服务
第7课 网络与远程
第8课 实战：搭网站 ← 终点
```

## 一、目标

```
在 Linux 上：
1. 装 nginx
2. 放一个自己的网页
3. 让局域网能访问
4. 会看日志、会排错
```

## 二、第一步：装 nginx

```bash
sudo apt update
sudo apt install nginx
```

**装完自动就启动了。**

验证：

```bash
systemctl status nginx
ss -lntp | grep 80
curl http://localhost
```

**会返回一段 HTML（nginx 的欢迎页）。**

::: tip 也可以访问看看
Windows 浏览器打开 `http://localhost:80`。

**WSL2 会自动转发到 Windows 的 localhost。**
:::

## 三、第二步：放自己的网页

**nginx 的默认网站目录**：

```bash
ls /var/www/html
```

把里面的 `index.nginx-debian.html` 换成你自己的：

```bash
sudo rm /var/www/html/index.nginx-debian.html

sudo tee /var/www/html/index.html > /dev/null <<'EOF'
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>我的第一个网站</title>
  <style>
    body { font-family: sans-serif; text-align: center; padding: 80px; background: #fdfaf5; }
    h1 { color: #dd7a4e; }
  </style>
</head>
<body>
  <h1>网站跑起来了</h1>
  <p>这台 Linux 正在对外提供网页。</p>
</body>
</html>
EOF
```

刷新浏览器，**看到你自己的页面了。**

::: warn 权限问题
如果显示 403，检查文件权限：

```bash
sudo chown -R www-data:www-data /var/www/html
sudo chmod -R 755 /var/www/html
```
:::

## 四、第三步：理解 nginx 的配置

配置文件在 `/etc/nginx/`：

```
nginx.conf              主配置
sites-available/        可用站点
sites-enabled/          启用的（软链到 available）
```

默认站点 `sites-available/default`：

```nginx
server {
    listen 80;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

| 行 | 意思 |
|---|---|
| `listen 80` | 监听 80 端口 |
| `root` | 网页文件放哪 |
| `index` | 默认首页 |
| `try_files` | 找不到就 404 |

## 五、第四步：加一个自己的站点（可选）

```bash
sudo tee /etc/nginx/sites-available/mysite > /dev/null <<'EOF'
server {
    listen 8080;
    server_name _;
    root /var/www/mysite;
    index index.html;
}
EOF

sudo mkdir -p /var/www/mysite
sudo cp /var/www/html/index.html /var/www/mysite/

sudo ln -s /etc/nginx/sites-available/mysite /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

访问 `http://localhost:8080` 就是新站点。

::: tip `nginx -t` 必须敲
它检查配置语法。

**配置写错直接 reload 会导致 nginx 起不来。**
:::

## 六、第五步：从别的电脑访问

**如果 nginx 跑在虚拟机（小紫）里：**

1. 虚拟机网络设成**桥接**或**端口转发**
2. 查虚拟机 IP：`ip addr`
3. Windows 浏览器打开 `http://虚拟机IP`

**如果 nginx 跑在 WSL（小蓝）里：**

直接 `http://localhost`（WSL2 自动转发）。

::: warn 访问不了先查这三样
1. `ss -lntp | grep 80` —— nginx 在听吗
2. `sudo ufw status` —— 防火墙放行了吗
3. 服务绑的是 `0.0.0.0` 还是 `127.0.0.1`
:::

## 七、第六步：看日志

```bash
sudo tail -f /var/log/nginx/access.log    # 谁访问了
sudo tail -f /var/log/nginx/error.log     # 出什么错
```

**access.log 一行一个请求：**

```
192.168.1.5 - - [05/Dec/2026:10:23:45] "GET / HTTP/1.1" 200 1234
```

| 字段 | 意思 |
|---|---|
| `192.168.1.5` | 访客 IP |
| `GET /` | 请求的路径 |
| `200` | 状态码 |
| `1234` | 返回字节数 |

## 八、常见错误

| 现象 | 原因 | 解决 |
|---|---|---|
| 403 Forbidden | 文件权限不对 | `chown www-data` |
| 404 Not Found | 文件不在 root 目录下 | 检查路径 |
| 502 Bad Gateway | 反向代理的后端没起 | 起后端 |
| 打不开 | 防火墙 / 绑 127.0.0.1 | 放行 / 改绑定 |
| 改了配置没生效 | 没 reload | `nginx -t && systemctl reload nginx` |
| nginx 起不来 | 配置语法错 | 看 `nginx -t` 输出 |

## 九、再加一步：反向代理（了解）

**把 80 端口的请求转给本地的 Node 程序**：

```nginx
server {
    listen 80;
    server_name example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

**这样外面访问 80，实际由你的 Node 程序处理。**
（详见 [nginx 配置详解](147-nginx.html)）

## 十、完整流程回顾

```
apt install nginx          → 装
写 index.html              → 放
改 root 目录（可选）        → 指
nginx -t                   → 测
systemctl reload nginx     → 生效
浏览器访问                 → 验证
tail -f 日志               → 排错
```

**这七步，就是所有网站部署的骨架。**

## 十一、课后任务

1. 装 nginx，看到欢迎页
2. 换成你自己的页面（写点自我介绍）
3. 从 Windows 访问（WSL 或虚拟机）
4. 故意把配置写错，`nginx -t` 看报错
5. 看 access.log，确认能看到自己的访问记录

::: tip 第 4 题别跳过
**自己制造一次配置错误，比看十遍文档有用。**
:::

## 你毕业了

八课走完，你已经能：

```
在终端里操作文件 → 管权限 → 装软件 → 管服务
→ 远程连接 → 把一个网站跑起来
```

**接下来可以：**

- 学 [Docker](23-docker.html)（把这套流程打包成镜像）
- 学 [部署实战](79-deploy.html)（域名 + HTTPS + 后端）
- 学 [Shell 脚本](188-shell.html)（把重复操作自动化）
- 回 [路线图](linux00-track.html)

