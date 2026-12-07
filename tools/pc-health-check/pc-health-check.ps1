# 电脑体检：只读脚本，不改任何设置
# 报告输出到脚本所在目录的「体检报告」文件夹

$ErrorActionPreference = 'SilentlyContinue'
$stamp = Get-Date -Format 'yyyyMMdd-HHmm'
$root = if ($PSScriptRoot) { $PSScriptRoot } else { Split-Path -Parent $MyInvocation.MyCommand.Path }
$outDir = Join-Path $root '体检报告'
New-Item -ItemType Directory -Path $outDir -Force | Out-Null
$outFile = Join-Path $outDir "体检-$stamp.txt"

$lines = New-Object System.Collections.Generic.List[string]
function Line($t = '') { $script:lines.Add([string]$t) }
function Title($t) {
    Line ''
    Line ('=' * 60)
    Line "  $t"
    Line ('=' * 60)
}

$os = Get-CimInstance Win32_OperatingSystem
Line "电脑体检报告  $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
Line "主机：$env:COMPUTERNAME   用户：$env:USERNAME"
Line "系统：$($os.Caption)  版本 $($os.Version)"

# ---------- 一、开机启动项 ----------
Title '一、开机启动项'
foreach ($s in (Get-CimInstance Win32_StartupCommand)) {
    Line ("[{0}] {1}" -f $s.Location, $s.Name)
    Line ("      命令: {0}" -f $s.Command)
}

$folders = @(
    [Environment]::GetFolderPath('Startup'),
    "$env:ProgramData\Microsoft\Windows\Start Menu\Programs\Startup"
)
foreach ($f in $folders) {
    if (Test-Path $f) {
        Line ''
        Line "启动文件夹：$f"
        $items = Get-ChildItem $f -File
        if ($items) {
            foreach ($i in $items) { Line ("      - {0}  ({1:N0} KB)" -f $i.Name, ($i.Length / 1KB)) }
        } else { Line '      （空）' }
    }
}

# ---------- 二、计划任务 ----------
Title '二、计划任务（只列会跑程序/脚本的）'
$count = 0
foreach ($t in (Get-ScheduledTask)) {
    if ($t.State -eq 'Disabled') { continue }
    foreach ($a in $t.Actions) {
        $ex = "$($a.Execute) $($a.Arguments)"
        if ($ex -match '\.(bat|cmd|ps1|vbs|py)\b' -or $ex -match 'cmd\.exe|powershell|wscript|cscript|\.exe') {
            $info = Get-ScheduledTaskInfo -TaskName $t.TaskName -TaskPath $t.TaskPath
            Line ("[{0}] {1}{2}" -f $t.State, $t.TaskPath, $t.TaskName)
            $cmd = "      执行: $ex"
            if ($cmd.Length -gt 150) { $cmd = $cmd.Substring(0, 150) + '...' }
            Line $cmd
            if ($info -and $info.LastRunTime.Year -gt 2000) {
                Line ("      上次运行: {0}  结果: {1}" -f $info.LastRunTime, $info.LastTaskResult)
            }
            $count++
        }
    }
}
if ($count -eq 0) { Line '  （没有发现）' }

# ---------- 三、自启服务 ----------
Title '三、自动启动的服务（非微软）'
$svcs = Get-CimInstance Win32_Service | Where-Object {
    $_.StartMode -eq 'Auto' -and $_.PathName -and
    $_.PathName -notmatch 'system32|syswow64|windows\\'
}
if ($svcs) {
    foreach ($s in $svcs) {
        Line ("[{0}] {1}" -f $s.State, $s.Name)
        $p = $s.PathName
        if ($p.Length -gt 140) { $p = $p.Substring(0, 140) + '...' }
        Line ("      路径: $p")
    }
} else { Line '  （没有）' }

# ---------- 四、最近安装的软件 ----------
Title '四、最近安装 / 更新的软件（按日期倒序，前 20）'
$keys = @(
    'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*',
    'HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*',
    'HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*'
)
$apps = Get-ItemProperty $keys | Where-Object { $_.DisplayName -and $_.InstallDate } | ForEach-Object {
    $d = $null
    [void][datetime]::TryParseExact($_.InstallDate, 'yyyyMMdd', $null, 'None', [ref]$d)
    if ($d) {
        [pscustomobject]@{
            Name = $_.DisplayName; Date = $d; Publisher = $_.Publisher
        }
    }
} | Sort-Object Date -Descending | Select-Object -First 20

if ($apps) {
    foreach ($a in $apps) {
        Line ("{0:yyyy-MM-dd}  {1}  [{2}]" -f $a.Date, $a.Name, $a.Publisher)
    }
} else { Line '  （读不到安装日期，可能系统未记录）' }

# ---------- 五、正在跑的控制台程序 ----------
Title '五、当前在跑的 cmd / powershell / python / node'
$procs = Get-CimInstance Win32_Process | Where-Object {
    $_.Name -match '^(cmd|powershell|pwsh|conhost|python|pythonw|node|wscript|cscript)\.exe$'
}
if ($procs) {
    foreach ($p in $procs) {
        Line ("PID {0,-6} {1}" -f $p.ProcessId, $p.Name)
        $cl = $p.CommandLine
        if ($cl) {
            if ($cl.Length -gt 150) { $cl = $cl.Substring(0, 150) + '...' }
            Line ("      命令: $cl")
        }
    }
} else { Line '  （没有）' }

# ---------- 六、磁盘 ----------
Title '六、磁盘剩余空间'
foreach ($d in (Get-CimInstance Win32_LogicalDisk -Filter 'DriveType=3')) {
    Line ("{0}  总 {1,6:N0} GB   剩 {2,6:N0} GB" -f $d.DeviceID, ($d.Size / 1GB), ($d.FreeSpace / 1GB))
}

Line ''
Line '（本报告由只读脚本生成，未修改任何系统设置）'

$lines -join "`r`n" | Out-File -FilePath $outFile -Encoding utf8

Write-Host ''
Write-Host '体检完成，报告已保存：' -ForegroundColor Green
Write-Host "  $outFile" -ForegroundColor Cyan
Write-Host ''
Write-Host '这份报告是只读的，没有改动任何系统设置。' -ForegroundColor DarkGray
Start-Process notepad.exe $outFile
