# SSH 远程连接

> 管理服务器、连 Git 仓库、传文件——**都靠它。**

## 一、SSH 是什么

**加密的远程登录协议。**

```
你的电脑 ──加密隧道──► 服务器
```

连上去之后，你敲的命令实际在服务器上执行。

## 二、最基础的连接

```bash
ssh 用户名@服务器IP
# 例：ssh root@123.45.67.89
```

第一次连接会问：

```
The authenticity of host ... can't be established.
Are you sure you want to continue connecting (yes/no)?
```

输 `yes`，它会把服务器指纹存到 `~/.ssh/known_hosts`。

## 三、免密登录（密钥认证）

**比密码安全，也更方便。**

```bash
# 1. 生成密钥对（一路回车）
ssh-keygen -t ed25519 -C "你的邮箱"

# 生成两个文件：
# ~/.ssh/id_ed25519       私钥（绝不外传）
# ~/.ssh/id_ed25519.pub   公钥（可以随便给）

# 2. 把公钥传到服务器
ssh-copy-id 用户名@服务器IP

# 3. 之后直接 ssh 就行，不用密码
```

::: danger 私钥绝对不能泄露
`id_ed25519`（没有 .pub）是私钥。

**给了别人 = 把你所有服务器的钥匙给了别人。**
:::

## 四、常用参数

```bash
ssh -p 2222 用户@IP           指定端口（默认 22）
ssh -i ~/.ssh/密钥 用户@IP     指定私钥
ssh 用户@IP "ls -la"          只执行一条命令就退出
ssh -v 用户@IP                调试模式（连不上时看）
```

## 五、传文件：scp 与 rsync

### scp（简单）

```bash
# 本地 → 远程
scp 文件.txt 用户@IP:/home/用户/

# 远程 → 本地
scp 用户@IP:/var/log/syslog ./

# 整个目录
scp -r 项目/ 用户@IP:/var/www/
```

### rsync（增量，推荐）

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
第二次传只传改动的部分。**几百 MB 的项目，改一个文件就只传那一个。**
:::

## 六、SSH 配置别名（省事）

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
scp 文件 myserver:/tmp/
```

**不用再记 IP 和端口。**

## 七、GitHub 用 SSH

```bash
# 1. 看有没有公钥
cat ~/.ssh/id_ed25519.pub

# 2. 复制内容，GitHub → Settings → SSH and GPG keys → New SSH key

# 3. 测试
ssh -T git@github.com

# 4. 仓库地址改成 SSH 形式
git remote set-url origin git@github.com:用户名/仓库.git
```

成功会显示：`Hi 用户名! You've successfully authenticated...`

## 八、连不上怎么排查

| 现象 | 原因 | 怎么办 |
|---|---|---|
| `Connection refused` | 服务没起 / 端口不对 | 检查 sshd 是否运行、端口是否正确 |
| `Connection timed out` | 网络不通 / 防火墙 | ping 一下、检查安全组 |
| `Permission denied (publickey)` | 公钥没配好 | 重新 ssh-copy-id |
| `Host key verification failed` | 服务器换过（重装） | 删 `known_hosts` 里对应那行 |
| `Too many authentication failures` | 试了太多密钥 | 用 `-i` 指定一个 |

::: warn 服务器重装后
指纹变了，SSH 会拒绝连接。这是**正常的安全机制**（防中间人）。

确认是你自己重装的，再删旧记录。
:::

## 九、安全加固（如果是自己的服务器）

```
□ 禁用密码登录，只用密钥
□ 改默认端口 22 → 其他
□ 装 fail2ban（防暴力破解）
□ 只开放必要端口
□ 定期更新系统
```

配置在 `/etc/ssh/sshd_config`：

```
PasswordAuthentication no
Port 2222
PermitRootLogin no
```

::: danger 改完先别关当前连接
先用另一个窗口测试能连上，再关掉。

**改错了会把自己锁在门外。**
:::

## 十、Windows 上也能用

Windows 10+ 自带 OpenSSH：

```powershell
ssh 用户@IP
scp 文件 用户@IP:/tmp/
```

密钥在 `C:\Users\你\.ssh\`。

## 下一步

服务器上的软件怎么装：[Linux 软件包管理](47-apt.html)。

