# 局域网实验

> 不用模拟器，**用自己的电脑就能做不少实验。**

## 一、先看自己的网络

```bash
ipconfig          Windows
ip addr           Linux
```

关注三行：

```
IPv4 地址    192.168.1.10
子网掩码     255.255.255.0
默认网关     192.168.1.1
```

**网关通常就是路由器地址**——浏览器输入它，能进管理页。

## 二、四个诊断命令

### ① ping：通不通

```bash
ping 127.0.0.1        本机协议栈
ping 192.168.1.1      网关（局域网）
ping 8.8.8.8          外网
ping www.baidu.com    DNS
```

**这四步是排查断网的标准顺序。**

| 卡在哪 | 问题在哪 |
|---|---|
| 第一步就失败 | 网卡驱动 / 协议栈 |
| 第二步失败 | 局域网（网线、Wi-Fi、路由器） |
| 第三步失败 | 外网（宽带、光猫） |
| 第四步失败 | **DNS** |

### ② tracert：走哪条路

```bash
tracert www.baidu.com      Windows
traceroute www.baidu.com   Linux
```

**每一跳是一台路由器。** 哪一跳开始超时，问题就在那附近。

### ③ arp：谁在这个网段

```bash
arp -a
```

看 IP 和 MAC 的对应关系。

### ④ nslookup：查 DNS

```bash
nslookup www.baidu.com
nslookup www.baidu.com 8.8.8.8    # 指定 DNS 查
```

**如果指定 8.8.8.8 能解析、默认不行 → 你的 DNS 有问题。**

## 三、看端口

```bash
netstat -ano | findstr 3000    Windows
ss -lntp                       Linux
```

| 列 | 意思 |
|---|---|
| Local Address | 本机地址:端口 |
| Foreign Address | 对方地址:端口 |
| State | LISTEN / ESTABLISHED |

**"端口被占用"就是在这里查。**

## 四、看路由表

```bash
route print        Windows
ip route           Linux
```

`0.0.0.0` 那一行是**默认路由**——所有不认识的都走它。

## 五、两个小实验

### ① 看自己的公网 IP

```bash
curl ifconfig.me
```

浏览器搜"我的 IP"也行。

**它和你的内网 IP 不一样——中间有 NAT。**

### ② 看局域网里有谁

```bash
arp -a
```

会列出你最近通信过的设备 IP 和 MAC。

::: warn 别扫别人网络
主动扫描陌生网络（公司、学校）可能违规。

**自己家的网络随便玩。**
:::

## 六、一个完整的排查例子

**现象**：网页打不开。

```
1. ping 127.0.0.1     ✅ 本机没问题
2. ping 192.168.1.1   ✅ 局域网通
3. ping 8.8.8.8       ✅ 外网通
4. ping baidu.com     ❌ 域名不通
→ 结论：DNS 问题
```

**处理**：换 DNS 为 114.114.114.114，或重启路由器。

## 七、常见问题速查

| 现象 | 方向 |
|---|---|
| 只这台电脑上不了网 | 这台机的网卡/DNS |
| 全部设备上不了 | 路由器/宽带 |
| 能通 IP 不能通域名 | DNS |
| 网速慢但通 | 带宽/干扰/限速 |
| 时断时续 | 信号/网线/路由器过热 |

## 八、进阶：抓包看看

装 Wireshark，抓一次自己的请求：

```
DNS 查询 → TCP 三次握手 → TLS → HTTP
```

**亲眼看一次，比看十遍书强。** 详见 [抓包入门](65-wireshark.html)。

## 相关

- [网络基础](17-network.html)
- [网页打不开怎么查](30-troubleshoot-web.html)
- [无线网络](67-wifi.html)

