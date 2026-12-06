# bat 实战案例

> 五个能直接拿去用的脚本，**每个都带解释。**

::: tip 前置知识
先看 [bat 语法详解](10b-bat-syntax.html)。
:::

## 案例一：一键开工

**需求**：打开学习目录、Obsidian、一个终端。

```bat
@echo off
rem 打开学习目录
start "" explorer.exe "D:\学习电脑"

rem 打开 Obsidian
start "" "%LOCALAPPDATA%\Programs\Obsidian\Obsidian.exe"

rem 打开终端并进入项目目录
start "" cmd /k "cd /d D:\学习电脑\03_Vue\vue学习\vue-study"

rem 稍等一下，让窗口别叠在一起
ping -n 3 127.0.0.1 >nul
exit
```

::: tip start "" 的两个引号
第一个引号是"窗口标题"（留空），第二个才是路径。

**不加第一个空引号，路径带空格时会出错。**
:::

## 案例二：批量重命名

**需求**：把当前目录所有 `.jpg` 改成 `照片_编号.jpg`。

```bat
@echo off
setlocal enabledelayedexpansion

set N=0
for %%f in (*.jpg) do (
    set /a N+=1
    set NAME=照片_!N!.jpg
    echo %%f  →  !NAME!
    ren "%%f" "!NAME!"
)

echo.
echo 完成，共处理 !N! 个文件
pause
```

::: danger 先预览再执行
把 `ren` 那行**先注释掉**，跑一遍看看输出对不对。

**确认无误再取消注释。改名是不可逆的。**
:::

## 案例三：备份重要文件夹

**需求**：把学习资料复制到移动硬盘，带日期。

```bat
@echo off
set SRC=D:\学习电脑
set DST=E:\备份\学习资料_%DATE:~0,4%%DATE:~5,2%%DATE:~8,2%

echo 正在备份到 %DST%
mkdir "%DST%" 2>nul

xcopy "%SRC%" "%DST%" /E /I /Y /Q

if %ERRORLEVEL% EQU 0 (
    echo 备份完成
) else (
    echo 备份失败，错误码 %ERRORLEVEL%
)
pause
```

| 参数 | 作用 |
|---|---|
| `/E` | 包含空目录 |
| `/I` | 目标是目录（不存在就创建） |
| `/Y` | 不询问覆盖 |
| `/Q` | 安静模式 |

::: warn 日期截取可能不对
`%DATE%` 的格式随系统语言变化。

中文系统通常是 `2026/12/05 周五`，所以 `~0,4` 取年、`~5,2` 取月、`~8,2` 取日。

**先 `echo %DATE%` 看一眼再写。**
:::

## 案例四：清理临时文件

**需求**：删除系统临时目录里超过 7 天的文件。

```bat
@echo off
echo 正在清理临时文件...

forfiles /p "%TEMP%" /s /m *.* /d -7 /c "cmd /c del @path" 2>nul

echo 清理完成
pause
```

`forfiles` 是 Windows 自带的"按时间筛选文件"工具。

| 参数 | 作用 |
|---|---|
| `/p` | 目录 |
| `/s` | 含子目录 |
| `/d -7` | 7 天前 |
| `/c` | 对每个文件执行的命令 |

::: danger 别对 C:\Windows 用
把 `%TEMP%` 换成系统目录，可能删掉正在用的文件。

**只在临时目录和自己的目录用。**
:::

## 案例五：检查服务并重启

**需求**：某个程序挂了就重新启动。

```bat
@echo off
tasklist /fi "imagename eq notepad.exe" | find /i "notepad.exe" >nul

if %ERRORLEVEL% EQU 0 (
    echo 程序正在运行
) else (
    echo 程序未运行，正在启动...
    start "" notepad.exe
)
```

`tasklist` 看进程，`find` 找关键词，`%ERRORLEVEL%` 判断结果。

**这个模式可以改成"守护进程"**，配合计划任务每 5 分钟跑一次。

## 六个通用技巧

| 技巧 | 写法 |
|---|---|
| 静默运行 | `>nul 2>&1` |
| 输出到日志 | `>> log.txt 2>&1` |
| 以管理员运行 | 脚本开头加提权代码，或右键"以管理员身份运行" |
| 暂停看报错 | 结尾 `pause` |
| 显示进度 | `echo 第 1 步...` |
| 判断文件存在 | `if exist "路径"` |

## 一个模板

```bat
@echo off
chcp 65001 >nul
setlocal

echo ===== 开始 =====

rem ==== 你的代码 ====

echo ===== 完成 =====
pause
```

`chcp 65001` 把编码切成 UTF-8（解决部分中文显示问题）。

## 下一步

bat 的极限到了，该上 PowerShell：[PowerShell 入门](10d-powershell.html)。

