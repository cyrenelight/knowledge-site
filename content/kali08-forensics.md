# 第 9 篇：数字取证入门

> 渗透是"找门进去"，取证是"从废墟里还原发生了什么"。

## 一、取证的铁律：只读

::: danger 第一原则
**永远不要修改原始证据。**

拿到磁盘镜像、内存文件、日志，第一件事是做**副本**，所有分析都在副本上做。

改一个字节，证据就失去法律效力。
:::

## 二、三个层次

| 层次 | 对象 | 工具 |
|---|---|---|
| 磁盘取证 | 硬盘镜像 | `dd` / `dcfldd` / autopsy |
| 内存取证 | 内存转储 | volatility / **volatility3** |
| 文件取证 | 单个文件 | binwalk / foremost / exiftool |

## 三、制作镜像

```bash
# dd：最基础（慢，但到处都有）
sudo dd if=/dev/sdb of=/evidence/disk.img bs=4M status=progress

# dcfldd：带进度和哈希校验，更专业
sudo dcfldd if=/dev/sdb of=/evidence/disk.img hash=sha256 hashlog=/evidence/hash.txt
```

**哈希值就是"证据完整性"的证明** —— 之后每次分析前后都算一次比对。

## 四、binwalk：从固件里挖东西

```bash
binwalk firmware.bin           # 看里面嵌了什么
binwalk -e firmware.bin        # 提取
```

做 IoT 安全时常用：拆固件找密码、找后门。

## 五、autopsy：图形化验尸

Kali 菜单里打开（`sudo autopsy`，或通过浏览器 `http://localhost:9999/autopsy`）。

流程：

```
① 新建案件（Case）
② 添加数据源（磁盘镜像）
③ 等它建索引（文件系统 + 关键字）
④ 按文件类型 / 时间线 / 关键字查
```

适合教学和入门，**能看到完整流程**。

## 六、volatility：内存取证

内存里有**磁盘上没有的东西**：运行中的进程、网络连接、明文密码、解密的文档。

```bash
# 先判断内存镜像来自哪个系统
vol -f memory.raw windows.info

# 看进程
vol -f memory.raw windows.pslist

# 看网络连接
vol -f memory.raw windows.netscan

# 找文件
vol -f memory.raw windows.filescan
```

## 七、这一篇的重点

**工具会过时，方法不会：**

| 方法 | 说明 |
|---|---|
| 先取证再分析 | 副本 + 哈希 |
| 时间线 | 把事件按时间排，因果就出来了 |
| 交叉验证 | 内存说 A，磁盘说 B，再找日志 |
| 记录每一步 | 报告里要能复现你的操作 |

## 相关

- [第 8 篇：无线](kali07-wireless.html)
- [工具大全 · 取证类](kali09-tools.html)
- [磁盘与文件系统](86-disk.html)
