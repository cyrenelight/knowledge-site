# 第 6 课：进程与服务

> 软件装了，**但它有没有在跑？怎么让它开机自动跑？**

## 这一课在整条路的哪里

```
第4课 权限与用户
第5课 装软件
第6课 进程与服务 ← 你在这里
第7课 网络与远程
```

## 一、进程是什么

**一个正在运行的程序 = 一个进程。**

```bash
ps aux
```

输出每行一个进程：

```
USER    PID  %CPU %MEM  COMMAND
root      1   0.0  0.1  /sbin/init
cs549  1234   0.5  2.0  node index.js
```

| 列 | 意思 |
|---|---|
| `USER` | 谁在跑 |
| **`PID`** | 进程编号（管理它要用） |
| `%CPU` / `%MEM` | 占用 |
| `COMMAND` | 命令 |

## 二、找进程

```bash
ps aux | grep node        # 找 node 进程
pgrep -a node             # 同上，更简洁
```

**`grep` 会把 `grep` 自己也列出来**（因为命令里含 node），可以忽略。

## 三、实时看：top / htop

```bash
top         # 自带
htop        # 更好看（sudo apt install htop）
```

| 按键（top 里） | 作用 |
|---|---|
| `P` | 按 CPU 排序 |
| `M` | 按内存排序 |
| `q` | 退出 |

**htop 直接支持鼠标点、F 键操作。**

## 四、结束进程

```bash
kill 1234          # 礼貌地请求结束（SIGTERM）
kill -9 1234       # 强制杀（SIGKILL）
pkill node         # 按名字杀
killall node       # 全部同名
```

::: warn 先礼后兵
`kill` 会先让程序自己收尾（保存、关连接）。

`kill -9` 直接拔电源，**可能丢数据**。

**先 `kill`，不行再 `-9`。**
:::

## 五、前台与后台

```bash
命令 &              # 后台运行
jobs                # 看当前 shell 的后台任务
fg                  # 调回前台
Ctrl + Z            # 暂停（挂起）
bg                  # 让暂停的继续在后台跑
```

**但关掉终端，后台任务就没了**——需要下面两招。

## 六、关掉终端也不停：nohup 与 tmux

```bash
nohup node index.js > app.log 2>&1 &
```

**含义**：忽略挂断信号，输出存日志，后台跑。

**更好的是 tmux**（第 3 课提过）：

```bash
tmux            # 进入
node index.js   # 在里面跑
Ctrl+b 然后 d   # 断开，任务继续
tmux attach     # 回来
```

::: tip 生产环境用 systemd
`nohup` 适合临时跑。

**长期服务用 systemd（下一节），它能开机自启、崩溃重启。**
:::

## 七、systemd：管理服务

**systemd 是 Linux 的"服务管家"。**

```bash
systemctl status nginx      # 状态
systemctl start nginx       # 启动
systemctl stop nginx        # 停止
systemctl restart nginx     # 重启
systemctl reload nginx      # 重载配置（不断连接）
systemctl enable nginx      # 开机自启
systemctl disable nginx     # 取消自启
```

::: warn start 和 enable 是两件事
- `start`：现在启动
- `enable`：开机自动启动

**新装的服务通常两个都要做**：`systemctl enable --now nginx`。
:::

## 八、看日志：journalctl

```bash
journalctl -u nginx           # 某服务的日志
journalctl -u nginx -f        # 实时跟踪
journalctl --since "10 min ago"
journalctl -p err             # 只看错误
```

**出问题第一件事：看它的日志。**

## 九、自己写一个服务

**场景**：你写了个 Node 程序，希望开机自动跑、挂了自动重启。

`/etc/systemd/system/myapp.service`：

```ini
[Unit]
Description=My Node App
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/app
ExecStart=/usr/bin/node index.js
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload      # 改了配置要重载
sudo systemctl enable --now myapp
systemctl status myapp
```

::: tip 四个关键行
`ExecStart` 写**绝对路径**
`User` 用**非 root**
`Restart=always` 崩了自动起
`WantedBy=multi-user.target` 开机自启
:::

## 十、进程树与父子

```bash
pstree          # 树状看
ps -ef --forest # 也行
```

**杀掉父进程，子进程可能变孤儿**（被 init 接管）。

## 十一、常见错误

| 现象 | 原因 |
|---|---|
| `Unit not found` | 服务名写错 / 没装 |
| 服务启动失败 | 看 `journalctl -u 名称` |
| 重启后服务没了 | 没 `enable` |
| `Permission denied` | `ExecStart` 的路径没执行权限 |
| 端口被占用 | 另一个进程在跑（`ss -lntp`） |
| Node 程序启动即退出 | 工作目录不对（用 `WorkingDirectory`） |

## 十二、课后练习

1. `ps aux | grep bash` 找到自己的 shell
2. 用 `htop` 按 CPU 排序，找出最占资源的进程
3. 起一个 `sleep 1000 &`，然后 `kill` 掉它
4. 写一个自己的 service，让它开机自启
5. `journalctl -u 你的服务 -f` 看实时日志

## 下一课

服务跑起来了，**怎么从别的电脑连过来？**

[第 7 课：网络与远程 →](linux07-network.html)

