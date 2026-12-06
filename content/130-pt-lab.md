# Packet Tracer 综合实验

> 把 VLAN、路由、NAT、ACL、DHCP 串起来，**做一个完整的小网络。**

::: tip 前置知识
先看 [交换机与 VLAN](18-vlan.html)、[路由基础](19-route.html)、[NAT 深入](127-nat.html)、[DHCP 深入](129-dhcp.html)。
:::

## 一、实验拓扑

```
                    Internet
                       |
                  [R1 路由器]
                   /       \
            [SW1]            [SW2]
           /     \              |
     VLAN10    VLAN20      VLAN30
     (办公)     (技术)      (服务器)
```

**目标**：

```
1. 三个 VLAN 隔离
2. 各 VLAN 能访问外网（NAT）
3. 服务器区只允许办公访问
4. 所有 PC 自动获取 IP
```

## 二、地址规划

| 设备/VLAN | 网段 | 网关 |
|---|---|---|
| VLAN10 办公 | 192.168.10.0/24 | .1 |
| VLAN20 技术 | 192.168.20.0/24 | .1 |
| VLAN30 服务器 | 192.168.30.0/24 | .1 |
| R1 与 SW 互联 | 10.0.0.0/30 | |
| 外网 | 200.1.1.0/24 | |

**先规划再动手——这是好习惯。**

## 三、第一步：VLAN 与 Trunk

```bash
! SW1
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

! 上行口设 Trunk
interface gi0/1
 switchport mode trunk
```

## 四、第二步：三层交换（VLAN 间路由）

```bash
! SW1 当三层交换机
ip routing

interface vlan 10
 ip address 192.168.10.1 255.255.255.0

interface vlan 20
 ip address 192.168.20.1 255.255.255.0

! 上联口改成路由口（或继续 Trunk + SVI）
interface gi0/1
 no switchport
 ip address 10.0.0.1 255.255.255.252
```

## 五、第三步：路由

```bash
! R1
interface gi0/0
 ip address 10.0.0.2 255.255.255.252

interface gi0/1
 ip address 200.1.1.1 255.255.255.0

! 指向内网
ip route 192.168.0.0 255.255.0.0 10.0.0.1
```

```bash
! SW1 指向外网
ip route 0.0.0.0 0.0.0.0 10.0.0.2
```

## 六、第四步：DHCP

```bash
! SW1 上配三个地址池
ip dhcp excluded-address 192.168.10.1 192.168.10.10
ip dhcp excluded-address 192.168.20.1 192.168.20.10

ip dhcp pool VLAN10
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 8.8.8.8

ip dhcp pool VLAN20
 network 192.168.20.0 255.255.255.0
 default-router 192.168.20.1
 dns-server 8.8.8.8
```

**PC 设为 DHCP，应该能自动拿到地址。**

## 七、第五步：NAT

```bash
! R1
interface gi0/1
 ip nat outside

interface gi0/0
 ip nat inside

access-list 1 permit 192.168.0.0 0.0.255.255

ip nat inside source list 1 interface gi0/1 overload
```

## 八、第六步：ACL

**需求**：服务器区（VLAN30）只允许办公区（VLAN10）访问。

```bash
! SW1
ip access-list extended SERVER-ACL
 permit ip 192.168.10.0 0.0.0.255 192.168.30.0 0.0.0.255
 deny ip any 192.168.30.0 0.0.0.255
 permit ip any any

interface vlan 30
 ip access-group SERVER-ACL in
```

::: warn 应用在内还是外
`svi vlan30` 上应用 `in`，意思是"从 VLAN30 **进入**三层接口的流量"。

**方向理解反了，实验必错。**
:::

## 九、验证清单

```
□ show vlan brief             VLAN 对不对
□ show interfaces trunk       Trunk 通不通
□ show ip route               路由学没学到
□ ping 网关                     二层通不通
□ ping 跨网段                   三层通不通
□ ping 外网 IP                  外网通不通
□ 浏览器访问外网域名              NAT + DNS 通不通
□ show access-lists            ACL 命中数
□ show ip nat translations     NAT 转没转
```

## 十、常见错误清单

| 现象 | 排查 |
|---|---|
| VLAN 内不通 | access 口配错 / PC 网关错 |
| 跨 VLAN 不通 | 没开 `ip routing` / 没配 SVI |
| 上不了外网 | 没有默认路由 / NAT 没配 |
| DHCP 拿不到 | 池没配 / 中继 / 地址耗尽 |
| ACL 生效但全断 | 忘了最后的 permit any |
| Trunk 不通 | 两端封装不一致 / 允许的 VLAN 没放行 |

## 十一、加分项

```
□ 配 STP 防止环路
□ 用 OSPF 代替静态路由
□ 加端口安全（限制 MAC 数）
□ 配 SSH 远程管理
□ 做备份配置（copy run start）
```

## 下一步

回 [分类导航](../nav.html) 继续探索。

