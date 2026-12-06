# Kali 学习路线：从「装好了」到「会用」

> 装完 Kali 最大的问题是：**几百个工具，不知道从哪个点开。**

## 这一篇在整条路的哪里

```
装好 Kali（第 2 篇）
   ↓
会用它做一次扫描（第 3~6 篇）  ← 你在这里
   ↓
能跑完整流程 + 写报告
```

## 一、先把三件事想清楚

| 问题 | 答案 |
|---|---|
| Kali 是什么 | Debian + 预装 600 多个安全工具的**发行版** |
| 装了就会渗透吗 | **不会**。工具是锤子，懂原理的人用记事本也能干活 |
| 能当日常系统吗 | 不建议。它是工具箱，不是家 |

## 二、学习顺序（别乱跳）

```
① 网络基础      IP / 端口 / 协议   ← 没这个，nmap 输出看不懂
② 信息收集      nmap / whatweb / curl
③ Web 测试      burp / ffuf / sqlmap   ← 岗位最多
④ 漏洞利用      searchsploit / metasploit
⑤ 密码          hashcat / john
⑥ 报告          把发现写成能交付的文档
```

::: warn 不要一上来就开 metasploit
不知道目标开了什么端口、跑什么版本，msf 的模块根本选不出来。

**顺序反了，工具再强也没用。**
:::

## 三、四篇教程

| 篇 | 讲什么 | 学完能干什么 |
|---|---|---|
| [第 2 篇：安装与环境](kali01-install.html) | VirtualBox 装 Kali | 有台能用的 Kali |
| [第 3 篇：基本使用](kali02-basics.html) | 终端、sudo、换源、快照 | 不慌，知道该敲什么 |
| [第 4 篇：信息收集](kali03-info.html) | nmap 四件套 | 说清一台机器开了什么 |
| [第 5 篇：Web 测试](kali04-web.html) | burp / ffuf / sqlmap | 手工测一个漏洞 |
| [第 6 篇：漏洞利用](kali05-exploit.html) | searchsploit / msf | 在靶机上拿到 shell |
| [第 7 篇：密码](kali06-password.html) | 哈希与字典 | 理解口令强度 |
| [第 8 篇：无线](kali07-wireless.html) | aircrack-ng | 知道为什么虚拟机做不了 |
| [第 9 篇：取证](kali08-forensics.html) | autopsy / volatility | 从镜像里找证据 |
| [工具大全](kali09-tools.html) | **588 个工具按类查** | 想找某功能用哪个 |

## 四、合法边界（每次都要说）

```
✅ 自己的虚拟机、自己搭的靶场
✅ 有书面授权书的系统
❌ 学校 / 公司网络
❌ 别人的网站、别人的 Wi-Fi
❌ "只是扫一下" —— 未授权扫描也可能违法
```

**判断标准不是"有没有造成破坏"，是"对方有没有同意"。**

## 五、练习场地

| 场地 | 形式 | 适合 |
|---|---|---|
| DVWA | 本机 / Docker | Web 入门 |
| Metasploitable2 | 虚拟机镜像 | 综合练习 |
| VulnHub | 下载靶机 | 单机挑战 |
| TryHackMe | 在线引导 | 新手最友好 |
| HackTheBox | 在线 | 进阶 |
| PortSwigger Academy | 在线免费 | Web 最系统 |

## 相关

- [信息安全概述](36-security.html)
- [网络基础](17-network.html)
- [Linux 第 3 课：常用命令](linux03-commands.html)
