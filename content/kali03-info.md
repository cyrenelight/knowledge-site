# 第 4 篇：信息收集（nmap 四件套）

> 渗透测试的第一步永远不是攻击，是**看清目标**。

## 一、为什么先做这个

```
不知道开什么端口 → 不知道跑什么服务 → 不知道该查什么漏洞
```

**信息收集决定了后面所有选择。**

## 二、`ss`：看本机开了哪些端口

```bash
ss -tlnp
```

| 参数 | 作用 |
|---|---|
| `-t` | TCP |
| `-l` | 只看监听 |
| `-n` | 显示端口号（不解析服务名） |
| `-p` | 显示进程 |

```
LISTEN 0 128 0.0.0.0:22      users:(("sshd",pid=812))
LISTEN 0 128 127.0.0.1:631   users:(("cupsd",pid=901))
```

| 地址 | 含义 |
|---|---|
| `0.0.0.0:22` | 所有网卡都能连（**对外**） |
| `127.0.0.1:631` | 只有本机能连（**对内**） |

## 三、`nmap`：从外面看目标

```bash
nmap -sV 127.0.0.1
```

| 参数 | 作用 | 场景 |
|---|---|---|
| `-sV` | 探测服务版本 | 最常用 |
| `-sS` | SYN 半开（要 sudo） | 快、不易留日志 |
| `-p 22,80` | 指定端口 | 知道看什么 |
| `-p-` | 全部 65535 个 | 全面 |
| `-A` | 版本+系统+脚本 | 信息最多，最慢 |
| `-T4` | 加速 | 内网 |
| `-sn` | 只探活 | 找在线主机 |

### 输出怎么读

```
PORT   STATE SERVICE VERSION
22/tcp open  ssh     OpenSSH 10.0p2 Debian 4
80/tcp open  http    nginx 1.24.0
```

| STATE | 意思 |
|---|---|
| `open` | 有服务应答 |
| `closed` | 主机在，端口没服务 |
| `filtered` | **被防火墙拦了**，看不出有没有 |

::: tip 关键在 VERSION
拿到版本号 → 才能去 `searchsploit` 查漏洞。
**没有版本号，扫描只做了一半。**
:::

## 四、`curl`：直接跟服务对话

```bash
curl -I http://127.0.0.1:8080
```

```
HTTP/1.0 200 OK
Server: SimpleHTTP/0.6 Python/3.11
```

`-I` 只看响应头 —— 能立刻看出服务器类型和版本。

## 五、`whatweb`：认技术栈

```bash
whatweb http://127.0.0.1:8080
```

输出 CMS、框架、服务器、IP，一次给全。比手工翻源码快十倍。

## 六、`searchsploit`：查漏洞库

```bash
searchsploit apache 2.4
searchsploit -w openssh 10.0    # -w 给出网页链接
searchsploit -m 12345           # 把利用脚本拷到当前目录
```

::: warn 查到不等于能打
漏洞库里的利用脚本往往需要改参数、找依赖。
**先看懂原理再动手，不要把工具当按钮。**
:::

## 七、完整流程演练（全在虚拟机内）

```bash
# 终端 1：起个本地站点当靶子
mkdir -p ~/lab && cd ~/lab
echo '<h1>Hello</h1>' > index.html
python3 -m http.server 8080

# 终端 2：信息收集
ss -tlnp                       # 本机视角
nmap -sV 127.0.0.1             # 外部视角
nmap -sV -p 8080 127.0.0.1     # 只看目标端口
curl -I http://127.0.0.1:8080
whatweb http://127.0.0.1:8080
searchsploit python http.server
```

## 八、常见错误

| 错误 | 后果 |
|---|---|
| 不写 `-sV` | 只有端口，没有版本，没法查漏洞 |
| 用 `-T5` 扫公网 | 容易被封 IP |
| 只看 `open` | 漏掉 `filtered`（可能是防火墙后面的服务） |
| 扫别人网段 | 违法 |

## 相关

- [第 5 篇：Web 测试](kali04-web.html)
- [工具大全 · 信息收集类](kali09-tools.html)
- [网络基础](17-network.html)
