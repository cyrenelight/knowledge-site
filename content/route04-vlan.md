# 第 4 课：VLAN 与 Trunk

> 同一个交换机上的电脑，**怎么让它们"互相看不见"？**

## 这一课在整条路的哪里

```
第2课 交换机与IP
第3课 子网划分
第4课 VLAN ← 你在这里
第5课 路由基础
```

## 一、问题

公司的财务和市场，**各买了一台交换机不划算**。

```
一台交换机，接 20 台电脑
├── 财务 10 台（192.168.10.x）
└── 市场 10 台（192.168.20.x）
```

**问题**：只要它们在同一台交换机上，**改个 IP 就能互相访问**。

**交换机不隔离广播域**（上一课讲过）。

## 二、VLAN 是什么

**在同一个物理交换机上，划分出多个"逻辑交换机"。**

```
        Switch1
     ┌────────────┐
     │  VLAN 10   │  ← 财务（Fa0/1~10）
     │  VLAN 20   │  ← 市场（Fa0/11~20）
     └────────────┘
```

**VLAN 10 和 VLAN 20 之间默认完全隔离**，就像两台独立的交换机。

| 好处 | 说明 |
|---|---|
| 隔离广播 | 广播只在本 VLAN 内 |
| 安全 | 不同 VLAN 不能直接通信 |
| 灵活 | 按部门分，不用换线 |
| 省钱 | 一台交换机当多台用 |

## 三、实验一：单交换机划分 VLAN

### ① 拓扑

```
PC1 ─ Fa0/1 ┐
PC2 ─ Fa0/2 ┘  VLAN 10（财务）
PC3 ─ Fa0/3 ┐
PC4 ─ Fa0/4 ┘  VLAN 20（市场）
```

### ② 配 IP

| 设备 | IP |
|---|---|
| PC1 | 192.168.10.1/24 |
| PC2 | 192.168.10.2/24 |
| PC3 | 192.168.20.1/24 |
| PC4 | 192.168.20.2/24 |

### ③ 交换机配置

```bash
enable
configure terminal

! 建两个 VLAN
vlan 10
 name FINANCE
exit
vlan 20
 name MARKET
exit

! 把端口划进去
interface range fa0/1-2
 switchport mode access
 switchport access vlan 10
 exit

interface range fa0/3-4
 switchport mode access
 switchport access vlan 20
 exit
```

### ④ 验证

```bash
show vlan brief
```

输出会列出每个 VLAN 有哪些端口。

**测试**：

```
PC1 ping PC2   → 通   （同在 VLAN 10）
PC1 ping PC3   → 不通 （VLAN 10 到 VLAN 20）
```

::: warn 即使 IP 在同一网段也不通
就算你把 PC3 改成 `192.168.10.3`，**只要它在 VLAN 20，也 ping 不通 PC1**。

**VLAN 的隔离在二层，比 IP 更底层。**
:::

## 四、为什么需要 Trunk

现在只有一台交换机。**如果财务在 2 楼、市场在 3 楼呢？**

```
Switch1（2 楼）──── Switch2（3 楼）
```

两台交换机之间**只有一根线**，但要走 VLAN 10 和 VLAN 20 两种流量。

**这就是 Trunk（干道）。**

```
一根线上跑多个 VLAN 的数据
靠"标签"（Tag）区分是哪个 VLAN 的
```

::: tip 类比
- **Access 口**：像单行道，只走一个 VLAN（接电脑）
- **Trunk 口**：像高速公路，跑多个 VLAN（接交换机）

**数据过 Trunk 时会打上 VLAN 标签（802.1Q）。**
:::

## 五、实验二：两台交换机 + Trunk

### ① 拓扑

```
Switch1 ──Gi0/1════Gi0/1── Switch2
  │                          │
 PC1(V10)                  PC3(V10)
 PC2(V20)                  PC4(V20)
```

`══` 是 Trunk 链路。

### ② 两台交换机都配 VLAN

```bash
! Switch1 和 Switch2 都要建
vlan 10
vlan 20
```

::: danger 两台都要建
只在 Switch1 建 VLAN 10，Switch2 没有 —— **流量会被丢弃**。

**这是最常见的实验失败原因。**
:::

### ③ 配 Trunk

```bash
! 两台都配
interface gi0/1
 switchport mode trunk
```

### ④ 配 Access 口

**Switch1**：

```bash
interface fa0/1
 switchport mode access
 switchport access vlan 10

interface fa0/2
 switchport mode access
 switchport access vlan 20
```

**Switch2**：同样处理。

### ⑤ 验证

```bash
show interfaces trunk          看 Trunk 状态
show interfaces trunk | include Vlans  看允许的 VLAN
```

**测试**：

```
PC1(V10) ping PC3(V10)  → 通（跨交换机，同 VLAN）
PC1(V10) ping PC4(V20)  → 不通（同交换机，不同 VLAN）
```

## 六、Native VLAN（了解）

Trunk 上**不带标签**的那个 VLAN 叫 Native VLAN，默认是 VLAN 1。

```bash
interface gi0/1
 switchport trunk native vlan 99
```

**两台交换机的 native vlan 必须一致**，否则会出现"VLAN 跳跃"问题。

::: warn 安全建议
**别用 VLAN 1 做 native vlan。**

改成 99 这类不用的 VLAN，减少风险。
:::

## 七、常见错误

| 现象 | 原因 |
|---|---|
| 同 VLAN 跨交换机不通 | 对端交换机没建这个 VLAN |
| Trunk 起不来 | 两端模式不一致（一端 access 一端 trunk） |
| 所有 VLAN 都不通 | Trunk 没允许这些 VLAN |
| 端口划了 VLAN 但还是通 | 忘了 `switchport mode access` |
| 改了配置不生效 | 端口连着设备，可能要 `shutdown` 再 `no shutdown` |

### 排查顺序

```
1. show vlan brief        两边 VLAN 都对吗
2. show interfaces trunk   Trunk 起来了吗
3. show interfaces status  端口 up 吗、在哪个 VLAN
4. 再 ping
```

## 八、VLAN 之间怎么通（预告）

**VLAN 隔离是默认的。要通信，需要三层设备。**

三种办法：

| 方法 | 说明 |
|---|---|
| 单臂路由 | 路由器一个口 + 子接口 |
| **三层交换机（SVI）** | 交换机上配 `interface vlan 10` |
| 多口路由器 | 每个 VLAN 一个口（浪费） |

**第 5 课讲路由，第 10 课综合实验会用三层交换机。**

## 九、课后实验

1. 单交换机划 3 个 VLAN，验证互相不通
2. 两台交换机 + Trunk，同 VLAN 跨交换机通
3. 故意只在一边建 VLAN，观察现象
4. 把 Trunk 改成 `switchport mode access`，看会发生什么

## 下一课

VLAN 之间要通，**得有"会找路"的设备。**

[第 5 课：路由基础 →](route05-route.html)

