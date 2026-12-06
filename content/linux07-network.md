# 第 7 课：网络与远程

> 服务器在机房/云端，**你要从自己电脑连过去。**

## 这一课在整条路的哪里

```
第5课 装软件
第6课 进程与服务
第7课 网络与远程 ← 你在这里
第8课 实战：搭网站
```

## 一、看自己的网络

```bash
ip addr              # 看所有网卡和 IP
ip addr show eth0    # 只看某块网卡
hostname -I          # 只要 IP
```

输出里找 `inet 192.168.x.x`，那就是你的 IP。

::: tip WSL 里的 IP
WSL 是虚拟网卡，IP 是内部的（通常 `172.x.x.x`）。

**从 Windows 访问 WSL 的服务用 `localhost` 就行**（WSL2 会自动转发）。
:::

## 二、看端口：谁在监听

```bash
ss -lntp
```

| 参数 | 意思 |
|---|---|
| `-l` | 监听中 |
| `-n` | 显示端口号（不解析成名字） |
| `-t` | TCP |
| `-p` | 显示进程 |

输出：

```
State    Local Address:Port    Process
LISTEN   0.0.0.0:80            users:(("nginx",pid=1234))
```

**`0.0.0.0:80` 表示"所有网卡都能访问 80 端口"。**

::: warn 127.0.0.1 和 0.0.0.0 的区别
- `127.0.0.1:3000` → **只有本机能访问**
- `0.0.0.0:3000` → 局域网内其他机器也能访问

**服务"外面连不上"，很多时候是绑在了 127.0.0.1。**
:::

## 三、测试连通

```bash
ping 192.168.1.1         # 通不通
curl http://localhost:80 # 有没有响应
curl -I https://baidu.com # 只看响应头
telnet 192.168.1.10 3306 # 测端口通不通
```

::: tip telnet 可能没装
用 `nc -zv 192.168.1.10 3306` 也行。

**测"端口通不通"比 ping 更有用**——ping 通不代表服务开着。
:::

## 四、SSH：远程登录

```bash
ssh 用户名@服务器IP
```

第一次连会问：

```
The authenticity of host ... can't be established.
Are you sure you want to continue connecting (yes/no)?
```

输 `yes`。

### 常用参数

```bash
ssh -p 2222 用户@IP         指定端口
ssh 用户@IP "ls -la"        只执行一条命令
ssh -v 用户@IP              调试（连不上时看）
```

## 五、免密登录（密钥）

**比密码安全，也不用每次输。**

```bash
# 1. 生成密钥对（一路回车）
ssh-keygen -t ed25519 -C "你的邮箱"

# 生成两个文件：
# ~/.ssh/id_ed25519       私钥（绝不外传）
# ~/.ssh/id_ed25519.pub   公钥（可以随便给）

# 2. 把公钥传到服务器
ssh-copy-id 用户名@服务器IP

# 3. 之后直接 ssh 就能进
```

::: danger 私钥绝对不能泄露
`id_ed25519`（不带 .pub）是私钥。

**给了别人 = 把你所有服务器的钥匙给了别人。**
:::

## 六、SSH 配置别名

编辑 `~/.ssh/config`：

```
Host myserver
    HostName 123.45.67.89
    User root
    Port 2222
    IdentityFile ~/.ssh/id_ed25519
```

之后：

```bash
ssh myserver
```

**不用再记 IP 和端口。**

## 七、传文件：scp 与 rsync

```bash
# 本地 → 远程
scp 文件.txt 用户@IP:/home/用户/

# 远程 → 本地
scp 用户@IP:/var/log/syslog ./

# 整个目录
scp -r 项目/ 用户@IP:/var/www/
```

**rsync（增量，推荐）**：

```bash
rsync -avz --progress 项目/ 用户@IP:/var/www/
```

| 参数 | 作用 |
|---|---|
| `-a` | 保留权限、时间 |
| `-v` | 显示过程 |
| `-z` | 压缩传输 |
| `--delete` | 删除目标多余文件（**小心**） |

::: tip 为什么用 rsync
第二次只传改动的部分。

**几百 MB 的项目，改一个文件就只传那一个。**
:::

## 八、防火墙

```bash
sudo ufw status              # 看状态
sudo ufw allow 22            # 放行 SSH
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable              # 开启
```

::: danger 开启前先放行 SSH
```bash
sudo ufw enable    # 如果没放行 22
```
**你会把自己锁在外面。**

**顺序：先 allow 22，再 enable。**
:::

## 九、连不上怎么排查

| 现象 | 检查 |
|---|---|
| `Connection refused` | 服务没起 / 端口不对 |
| `Connection timed out` | 网络不通 / 防火墙拦了 |
| `Permission denied (publickey)` | 公钥没配好 |
| `Host key verification failed` | 服务器重装过，删 `~/.ssh/known_hosts` 里那行 |
| 能进但中文乱码 | 终端编码设成 UTF-8 |

**排查顺序**：

```
1. ping 通吗
2. 端口通吗（nc -zv）
3. 服务在跑吗（systemctl status ssh）
4. 防火墙放行了吗
```

## 十、安全建议

```
□ 禁用 root 直接登录
□ 禁用密码登录，只用密钥
□ 改默认端口 22（能减少扫描）
□ 装 fail2ban（防爆破）
□ 只开必要端口
```

`/etc/ssh/sshd_config`：

```
PermitRootLogin no
PasswordAuthentication no
```

::: warn 改完先别关当前连接
用另一个窗口测试能连上，再关掉。

**改错了会把自己锁在门外。**
:::

## 十一、课后练习

1. 用 `ip addr` 看自己的 IP
2. 起一个 Python 的临时服务 `python3 -m http.server 8000`，用 `ss -lntp` 看端口
3. 给自己配 SSH 免密（WSL 里可以 `ssh localhost` 试）
4. 用 `scp` 传一个文件到虚拟机
5. `ufw` 放行 80 端口后，从 Windows 浏览器访问

## 下一课

**最后一课：真的把一个网站跑起来。**

[第 8 课：实战——搭一个网站 →](linux08-deploy.html)

