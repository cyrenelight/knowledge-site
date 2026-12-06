# 磁盘与文件系统

> 「C 盘又红了」——**先看清楚是谁占的，再动手。**

## 一、先理解空间去哪了

C 盘占用大致分四类：

| 类别 | 典型内容 | 能不能删 |
|---|---|---|
| **系统** | Windows、系统文件 | 不能 |
| **程序** | Program Files | 用卸载 |
| **用户数据** | 桌面、下载、文档 | 能，但要搬 |
| **缓存临时** | Temp、更新包、浏览器缓存 | **能，先清这个** |

::: warn 最大的误区
"我把软件都装 D 盘了，C 盘怎么还是满？"

**因为 C 盘和 D 盘是同一块物理硬盘的两个分区**——程序装在 D，但缓存、更新、用户数据仍然往 C 写。
:::

## 二、找出真正的"黑洞"

Windows 自带工具不够快。推荐 **WizTree**：扫描整块盘只要几秒，用色块显示谁最大。

手动也有办法：

```powershell
# 看每个一级目录多大
Get-ChildItem C:\ -Directory -ErrorAction SilentlyContinue | ForEach-Object {
  $s = (Get-ChildItem $_.FullName -Recurse -File -ErrorAction SilentlyContinue |
        Measure-Object Length -Sum).Sum
  [PSCustomObject]@{ 目录 = $_.Name; GB = [math]::Round($s/1GB, 2) }
} | Sort-Object GB -Descending | Select-Object -First 10
```

常见的几处：

| 位置 | 内容 |
|---|---|
| `C:\Windows\Temp` | 临时文件 |
| `%LOCALAPPDATA%` | 各种软件缓存 |
| `C:\Windows\SoftwareDistribution\Download` | 更新包 |
| `hiberfil.sys` | 休眠文件（≈ 内存大小） |
| 系统还原点 | 几 GB 到几十 GB |
| 微信/QQ 文件 | 聊天图片视频，动辄几十 G |

## 三、清理的正确顺序

```
1. 磁盘清理（cleanmgr）—— 清临时文件、更新包
2. 卸载不用的软件
3. 搬走用户数据（桌面、下载、文档）
4. 清浏览器缓存
5. 关闭休眠（不用的话）
6. 限制系统还原点大小
```

**不要一上来就删 `C:\Windows` 里的东西。**

## 四、休眠文件怎么办

```powershell
powercfg /h off        # 关闭休眠，删除 hiberfil.sys
powercfg /h on         # 需要时再开
```

**笔记本用户常需要休眠，别随便关。**

## 五、Linux 这边怎么看

```bash
df -h                  各分区使用率
du -sh * | sort -h     当前目录下谁大
du -h --max-depth=1 /  一级目录
ncdu /                 交互式查看（推荐）
```

### 文件被删了但空间没释放

**经典问题**：进程还占着已被删除的文件。

```bash
lsof | grep deleted
```

**重启那个进程，空间才会释放。**

## 六、文件系统：为什么 U 盘不能存大文件

| 系统 | 单文件上限 | 平台 |
|---|---|---|
| FAT32 | **4 GB** | 通用 |
| exFAT | 16 EB | 通用 |
| NTFS | 16 EB | Windows |
| ext4 | 16 TB | Linux |

**"U 盘拷 8G 电影失败"，就是因为它是 FAT32。**

格式化成 exFAT 就行（但要注意某些老设备不认）。

## 七、SSD 的几件事

| 说法 | 真相 |
|---|---|
| 要定期碎片整理 | ❌ **不要**，伤寿命 |
| 分区越多越好 | ❌ 没必要 |
| 不能写满 | ✅ 留 10~20% 空间 |
| 会突然坏 | 会，所以**要备份** |

::: danger SSD 的坏法
机械硬盘坏之前通常有异响、变慢的征兆。

**SSD 可能毫无征兆地直接不认盘。**

所以：**重要数据必须有第二份。**
:::

## 八、分区与扩容

| 场景 | 做法 |
|---|---|
| 虚拟机磁盘不够 | 先扩 vdi/vmdk，再在系统里扩分区 |
| 笔记本换硬盘 | 用 PE + DiskGenius 迁移，或云备份 |
| C 盘空间不够 | 压缩相邻分区 → 扩展 C（**先备份**） |

**动分区前一定备份——失败可能导致数据全失。**

## 九、一份检查清单

```
□ 知道 C 盘被什么占着（用 WizTree 看过）
□ 清了 Temp 和更新包
□ 用户数据搬到了别的盘
□ 休眠/还原点按需调整
□ SSD 留了 10% 空间
□ 重要数据有第二份
```

## 延伸阅读

- 文件系统原理：[文件系统实现](133-fs-impl.html)
- 备份：[备份与恢复演练](149-backup.html)
- 系统变慢：[系统监控](87-monitor.html)

## 下一步

系统卡在哪看哪里：[系统监控](87-monitor.html)。

