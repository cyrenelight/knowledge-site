# 网络操作系统与服务

> 一台服务器上，**到底跑着什么？**

## 一、服务器和你的电脑有什么不同

| | 你的电脑 | 服务器 |
|---|---|---|
| 界面 | 图形 | **多数没界面** |
| 位置 | 桌上 | 机房 / 云 |
| 看的人 | 你 | 没人，靠远程 |
| 关键 | 好操作 | **稳定、能远程、能恢复** |

**所以服务器优先"命令行 + 服务化"。**

## 二、常见的服务器系统

| 系统 | 特点 |
|---|---|
| **Ubuntu Server** | 文档多，新手友好 |
| **Debian** | 稳定、保守 |
| **Rocky / AlmaLinux** | CentOS 的继任者 |
| **Windows Server** | 图形化、AD 域 |

::: tip 学哪个
**Ubuntu Server**。资料最多，报错一搜就有。

**学会一个，其他都是命令细节差异。**
:::

## 三、一台服务器上跑什么

```
┌─────────────────────┐
│  nginx（80/443）     │  ← 对外的入口
├─────────────────────┤
│  应用（Node/Python）  │  ← 业务
├─────────────────────┤
│  MySQL / Redis      │  ← 数据
├─────────────────────┤
│  systemd            │  ← 管上面这些
└─────────────────────┘
```

## 四、systemd：服务管家

```bash
systemctl start nginx       启动
systemctl status nginx      状态
systemctl enable nginx      开机自启
systemctl restart nginx     重启
systemctl reload nginx      重载配置
```

::: warn start 和 enable 是两件事
`start` 只这一次，`enable` 才开机自启。

**新装的服务两个都要：`enable --now`。**
:::

## 五、自己写一个服务

`/etc/systemd/system/myapp.service`：

```ini
[Unit]
Description=My App
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/app
ExecStart=/usr/bin/node index.js
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now myapp
systemctl status myapp
```

**四个关键行：绝对路径、非 root 用户、崩溃重启、开机自启。**

## 六、日志

```bash
journalctl -u myapp -f         实时
journalctl -u myapp -n 100     最近 100 行
journalctl -p err              只看错误
```

**服务起不来，第一件事就是看它。**

## 七、防火墙

```bash
sudo ufw allow 22        ← 先放行 SSH
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable          ← 再开启
```

::: danger 顺序不能反
先 `enable` 再放行 22，**你会把自己锁在外面。**
:::

## 八、用户与权限

```bash
useradd -r -s /sbin/nologin myapp       建专用用户
chown -R myapp:myapp /var/www/app       改归属
```

**别用 root 跑应用。**

## 九、时间同步

```bash
timedatectl status
sudo timedatectl set-ntp true
```

**时间不对 → 证书失效、日志错乱、认证失败。**

## 十、上线检查清单

```
□ 系统更新
□ 时区与 NTP
□ SSH 密钥登录，禁用密码
□ 防火墙只开必要端口
□ 专用运行用户
□ 服务用 systemd 管理
□ 日志轮转
□ 备份任务
□ 监控告警
```

## 十一、常见问题

| 现象 | 检查 |
|---|---|
| 服务起不来 | `systemctl status` 看报错 |
| 端口连不上 | `ss -lntp` + 防火墙 |
| 重启后服务没了 | 没 `enable` |
| 磁盘满了 | `df -h`、`du -sh` |
| 时间不对 | `timedatectl` |

## 相关

- [Linux 第 6 课：进程与服务](linux06-process.html)
- [Linux 常用服务搭建](190-services.html)
- [部署实战](79-deploy.html)

