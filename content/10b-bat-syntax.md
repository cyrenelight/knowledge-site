# bat 语法详解

> 变量、判断、循环、参数、函数——**bat 也能写正经程序。**

::: tip 前置知识
先看 [脚本是什么](10-bat.html)。
:::

## 一、注释与输出

```bat
@echo off
rem 这是注释（推荐）
:: 这也是注释（行首两个冒号，更快）

echo 普通输出
echo.            输出空行
echo 带空格的 文字
```

::: warn @echo off 要放第一行
不加它，每条命令本身也会被打印出来：

```
C:\>echo 你好
你好
C:\>pause
请按任意键继续...
```

**加了它，只显示结果。**
:::

## 二、变量

```bat
@echo off
set NAME=张三
set PATH_D=%CD%\output

echo 你好，%NAME%
echo 输出目录：%PATH_D%
```

| 要点 | 说明 |
|---|---|
| `set 名=值` | 等号两边**不能有空格**（有空格会变成变量名的一部分） |
| `%名%` | 使用变量，两边加百分号 |
| 中文变量名 | **不推荐**，容易乱码 |

### 常用内置变量

| 变量 | 含义 |
|---|---|
| `%CD%` | 当前目录 |
| `%DATE%` | 日期 |
| `%TIME%` | 时间 |
| `%USERNAME%` | 用户名 |
| `%TEMP%` | 临时目录 |
| `%1` `%2` | 第 1、2 个参数 |

## 三、参数

```bat
@echo off
rem 用法：脚本.bat 参数1 参数2
echo 第一个参数：%1
echo 第二个参数：%2
echo 全部参数：%*
```

**拖文件到 bat 图标上**，文件路径会变成 `%1`——这是很多工具的实现方式。

## 四、条件判断

```bat
@echo off
if exist "D:\学习电脑" (
    echo 目录存在
) else (
    echo 目录不存在
)
```

### 比较

```bat
if "%1"=="start" echo 启动
if %ERRORLEVEL% NEQ 0 echo 上一步失败了

rem 数字比较用 EQU NEQ LSS LEQ GTR GEQ
if 5 GTR 3 echo 五大于三
```

::: warn 字符串比较要加引号
```bat
if %1==start echo ok     ❌ 参数为空时语法错误
if "%1"=="start" echo ok ✅
```
:::

## 五、循环

### 遍历文件

```bat
@echo off
for %%f in (*.txt) do (
    echo 处理 %%f
)
```

::: tip %% 和 %
在 bat 文件里用 `%%f`，在命令行直接敲用 `%f`。

**写进文件时一定要双百分号。**
:::

### 数字循环

```bat
for /l %%i in (1,1,10) do echo 第 %%i 次
```

`(起始,步长,结束)`。

### 遍历目录

```bat
for /r "D:\学习电脑" %%f in (*.md) do echo %%f
```

## 六、调用其他 bat（相当于函数）

```bat
@echo off
call :hello 张三
call :hello 李四
goto :eof

:hello
echo 你好，%1
goto :eof
```

`call :标签 参数` 调用，`:标签` 定义，`goto :eof` 返回。

## 七、错误处理

```bat
@echo off
some-command
if %ERRORLEVEL% NEQ 0 (
    echo 出错了，退出码 %ERRORLEVEL%
    pause
    exit /b 1
)
```

| 变量 | 含义 |
|---|---|
| `%ERRORLEVEL%` | 上一条命令的返回码，0 = 成功 |
| `exit /b 1` | 带返回码退出 |

## 八、文件操作

```bat
copy a.txt b.txt          复制
move a.txt D:\backup\     移动
del a.txt                 删除
ren a.txt b.txt           重命名
mkdir 新目录              新建目录
rmdir /s /q 目录          删除目录（危险）
type a.txt                显示内容
```

::: danger /q 和 /s 组合
`rmdir /s /q` 会**静默删除整个目录树**，不问确认。

写错路径就没了。**先在测试目录里试。**
:::

## 九、等待与暂停

```bat
timeout /t 5 /nobreak     等 5 秒
ping -n 6 127.0.0.1 >nul  等 5 秒（兼容老系统）
pause                     等按键
```

::: warn timeout 在某些环境会报错
如果你在**非交互环境**（比如被程序调用）跑 `timeout`，会报"不支持输入重定向"。

用 `ping -n N 127.0.0.1 >nul` 更稳。
:::

## 十、常见坑

| 坑 | 说明 |
|---|---|
| 中文乱码 | 保存编码要用 **ANSI**（GBK） |
| 路径带空格 | 加引号 `"C:\Program Files\x.exe"` |
| `%` 被吃掉 | 文件里循环变量要用 `%%` |
| 变量不展开 | 在 `for`/`if` 块里要用 `setlocal enabledelayedexpansion` 配合 `!变量!` |
| 窗口一闪而过 | 结尾加 `pause` |

### 延迟展开（进阶）

```bat
@echo off
setlocal enabledelayedexpansion
set N=0
for %%f in (*.txt) do (
    set /a N+=1
    echo 第 !N! 个：%%f
)
```

**块里要用 `!变量!` 而不是 `%变量%`**，因为 `%` 在解析整个块时就展开了。

## 下一步

语法会了，看五个能直接用的例子：[实战案例](10c-bat-practice.html)。

