# Linux 用户与组

> `sudo`、`#`、`permission denied`——**根都在这。**

::: tip 前置知识
先看 [权限与 root](08-permission.html)。
:::

## 一、三个文件

| 文件 | 存什么 |
|---|---|
| `/etc/passwd` | 用户信息（谁能登录） |
| `/etc/shadow` | 密码哈希（只有 root 能读） |
| `/etc/group` | 组信息 |

## 二、看用户

```bash
whoami              我是谁
id                  我的 UID、GID、所属组
cat /etc/passwd     所有用户
getent passwd       同上（更规范）
```

`/etc/passwd` 一行：

```
cs549:x:1000:1000:,,,:/home/cs549:/bin/bash
  ↑    ↑  ↑    ↑      ↑         ↑         ↑
 用户 密码 UID  GID   备注    家目录     登录 shell
```

**UID 1000 通常是第一个普通用户，0 是 root。**

## 三、创建用户

```bash
sudo useradd -m -s /bin/bash 用户名     创建 + 家目录
sudo passwd 用户名                       设密码
sudo usermod -aG sudo 用户名             加入 sudo 组
```

::: warn -a 不能省
`usermod -G sudo 用户` 会**覆盖**原有组。

`usermod -aG` 才是**追加**。
:::

## 四、组

```bash
groups               我属于哪些组
getent group sudo    谁在 sudo 组
```

**常见组**：

| 组 | 权限 |
|---|---|
| `sudo` | 能提权 |
| `adm` | 看日志 |
| `docker` | 免 sudo 用 Docker |
| `vboxsf` | 访问共享文件夹 |

## 五、切换身份

```bash
su - 用户名         切换用户（要对方密码）
sudo -i             切到 root
sudo -u 用户 命令    以某个用户执行
exit                退出
```

## 六、权限速记

```
-rwxr-xr--   1  cs549  cs549  1024  file.sh
 ↑↑↑↑↑↑↑↑↑
 类型 + 所有者(rwx) + 组(r-x) + 其他人(r--)
```

| 数字 | 权限 |
|---|---|
| 7 | rwx |
| 6 | rw- |
| 5 | r-x |
| 4 | r-- |

```bash
chmod 755 文件     所有者全权，其他人可读可执行
chmod 600 密钥     只有自己可读写
chown 用户:组 文件  改所有者
```

## 七、特殊权限（了解）

| 位 | 作用 |
|---|---|
| `setuid` | 以文件所有者身份执行（`passwd` 就是） |
| `setgid` | 以文件所属组执行 |
| `sticky` | 只有自己能删自己的文件（`/tmp`） |

## 八、安全习惯

```
□ 不用 root 日常操作
□ 用 sudo 而不是 su
□ 禁用 root 远程登录
□ 定期看 /etc/passwd 有没有陌生用户
□ 密钥文件权限 600
```

::: danger 常见错误
```bash
chmod 777 目录     # 所有人都能读写执行
```
**这是最糟的"解决方案"**，等于把门拆了。
:::

## 下一步

磁盘满了怎么查：[磁盘与文件系统](86-disk.html)。

