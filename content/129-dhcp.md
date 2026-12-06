# DHCP 深入

> 插上网线就能上网，**背后是它在干活。**

::: tip 前置知识
先看 [ACL、NAT、DHCP](21-acl-nat.html)。
:::

## 一、DHCP 干什么

自动给设备分配：

```
IP 地址
子网掩码
默认网关
DNS 服务器
```

**不用手动配，插上就能用。**

## 二、四个报文（DORA）

```
客户端                        服务器
  | ---- DHCP Discover ---->   |   我是新来的，有 IP 吗
  | <--- DHCP Offer --------    |   这个 IP 给你行吗
  | ---- DHCP Request ----->   |   我就要这个
  | <--- DHCP ACK ----------    |   拿去吧
```

**记法：DORA**（Discover / Offer / Request / Acknowledgment）

::: tip 为什么是广播
客户端还没 IP，只能广播（255.255.255.255）。

**这就是为什么 DHCP 只能在同一个广播域内工作**（跨网段要配中继）。
:::

## 三、租期

IP 是"租"的，有期限（默认 24 小时）。

```
租期过半 → 客户端主动续租（Request）
租期 87.5% → 再试一次
都失败 → 重新 DORA
```

**这就是为什么重启路由器后 IP 可能变。**

## 四、配置（思科）

```bash
ip dhcp pool LAN
 network 192.168.1.0 255.255.255.0
 default-router 192.168.1.1
 dns-server 8.8.8.8 114.114.114.114
 lease 1 0 0

ip dhcp excluded-address 192.168.1.1 192.168.1.20
```

`excluded-address` 是**保留给固定设备**（网关、打印机、服务器）。

::: tip 一定要排除网关
网关地址被分出去，全网就瘫了。
:::

## 五、静态绑定（按 MAC 分配固定 IP）

```bash
ip dhcp pool PRINTER
 host 192.168.1.10 255.255.255.0
 hardware-address 0011.2233.4455
```

**打印机、NAS 用这个，避免 IP 变化导致别人连不上。**

## 六、DHCP 中继

**问题**：DHCP 广播不跨路由，其他网段拿不到 IP。

**解决**：路由器上配中继，把广播转成单播发给 DHCP 服务器。

```bash
interface fa0/0
 ip helper-address 192.168.1.5
```

## 七、常见故障

| 现象 | 原因 |
|---|---|
| 拿到 169.254.x.x | **没找到 DHCP 服务器**（自动私有地址） |
| 一直获取中 | 地址池耗尽 / 中继没配 |
| 能上网但 DNS 错 | 没配 dns-server |
| 部分设备拿不到 | 地址池太小 |
| IP 冲突 | 有设备手工配了池内地址 |

::: warn 169.254 开头说明什么
那是 Windows 的"自动私有地址"，表示 **DHCP 失败**。

看到它就说明：网线通，但没人给你发 IP。
:::

## 八、排查步骤

```
1. ipconfig /renew        重新申请
2. 看能不能 ping 通网关
3. 服务器上 show ip dhcp binding    看有没有分配
4. show ip dhcp pool                看剩余地址
5. 检查中继 / 广播域
```

## 九、安全：DHCP 欺骗

**攻击**：坏人架一个假 DHCP 服务器，把网关指向自己 → 中间人。

**防护**：

```bash
ip dhcp snooping
ip dhcp snooping vlan 10
interface fa0/1
 ip dhcp snooping trust        # 只信任上行口
```

## 下一步

综合实验怎么做：[Packet Tracer 综合实验](130-pt-lab.html)。

