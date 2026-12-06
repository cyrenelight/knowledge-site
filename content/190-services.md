# Linux 常用服务搭建

> 一台服务器能当十台用，**看你装什么。**

## 一、服务是什么

**一个一直在后台跑、等着别人来访问的程序。**

```
装好 → 启动 → 设开机自启 → 配防火墙 → 访问
```

**这五步是所有服务的通用流程。**

## 二、通用流程（背下来）

```bash
sudo apt update && sudo apt install 服务名
sudo systemctl enable --now 服务名
sudo systemctl status 服务名
sudo ufw allow 端口
```

| 命令 | 作用 |
|---|---|
| `enable --now` | 开机自启 + 立即启动 |
| `status` | 看状态和最近日志 |
| `journalctl -u 服务名 -f` | 实时看日志 |

## 三、Web 服务：nginx

```bash
sudo apt install nginx
sudo systemctl enable --now nginx
curl http://localhost
```

**配置在 `/etc/nginx/`，改完 `nginx -t` 再 `reload`。**

详见 [nginx 配置详解](147-nginx.html)。

## 四、数据库：MySQL

```bash
sudo apt install mysql-server
sudo mysql_secure_installation
sudo systemctl enable --now mysql
```

::: warning 只监听本机
```
bind-address = 127.0.0.1
```

**别把 3306 暴露到公网，几小时就会被爆破。**
:::

## 五、缓存：Redis

```bash
sudo apt install redis-server
sudo systemctl enable --now redis-server
redis-cli ping
```

同样：**只监听 127.0.0.1**，需要密码就设 `requirepass`。

## 六、文件共享：Samba

**让 Windows 能访问 Linux 的文件夹。**

```bash
sudo apt install samba
sudo smbpasswd -a 用户名
```

`/etc/samba/smb.conf` 末尾加：

```ini
[share]
   path = /home/用户名/share
   browseable = yes
   writable = yes
   valid users = 用户名
```

```bash
sudo systemctl restart smbd
```

Windows 访问：`\\服务器IP\share`

## 七、远程桌面：xrdp

```bash
sudo apt install xrdp
sudo systemctl enable --now xrdp
```

Windows 用 `mstsc` 连 `IP:3389`。

::: warn 3389 别开公网
远程桌面是勒索软件的重点目标。

**用 SSH 隧道或 VPN，别直接暴露。**
:::

## 八、内网穿透：让外网能访问

**没有公网 IP 时用。**

| 工具 | 特点 |
|---|---|
| frp | 自建，需要一台公网服务器 |
| WireGuard | VPN，最安全 |
| ngrok | 简单，有限制 |
| 厂商内网穿透 | 配置简单，要实名 |

## 九、监控面板：cockpit

```bash
sudo apt install cockpit
sudo systemctl enable --now cockpit
```

浏览器访问 `https://IP:9090`，**图形化看 CPU、内存、服务状态。**

## 十、Docker：一条命令起一个服务

```bash
docker run -d --name nginx -p 80:80 nginx
docker run -d --name redis -p 6379:6379 redis
docker run -d --name mysql -e MYSQL_ROOT_PASSWORD=123456 -p 3306:3306 mysql
```

**不用管依赖冲突，删掉容器就干净了。**

## 十一、安全底线

```
□ 改默认密码
□ 只开必要端口
□ 数据库只监听本机
□ 远程服务用密钥/VPN
□ 定期更新
□ 日志留存
```

::: danger 三个最常被打的端口
**22（SSH）、3389（远程桌面）、3306（数据库）。**

暴露在公网，几小时内就会有扫描。
:::

## 十二、服务起不来怎么查

```
1. systemctl status 服务名     看报错
2. journalctl -u 服务名 -n 50  看日志
3. ss -lntp                    看端口有没有起来
4. 配置文件语法                 nginx -t 这类
5. 权限/路径对不对
```

## 相关

- [Linux 第 6 课：进程与服务](linux06-process.html)
- [nginx 配置详解](147-nginx.html)
- [Docker](23-docker.html)

