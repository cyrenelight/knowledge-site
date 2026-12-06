# 第 10 课：综合实验

> 前面九课都是拆开的。**这一课把它们拼成一个真实的小网络。**

## 这一课在整条路的哪里

```
第8课 ACL
第9课 NAT 与 DHCP
第10课 综合实验 ← 终点
```

## 一、实验目标

```
                  Internet
                     │
                 [R1 路由器]
                /            \
           [SW1]              [SW2]
         /       \                │
     VLAN10    VLAN20          VLAN30
     (办公)     (技术)         (服务器)
```

**要做到六件事**：

```
1. 三个 VLAN 互相隔离
2. 各 VLAN 之间能通（三层交换）
3. 所有 PC 自动获取 IP（DHCP）
4. 能访问外网（NAT）
5. 服务器只允许办公访问（ACL）
6. 全网互通验证
```

## 二、地址规划（先规划再动手）

| 区域 | 网段 | 网关 |
|---|---|---|
| VLAN10 办公 | 192.168.10.0/24 | .254 |
| VLAN20 技术 | 192.168.20.0/24 | .254 |
| VLAN30 服务器 | 192.168.30.0/24 | .254 |
| R1 ↔ SW1 | 10.0.0.0/30 | |
| 外网 | 200.1.1.0/24 | |

::: tip 为什么先规划
随手配，配到一半会发现地址冲突或掩码不对，**全部要重来**。

**花五分钟列表格，省一小时返工。**
:::

## 三、第一步：VLAN 与 Trunk

**SW1（三层交换机）**：

```bash
vlan 10
 name OFFICE
vlan 20
 name TECH

interface fa0/1
 switchport mode access
 switchport access vlan 10

interface fa0/2
 switchport mode access
 switchport access vlan 20

! 上联 SW2 的 Trunk
interface gi0/1
 switchport trunk encapsulation dot1q
 switchport mode trunk
```

**SW2**：

```bash
vlan 30
 name SERVER

interface fa0/1
 switchport mode access
 switchport access vlan 30

interface gi0/1
 switchport trunk encapsulation dot1q
 switchport mode trunk
```

::: danger 两端都要建 VLAN
SW1 建了 10、20，SW2 建了 30 —— **Trunk 上必须两边都有才能通**。

**常见做法：两台交换机把三个 VLAN 都建一遍。**
:::

## 四、第二步：三层交换（VLAN 间路由）

**SW1 开启路由功能，配 SVI**：

```bash
ip routing

interface vlan 10
 ip address 192.168.10.254 255.255.255.0

interface vlan 20
 ip address 192.168.20.254 255.255.255.0
```

**SW2 上的 VLAN30 要让 SW1 能路由过去**，两种做法：

```bash
! 做法 A：SW1 也建个 SVI（因为 Trunk 传了 VLAN30）
interface vlan 30
 ip address 192.168.30.254 255.255.255.0
```

**这样三台 SVI 都在 SW1 上，VLAN 间路由由它负责。**

## 五、第三步：到外网

**SW1 上联 R1**（改成路由口）：

```bash
interface gi0/2
 no switchport
 ip address 10.0.0.1 255.255.255.252

ip route 0.0.0.0 0.0.0.0 10.0.0.2      ! 默认路由指向 R1
```

**R1**：

```bash
interface gi0/0
 ip address 10.0.0.2 255.255.255.252
 no shutdown

interface gi0/1
 ip address 200.1.1.1 255.255.255.0
 no shutdown

ip route 192.168.0.0 255.255.0.0 10.0.0.1    ! 回内网
```

## 六、第四步：DHCP

**在 SW1 上配三个地址池**：

```bash
ip dhcp excluded-address 192.168.10.1 192.168.10.10
ip dhcp excluded-address 192.168.20.1 192.168.20.10
ip dhcp excluded-address 192.168.30.1 192.168.30.10

ip dhcp pool VLAN10
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.254
 dns-server 8.8.8.8

ip dhcp pool VLAN20
 network 192.168.20.0 255.255.255.0
 default-router 192.168.20.254
 dns-server 8.8.8.8
```

**PC 设成 DHCP，应该能自动拿到地址。**

## 七、第五步：NAT

**R1**：

```bash
interface gi0/0
 ip nat inside

interface gi0/1
 ip nat outside

access-list 1 permit 192.168.0.0 0.0.255.255
ip nat inside source list 1 interface gi0/1 overload
```

## 八、第六步：ACL

**需求**：服务器区只允许办公访问。

```bash
! SW1
ip access-list extended SERVER-ACL
 permit ip 192.168.10.0 0.0.0.255 192.168.30.0 0.0.0.255
 deny   ip any 192.168.30.0 0.0.0.255
 permit ip any any

interface vlan 30
 ip access-group SERVER-ACL in
```

::: warn 方向再确认一次
`interface vlan 30` 上应用 `in`，表示"进入 VLAN30 三层接口的流量"。

**方向反了，规则就不生效。**
:::

## 九、验证清单

```
□ show vlan brief              VLAN 划分对不对
□ show interfaces trunk        Trunk 通不通、允许了哪些 VLAN
□ show ip route                路由齐不齐
□ PC 能拿到 IP 吗               DHCP 生效
□ ping 自己网关                 二层通
□ ping 同 VLAN 别人              二层通
□ ping 其他 VLAN                三层路由通
□ ping 外网 IP                  NAT 通
□ 服务器只被办公访问             ACL 生效
□ show ip nat translations     有转换表项
```

## 十、常见失败原因

| 现象 | 排查 |
|---|---|
| VLAN 内不通 | access 口配错 / PC 网关错 |
| 跨 VLAN 不通 | 没 `ip routing` / SVI 没配 |
| 上不了外网 | 没有默认路由 / NAT 没配 |
| DHCP 拿不到 | 池没配 / 网关没排除 / 中继问题 |
| ACL 生效但全断 | 忘了 `permit ip any any` |
| Trunk 不通 | 封装不一致 / VLAN 没放行 |
| 端口红了 | 没 `no shutdown` / 线型错 |

## 十一、加分项

```
□ 配 STP 防环（两台交换机连成冗余）
□ 用 OSPF 代替静态路由
□ 端口安全（限制每口 MAC 数）
□ 配 SSH 远程管理
□ 写一份实验报告（拓扑 + 配置 + 验证）
```

## 十二、课后任务

1. 按上面完整做一遍，全部验证通过
2. 拔掉一条 Trunk，看会发生什么（STP 的用武之地）
3. 把 ACL 改成"技术也能访问服务器，但不能 ping"
4. 写实验报告：拓扑图、地址规划表、关键配置、验证截图

::: tip 这份报告能直接用
课程设计、实验报告，基本就是这个结构。

**做完这一遍，你的路由交换就真的通了。**
:::

## 你毕业了

十课走完，你已经能：

```
认设备 → 配 IP → 划子网 → 做 VLAN → 配路由
→ 加 ACL → 配 NAT/DHCP → 完成综合实验
```

**回去看看 [路线图](route00-track.html)，或者翻 [思科命令速查](22-pt.html) 巩固。**

