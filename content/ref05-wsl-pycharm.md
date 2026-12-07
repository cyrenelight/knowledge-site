# PyCharm 跑 Python 却弹出 WSL 更新提示

## 现象

在 PyCharm 里点运行某个 `.py`（比如爬虫 spider 脚本），结果没跑起来，反而弹出一个黑窗口：

```
适用于 Linux 的 Windows 子系统必须更新到最新版本才能继续。可通过运行
"wsl.exe --update" 进行更新。
有关详细信息，请访问 https://aka.ms/wslinstall
按任意键安装适用于 Linux 的 Windows 子系统。按 ESC 或 CTRL-C 取消。
此提示将在 60 秒后超时。
```

窗口标题是 `C:\Windows\System32\wsl.exe`。

**这不是你的代码报错，是"启动 Python 之前那一步"卡住了。**

## 一句话原因

**这个 PyCharm 项目用的不是 Windows 上的 Python，而是 WSL（Linux 子系统）里的 Python。**

于是 PyCharm 启动脚本时先去调 `wsl.exe`，WSL 版本旧，就弹出更新提示，脚本根本没开始跑。

## 先确认是不是这个原因

两处任选其一：

**① 看运行窗口的第一行命令**

路径里出现 `\\wsl$`、`Ubuntu`、`/usr/bin/python` 就是 WSL 解释器。

**② 看项目设置**

```
File → Settings → Project: 项目名 → Python Interpreter
```

如果写着 `WSL (Ubuntu) /usr/bin/python3`，就是它。

命令行也能查：

```powershell
wsl --status
wsl -l -v
```

能看到 `Ubuntu  Stopped  2` 说明 WSL 装着、当前没运行。

## 修法 A：换回 Windows 的 Python（推荐）

**适合：脚本里有 `D:\...`、`C:\...` 这类 Windows 路径的情况。**

```
1. PyCharm 里按 ESC 取消那个提示
2. File → Settings → Project: 项目名 → Python Interpreter
3. 点 Add Interpreter → Add Local Interpreter
4. 选 System Interpreter（或 Virtualenv）
5. 选一个 Windows 上的 python.exe
   例如：C:\Python312\python.exe
        或 C:\Users\你\AppData\Local\Programs\Python\Python312\python.exe
6. 确定后重新运行
```

::: tip
**改完立刻能跑，不用碰 WSL。**
这是最省事的方案，尤其对"别人的项目/网上下的项目"。
:::

## 修法 B：更新 WSL，继续用 Linux 解释器

**适合：确实想在 Linux 环境里跑（比如要装某些只支持 Linux 的库）。**

管理员身份打开 PowerShell：

```powershell
wsl --update
wsl --version
```

看到版本号就成功了。

如果 `wsl --update` 卡住或报网络错误，换这个：

```powershell
wsl --update --web-download
```

还不行就去 **Microsoft Store** 搜「Windows Subsystem for Linux」安装。

## 路径大坑：WSL 里没有 `D:\`

**这是换到 WSL 后最常见的第二个错误。**

| Windows 路径 | 在 WSL 里要写成 |
|---|---|
| `D:\学习电脑\爬虫\data.csv` | `/mnt/d/学习电脑/爬虫/data.csv` |
| `C:\Users\cs549\Desktop` | `/mnt/c/Users/cs549/Desktop` |
| `D:/project/main.py` | `/mnt/d/project/main.py` |

如果脚本里写死了 `D:\...`，在 WSL 里会报 **No such file or directory**——不是文件没了，是路径不对。

::: warn
**中文路径在 `/mnt/d/` 下也可能出问题**（编码或空格）。
实在要跑，先把项目放到纯英文路径下。
:::

## 为什么会出现这个设置

常见三种情况：

```
① 项目是从别人那儿拷来的，.idea 文件夹里带着原来的 WSL 解释器配置
② 自己在 PyCharm 里加过 WSL 解释器（想用 Linux 环境）
③ PyCharm 的 Terminal 被设成了 WSL，顺手用了
```

**不管哪种，改解释器就能解决。**

## 常见问题

**Q：直接按 ESC 取消会怎样？**
只是不更新，`wsl.exe` 这个入口还是旧的。你的脚本仍然不会跑，PyCharm 会报"无法启动解释器"。

**Q：更新完还会再弹吗？**
不会。`wsl.exe` 换成新版本后就不再提示。

**Q：我不想用 Linux，能彻底关掉吗？**
可以。控制面板 → 程序和功能 → 启用或关闭 Windows 功能 → 取消勾选「适用于 Linux 的 Windows 子系统」，重启。
（已经装的 Ubuntu 数据会保留，但暂时用不了。）

**Q：WSL 和虚拟机有什么区别？**
WSL 轻、秒开、和 Windows 共享文件，适合日常敲命令和开发；
虚拟机重、隔离强、有完整桌面，适合学 Kali、跑实验。见 [虚拟机与快照](04-vm.html)。

## 相关

- [第一次用命令行](05b-cmdline.html)
- [Linux 与发行版](03-linux.html)
- [虚拟机与快照](04-vm.html)
