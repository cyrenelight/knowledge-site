# 常见报错速查

> 红了先查这里。**按场景分。**

## 终端 / Linux

| 现象 | 原因 | 怎么办 |
|---|---|---|
| `command not found` | 没这个程序 | 拼错了，或没装 |
| `Permission denied` | 没权限 | 加 `sudo`，或 `chmod +x` |
| `No such file or directory` | 路径不对 | `ls` 看看在不在 |
| Ctrl+V 打出 `^V` | 终端里 Ctrl+V 不是粘贴 | 用 `Ctrl+Shift+V` |
| 命令执行完没输出 | 沉默即成功 | 正常，用 `echo $?` 确认 |

## 虚拟机 / 远程桌面

| 现象 | 原因 | 怎么办 |
|---|---|---|
| `无法连接到远程计算机` | WSL 睡了 / 服务没起 | 双击「打开小蓝桌面」唤醒 |
| `会话已结束` | 连接断了，服务还在 | 重连即可，会话会接回来 |
| `User does not exist, or could not be authenticated` | 用户名或密码错 | 检查大小写、确认是哪台的密码 |
| `Cannot lock the hard disk` | 有残留锁文件 | 删 `*.lck` |
| 界面是英文 | 语言没生效 | 改 `/etc/default/locale` 后重登 |
| 黑屏只有鼠标 | 桌面环境没画出来 | 强制 X11（本项目已修好） |

## Docker

| 现象 | 原因 | 怎么办 |
|---|---|---|
| 提到 `registry-1.docker.io` 且 refused | Docker Hub 连不上 | 配镜像加速器 |
| `port is already allocated` | 端口被占 | 换个主机端口 |
| `permission denied` 连 socket | 不在 docker 组 | 重新登录，或加 `sudo` |
| 容器起来又立刻退出 | 命令跑完就退 / 配置错 | `docker logs 容器名` 看日志 |

## Vue / 前端

| 现象 | 原因 | 怎么办 |
|---|---|---|
| `npm run dev` 报错 | 没装依赖 | 先 `npm install` |
| 页面空白 | 组件没引入 / 挂载点不对 | 看控制台 F12 的报错 |
| 改了数据界面不变 | 没用 `ref` / 直接改 props | 用 `ref`，并且 `.value` |
| `v-for` 报 key 警告 | 没写 `:key` | 加上唯一 id |

## 网络 / Packet Tracer

| 现象 | 原因 | 怎么办 |
|---|---|---|
| ping 不通 | 接口没开 | `no shutdown` |
| ping 不通 | IP 不在同一网段 | 检查掩码 |
| VLAN 间不通 | 没配路由 | 单臂路由或三层交换 |
| Trunk 不通 | 两端模式不一致 | 两边都 `switchport mode trunk` |
| ACL 生效后全不通 | 末尾隐式 deny any | 补一条放行规则 |

## 万能排错顺序

```
1. 现象是什么（完整截图/原文）
2. 我试了什么
3. 我猜是什么原因
4. 怎么验证这个猜测
```

::: tip 带这三样问人
「我试了什么、报错原文、我猜的原因」——带这三样问，你能接住答案。

直接问「这怎么回事」，等于把思考外包出去了。
:::

