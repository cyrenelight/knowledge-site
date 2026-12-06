# 定时任务：让机器按时干活

> 备份、清理、抓数据、发提醒——**都该自动跑。**

## 一、为什么需要它

```
每天手动备份数据库       → 忘了就没了
每小时清理临时文件       → 懒得清，磁盘满了
每天早上抓一次数据       → 起不来就没抓
```

**只要"按固定时间重复"的事，都该交给定时任务。**

## 二、cron 的工作原理

系统里有个叫 **crond** 的守护进程，**每分钟醒来一次**，检查：

```
有没有任务该执行了？
```

有就执行。**所以 cron 的最小精度是 1 分钟。**

::: tip 为什么不是精确到秒
cron 是几十年前设计的，秒级需求很少。

**要秒级用 systemd timer 或写个循环脚本。**
:::

## 三、五个字段

```
*  *  *  *  *   命令
│  │  │  │  │
│  │  │  │  └── 星期几（0-7，0 和 7 都是周日）
│  │  │  └───── 月（1-12）
│  │  └──────── 日（1-31）
│  └─────────── 时（0-23）
└────────────── 分（0-59）
```

| 写法 | 含义 |
|---|---|
| `0 3 * * *` | 每天 3:00 |
| `*/10 * * * *` | 每 10 分钟 |
| `0 9 * * 1` | 每周一 9:00 |
| `0 0 1 * *` | 每月 1 号 0:00 |
| `30 8-18 * * 1-5` | 工作日 8:30~18:30 每小时半点 |

**不用背，[crontab.guru](https://crontab.guru) 填一填就出来。**

## 四、怎么用

```bash
crontab -e      # 编辑（第一次会让你选编辑器）
crontab -l      # 查看当前任务
crontab -r      # 删除全部（小心）
```

一行一条：

```
0 3 * * * /home/cs549/backup.sh >> /home/cs549/backup.log 2>&1
```

## 五、五个必踩的坑

### ① 环境变量不同

**cron 的 PATH 很短**（通常只有 `/usr/bin:/bin`）。

```bash
❌ node index.js
✅ /usr/bin/node /home/user/app/index.js
```

### ② 输出被吞掉

不重定向的话，报错了你完全不知道。

```bash
... >> /var/log/task.log 2>&1
```

### ③ 脚本没有执行权限

```bash
chmod +x backup.sh
```

### ④ 相对路径失效

cron 的工作目录不是你登录时那个。

```bash
cd /home/user/project && /usr/bin/python3 run.py
```

### ⑤ 时区

服务器可能是 UTC，你以为的"凌晨 3 点"其实是北京时间 11 点。

```bash
timedatectl        # 确认时区
```

## 六、systemd timer（更现代）

`/etc/systemd/system/backup.service`：

```ini
[Unit]
Description=Daily backup

[Service]
Type=oneshot
ExecStart=/home/cs549/backup.sh
```

`/etc/systemd/system/backup.timer`：

```ini
[Unit]
Description=Run backup daily

[Timer]
OnCalendar=daily
Persistent=true

[Install]
WantedBy=timers.target
```

```bash
sudo systemctl enable --now backup.timer
systemctl list-timers
```

::: tip Persistent=true 很有用
**关机期间错过的任务，开机后会补跑。**

cron 做不到这点。
:::

## 七、Windows 上的定时任务

**图形界面**：任务计划程序（`taskschd.msc`）

**命令行**：

```powershell
schtasks /create /tn "备份" /tr "D:ackup.bat" /sc daily /st 03:00
schtasks /query /tn "备份"
schtasks /delete /tn "备份" /f
```

## 八、几个实用场景

```bash
# 每天 3 点备份数据库，保留 7 天
0 3 * * * mysqldump -u root 库 > /backup/db-$(date +\%F).sql && find /backup -name "db-*.sql" -mtime +7 -delete

# 每小时清理 /tmp 里超过 1 天的文件
0 * * * * find /tmp -mtime +1 -delete

# 每 5 分钟检查服务，挂了就重启
*/5 * * * * systemctl is-active nginx || systemctl restart nginx

# 每天 8 点发提醒
0 8 * * * echo "记得打卡" | mail -s "提醒" me@example.com
```

## 九、调试方法

```bash
# 先手动跑一遍脚本
/home/cs549/backup.sh

# 看 cron 日志
grep CRON /var/log/syslog
journalctl -u cron

# 临时加一条每分钟任务测试
* * * * * echo "test $(date)" >> /tmp/cron-test.log
```

**先用"每分钟"测通，再改成正式时间。**

## 十、安全

::: danger 定时任务也是攻击目标
恶意软件常把自己写进 crontab 实现持久化。

**定期检查：**
```bash
crontab -l
ls /etc/cron.*
```
:::

## 延伸阅读

- Windows 的 bat 版本：[bat 实战案例](10c-bat-practice.html)
- 备份策略：[备份与恢复演练](149-backup.html)

## 下一步

服务怎么盯着：[服务监控与告警](150-monitor.html)。

