# 报错怎么读

> 报错不是骂你，是**线索**。看最后一行，通常就是答案。

## 通用读法

1. 看**最后一行**（真正的错误往往在最后）
2. 找关键词：`error`、`failed`、`denied`、`not found`、`refused`
3. **把原文复制下来**再搜，别凭印象描述

## 命令类

| 报错 | 意思 | 怎么办 |
|---|---|---|
| `command not found` | 没这个程序 | 拼错了，或没装 |
| `No such file or directory` | 没这个文件 | 路径错了，先 `ls` 看看 |
| `Permission denied` | 没权限 | 加 `sudo`，或 `chmod +x` |
| `Is a directory` | 这是个文件夹 | 用 `cd` 而不是 `cat` |
| `Killed` | 被终止了 | 内存不够，或按了 Ctrl+C |

::: tip 一个贴心功能
Linux 看你敲错命令，会去软件库里搜拼写相近的包：

```
找不到命令 "text"，您是不是要输入：
  "texc" "next" "test" ...
```
:::

## 网络类

| 报错 | 意思 | 怎么办 |
|---|---|---|
| `connection refused` | 对方没在听 | 服务没起，或被防火墙拦 |
| `Could not resolve host` | 域名解析失败 | 网络不通，或 DNS 有问题 |
| `i/o timeout` | 超时 | 网络慢或被墙 |
| `Network is unreachable` | 没有路由 | 网卡没配好 |

## Docker 类

| 报错 | 意思 | 怎么办 |
|---|---|---|
| 提到 `registry-1.docker.io` 且 `connection refused` | Docker Hub 连不上 | 配国内镜像加速器 |
| `port is already allocated` | 端口被占 | 换一个主机端口 |
| `permission denied` 连 socket | 不在 docker 组 | 加组后重新登录，或加 sudo |

## 虚拟化类

| 报错 | 意思 |
|---|---|
| `Cannot lock the hard disk` | 有残留锁文件，删 `*.lck` |
| `VT-x is not available` | 虚拟化被别的软件占了 |
| `User does not exist, or could not be authenticated` | 用户名或密码不对 |

::: warn 最后这条特别坑
远程桌面登录失败时，它**分不清是用户名错还是密码错**，统一报这一句。先检查是不是密码记混了。
:::

## 一条排错心法

> **先确认「现象」，再猜「原因」，最后「验证」。**

比如「网页打不开」：

1. 现象：浏览器显示什么？
2. 原因：网断了？服务没起？端口不对？
3. 验证：`ping` 一下、`ss -lntp` 看一眼

**别一上来就重启。** 先看清楚，再动手。

## 下一步

命令敲得熟了，就该让它们**自动跑**了：[写第一个脚本](10-bat.html)。

