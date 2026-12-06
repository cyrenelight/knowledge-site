# PowerShell 入门

> bat 能做的它都能做，**bat 做不到的它也能。**

::: tip 前置知识
先看 [bat 语法详解](10b-bat-syntax.html)。
:::

## 一、为什么需要 PowerShell

| 局限 | bat | PowerShell |
|---|---|---|
| 处理对象 | 只能处理文本 | **能处理对象** |
| 管道 | 传文本 | **传对象** |
| 网络请求 | 做不到 | `Invoke-RestMethod` |
| JSON | 很难 | `ConvertFrom-Json` |
| 错误处理 | 只有 ERRORLEVEL | `try/catch` |

::: tip 一句话
**bat 的世界里一切都是字符串；PowerShell 的世界里一切都是对象。**
:::

## 二、第一个脚本

新建 `test.ps1`：

```powershell
Write-Host "你好"
```

运行：

```powershell
powershell -ExecutionPolicy Bypass -File test.ps1
```

::: warn 执行策略
Windows 默认禁止运行 ps1 脚本（安全考虑）。

三种解决：
① 单次绕过：`-ExecutionPolicy Bypass`
② 当前用户放开：`Set-ExecutionPolicy RemoteSigned -Scope CurrentUser`
③ 右键 → 使用 PowerShell 运行
:::

## 三、基本语法

```powershell
# 变量（不用声明类型）
$name = "张三"
$count = 10
$list = @(1, 2, 3)

# 输出
Write-Host "你好，$name"
"也可以用字符串插值"

# 判断
if ($count -gt 5) {
    Write-Host "大于 5"
} elseif ($count -eq 5) {
    Write-Host "等于 5"
} else {
    Write-Host "小于 5"
}

# 循环
foreach ($i in 1..5) {
    Write-Host "第 $i 次"
}

for ($i = 0; $i -lt 3; $i++) { }
```

### 比较运算符（和别的语言不一样）

| 运算符 | 含义 |
|---|---|
| `-eq` | 等于 |
| `-ne` | 不等于 |
| `-gt` / `-lt` | 大于 / 小于 |
| `-ge` / `-le` | 大于等于 / 小于等于 |
| `-like` | 通配符匹配 |
| `-match` | 正则匹配 |

**不是 `==`，是 `-eq`。**

## 四、管道：PowerShell 的灵魂

```powershell
Get-Process | Where-Object { $_.CPU -gt 100 } | Sort-Object CPU -Descending

Get-ChildItem -Recurse -Filter *.md |
    Where-Object { $_.Length -gt 10KB } |
    Select-Object Name, Length
```

`$_` 表示"当前这个对象"。

**和 Linux 不同：传的是对象，不是文本。**

## 五、常用命令

| 命令 | 作用 | 等价于 |
|---|---|---|
| `Get-ChildItem` | 列目录 | `ls` / `dir` |
| `Get-Content` | 读文件 | `cat` |
| `Set-Content` | 写文件 | |
| `Copy-Item` | 复制 | `cp` |
| `Move-Item` | 移动 | `mv` |
| `Remove-Item` | 删除 | `rm` |
| `Get-Process` | 进程 | `ps` |
| `Get-Service` | 服务 | |
| `Invoke-WebRequest` | 发请求 | `curl` |
| `Test-Path` | 路径存在 | |

::: tip 命令有别名
`ls`、`dir`、`cat`、`cp`、`rm` 在 PowerShell 里都能用，它们是别名的简称。
:::

## 六、处理 JSON 与网络

```powershell
# 请求接口
$r = Invoke-RestMethod -Uri "https://api.example.com/list"
$r | ForEach-Object { $_.name }

# JSON 互转
$obj = '{"a":1}' | ConvertFrom-Json
$str = $obj | ConvertTo-Json
```

**bat 做这个要写几十行，这里三行。**

## 七、错误处理

```powershell
try {
    Get-Content "不存在的文件.txt"
} catch {
    Write-Host "出错了：$($_.Exception.Message)" -ForegroundColor Red
}
```

## 八、一个实用例子

**统计各目录大小：**

```powershell
Get-ChildItem C:\ -Directory | ForEach-Object {
    $size = (Get-ChildItem $_.FullName -Recurse -File -ErrorAction SilentlyContinue |
             Measure-Object Length -Sum).Sum
    [PSCustomObject]@{
        目录 = $_.Name
        GB = [math]::Round($size / 1GB, 2)
    }
} | Sort-Object GB -Descending | Select-Object -First 10
```

**输出是一张表，不是一堆文本。**

## 九、什么时候用哪个

| 场景 | 选择 |
|---|---|
| 打开几个程序 | bat |
| 简单文件操作 | bat |
| 处理数据/JSON/网络 | **PowerShell** |
| 需要 try/catch | **PowerShell** |
| 给别人用、要双击 | bat（或给 ps1 做快捷方式） |

## 十、学习路径

```
1. 会 Get-ChildItem / Get-Content / Where-Object
2. 会 foreach 和 if
3. 会管道组合
4. 会 try/catch
5. 会调用 REST 接口
```

**到第 3 步，日常自动化就够了。**

## 下一步

系统层面的自动化：[定时任务](88-cron.html)。

