# PyCharm 的 Python 解释器怎么选

## 一句话

**解释器 = 用哪个 Python 跑你的代码。**

同一个项目，选错解释器，就会出现「明明装了库却 import 不到」「运行没反应」「跑的是别的 Python」这类怪事。

## 四种常见解释器，什么时候用哪个

| 类型 | 长什么样 | 什么时候用 | 推荐度 |
|---|---|---|---|
| **系统解释器** | `C:\Python312\python.exe` | 只有一个项目、随便写写 | ⭐ |
| **虚拟环境**（venv） | `项目\.venv\Scripts\python.exe` | **每个正经项目都该用** | ⭐⭐⭐⭐⭐ |
| **Conda 环境** | `C:\Users\你\miniconda3\envs\xxx\python.exe` | 数据科学、AI、需要装 CUDA 版库 | ⭐⭐⭐⭐ |
| **WSL / 远程** | `\\wsl$\Ubuntu\usr\bin\python3` | 需要 Linux 环境（某些库只支持 Linux） | ⭐⭐ |

::: tip
**默认建议：一个项目一个 venv。**
好处是「装坏了直接删掉重建」，不会污染 System Python 和其他项目。
:::

## 设置解释器：三步

```
1. File → Settings → Project: 项目名 → Python Interpreter
   （新版是 File → Settings → Python Interpreter）

2. 右上角 Add Interpreter → Add Local Interpreter

3. 选类型：
   · Virtualenv Environment → New（新建一个）
   · 或 System Interpreter → 选已有的 python.exe

4. 确定 → 等它建立索引（右下角有进度条）
```

## 怎么判断「现在用的是哪个」

**三处都能看：**

```
① 右下角状态栏
   会显示 Python 3.12 (项目名) 之类

② Settings → Python Interpreter
   顶部会显示路径

③ 运行窗口第一行
   能看到实际执行的 python 路径
```

## 常见问题对照表

| 你遇到的现象 | 真正的原因 | 怎么修 |
|---|---|---|
| `No interpreter configured` | 还没选解释器 | Settings 里选一个 |
| `ModuleNotFoundError: No module named 'xxx'` | 库装在了**别的** Python 里 | 确认解释器，再用它的 pip 装 |
| 终端里 `pip install` 成功，PyCharm 还是找不到 | 终端用的是另一个环境 | 用 PyCharm 底部的 Terminal（会自动激活当前环境） |
| 运行结果和代码对不上 | 跑的是另一个文件 / 缓存 | 看运行窗口第一行的路径和文件名 |
| `SyntaxError` 但代码看着没错 | Python 版本太老 | 换 3.10+ 的解释器 |
| 一运行就弹 WSL 更新提示 | 解释器指向了 WSL | 见 [PyCharm 弹出 WSL 更新提示](ref05-wsl-pycharm.html) |
| 装包特别慢 / 报 SSL 错误 | 默认源在国外 | 换清华源（见下） |

## 用命令行建虚拟环境（最稳）

```powershell
cd D:\你的项目
python -m venv .venv

# 激活（PowerShell）
.\.venv\Scripts\Activate.ps1

# 激活（cmd）
.venv\Scripts\activate.bat

# 装库
pip install requests

# 导出依赖清单
pip freeze > requirements.txt
```

然后在 PyCharm 里选 `项目\.venv\Scripts\python.exe` 作为解释器。

## 换清华源（装包快很多）

```powershell
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
```

一条命令，永久生效。装回原来的源：

```powershell
pip config unset global.index-url
```

## 换解释器会影响什么

| 会变 | 不会变 |
|---|---|
| 能 import 到哪些库 | 你的代码文件 |
| Python 版本（3.10 / 3.12） | 项目里的数据文件 |
| 路径（Windows 还是 WSL） | Git 记录 |

::: warn
**换了解释器，之前那个环境里装的库就「看不见」了。**
如果新环境报缺库，在**新环境**里重新 `pip install` 一遍，或者用 `requirements.txt` 一次性装。
:::

## 几个实用习惯

**① 每个项目一个 venv，目录名统一叫 `.venv`**

好记，而且大多数工具默认就找这个名字。

**② 别把 `.venv` 提交到 Git**

在 `.gitignore` 里加一行：

```
.venv/
```

**③ 用 requirements.txt 记录依赖**

```
pip freeze > requirements.txt    # 导出
pip install -r requirements.txt  # 别人/新机器还原
```

**④ 装 AI 相关库优先用 Conda**

因为 CUDA、PyTorch 这些依赖复杂，Conda 处理得比 pip 干净。

## 相关

- [PyCharm 弹出 WSL 更新提示](ref05-wsl-pycharm.html)
- [Python 学习路线](py00-track.html)
- [第一课：装环境跑第一个程序](py01-setup.html)
- [乱码是怎么来的](ref04-garbled.html)
