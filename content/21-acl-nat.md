# ACL、NAT、DHCP

> 三个"让网络更好用"的技术，考试都很爱考。

## ACL：访问控制列表

**作用：规定谁能访问谁。** 就像门口的保安名单。

### 标准 ACL（只看源 IP）

```bash
access-list 10 permit 192.168.1.0 0.0.0.255
access-list 10 deny any

interface g0/0
 ip access-group 10 in
```

### 扩展 ACL（源 + 目的 + 协议 + 端口）

```bash
access-list 100 permit tcp 192.168.1.0 0.0.0.255 any eq 80
access-list 100 deny ip any any

interface g0/1
 ip access-group 100 out
```

| 编号范围 | 类型 |
|---|---|
| 1–99 | 标准 ACL |
| 100–199 | 扩展 ACL |

::: warn 两条铁律
① **从上往下逐条匹配，命中即停**——顺序错了结果就错
② **末尾有一条隐式的 `deny any`**——所以一定要写放行规则
:::

::: tip 应用方向
`in` = 数据**进入**接口时检查；`out` = 数据**离开**接口时检查。

**标准 ACL 一般放靠近目的地，扩展 ACL 一般放靠近源。**
:::

## NAT：让内网电脑能上网

**问题**：家里十台设备，但运营商只给一个公网 IP。

**解决**：NAT 把内网地址翻译成公网地址。

### 三种类型

| 类型 | 说明 | 场景 |
|---|---|---|
| 静态 NAT | 一对一固定映射 | 内网服务器对外提供访问 |
| 动态 NAT | 从地址池里分配 | 有多个公网 IP |
| **PAT（端口复用）** | 多对一，靠端口区分 | **最常用**，家用路由器就是它 |

### PAT 配置

```bash
interface g0/0
 ip nat inside
interface g0/1
 ip nat outside

access-list 1 permit 192.168.1.0 0.0.0.255
ip nat inside source list 1 interface g0/1 overload
```

::: tip 为什么 PAT 能"一对多"
因为除了 IP，还改了**源端口**：

```
192.168.1.10:50001 → 202.1.1.1:60001
192.168.1.11:50001 → 202.1.1.1:60002
```

回来的时候按端口号再翻回去，互不冲突。
:::

## DHCP：自动分配 IP

手动给每台电脑配 IP 太麻烦，DHCP 让它自动来。

### DORA 四步（必背）

```
1. Discover  客户端喊：谁给我个 IP？
2. Offer     服务器说：我给你 192.168.1.100
3. Request   客户端说：我要这个
4. Ack       服务器说：成交
```

### 配置

```bash
ip dhcp pool LAN
 network 192.168.1.0 255.255.255.0
 default-router 192.168.1.1
 dns-server 8.8.8.8

ip dhcp excluded-address 192.168.1.1 192.168.1.10
```

`excluded-address` 用来**排除**不能分配的地址（网关、服务器）。

## 三者怎么配合

```
一台电脑开机
  ↓ DHCP 给它 IP（192.168.1.100）和网关
  ↓ 网关路由器做 NAT，把内网地址换成公网
  ↓ ACL 决定它能不能访问某个网段
  ↓ 出去上网
```

**这就是你家网络的完整链路。**

## 下一步

理论学完了，去模拟器里敲：[思科命令速查](22-pt.html)。

