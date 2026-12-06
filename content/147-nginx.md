# nginx 配置详解

> 服务器上最常见的那一层，**大多数问题都在这。**

::: tip 前置知识
先看 [部署实战](79-deploy.html)、[域名、DNS 与建站](45-domain.html)。
:::

## 一、nginx 干什么

| 用途 | 说明 |
|---|---|
| **静态网站** | 托管 HTML/CSS/JS |
| **反向代理** | 把请求转给后端 |
| **负载均衡** | 多台后端分流 |
| **HTTPS 终止** | 证书配在这 |

## 二、配置文件在哪

```
/etc/nginx/nginx.conf              主配置
/etc/nginx/sites-available/        可用站点
/etc/nginx/sites-enabled/          启用的（软链到 available）
/etc/nginx/conf.d/                 额外配置
```

**改完一定先测：**

```bash
sudo nginx -t
sudo systemctl reload nginx
```

::: warn 别用 restart
`reload` 是平滑重载，不断连接。

`restart` 会短暂断服。**改配置用 reload。**
:::

## 三、最小站点配置

```nginx
server {
    listen 80;
    server_name example.com www.example.com;

    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 四、location 匹配规则

| 写法 | 含义 | 优先级 |
|---|---|---|
| `= /a` | 精确匹配 | 最高 |
| `^~ /a` | 前缀匹配，不再查正则 | 高 |
| `~ \.php$` | 正则（区分大小写） | 中 |
| `~* \.jpg$` | 正则（不区分） | 中 |
| `/a` | 普通前缀 | 低 |

```nginx
location = /favicon.ico { log_not_found off; }
location ~* \.(js|css|png|jpg)$ { expires 30d; }
```

## 五、反向代理（最常用）

```nginx
location /api/ {
    proxy_pass http://127.0.0.1:3000/;

    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

::: warn 结尾斜杠的坑
```nginx
proxy_pass http://backend/;    # /api/user → /user
proxy_pass http://backend;     # /api/user → /api/user
```

**多一个斜杠，路径就变了。** 这是最常见的 nginx 错误。
:::

## 六、负载均衡

```nginx
upstream backend {
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
    server 127.0.0.1:3003 backup;
}

server {
    location / {
        proxy_pass http://backend;
    }
}
```

| 策略 | 说明 |
|---|---|
| 默认（轮询） | 一个个轮 |
| `ip_hash` | 同一 IP 固定后端（保持会话） |
| `least_conn` | 连接最少的优先 |

## 七、HTTPS

```nginx
server {
    listen 443 ssl http2;
    server_name example.com;

    ssl_certificate     /etc/letsencrypt/live/example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;

    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
}

# HTTP 跳 HTTPS
server {
    listen 80;
    server_name example.com;
    return 301 https://$host$request_uri;
}
```

**证书用 certbot 自动申请+续期。**

## 八、常见配置片段

### 单页应用（Vue/React）

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### 静态资源长缓存

```nginx
location ~* \.(js|css|woff2|png|jpg|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 大文件上传

```nginx
client_max_body_size 50m;
```

### 压缩

```nginx
gzip on;
gzip_types text/css application/javascript application/json image/svg+xml;
gzip_min_length 1k;
```

### 限制访问

```nginx
location /admin/ {
    allow 192.168.1.0/24;
    deny all;
    proxy_pass http://127.0.0.1:3000;
}
```

## 九、日志

```nginx
access_log /var/log/nginx/access.log;
error_log  /var/log/nginx/error.log warn;
```

**出错先看 error.log。**

## 十、常见错误

| 状态码 | 原因 |
|---|---|
| **502** | 后端没起 / 端口错 |
| **504** | 后端超时 |
| 403 | 文件权限 / 目录没 index |
| 404 | 路径不对 / try_files 没配 |
| 413 | 上传文件太大 |
| 500 | 后端异常 |

## 十一、常用命令

```bash
nginx -t                    测配置
nginx -s reload             重载
systemctl status nginx
tail -f /var/log/nginx/error.log
```

## 下一步

日志怎么看：[日志分析](148-log.html)。

