# Docker

> 一个让你「装软件不再污染系统」的工具。**现在业界几乎都在用。**

## 一句话

**容器 = 打包好的程序，连它需要的一切。**

跑起来像一个极小的独立系统，但比虚拟机轻得多——因为它**不模拟硬件，共用宿主的内核**。

## 和虚拟机的区别

| | 虚拟机 | 容器 |
|---|---|---|
| 模拟什么 | 整套虚拟硬件 | 不模拟，直接用宿主内核 |
| 里面装什么 | 完整操作系统 | 只要程序和依赖 |
| 大小 | 几 GB | 几 MB ~ 几百 MB |
| 启动 | 几十秒 | 毫秒级 |
| 隔离程度 | 强（硬件级） | 弱一些（进程级） |

::: tip 一个比方
虚拟机是「每户自带厨房水电表」；容器是「一栋公寓，共用大楼管道，各自独立门户」。
:::

## 镜像 vs 容器

| 概念 | 是什么 | 比方 |
|---|---|---|
| 镜像 image | 只读模板 | 食谱 |
| 容器 container | 按镜像跑起来的实例 | 做出来的菜 |

**一个镜像能跑出十个容器，互相独立。**

## 常用命令

```bash
docker ps                    # 正在运行的容器
docker ps -a                 # 所有容器（含已停）
docker images                # 本地镜像
docker run -d -p 8080:80 nginx   # 后台跑，映射端口
docker logs 容器名            # 看日志
docker exec -it 容器名 bash   # 进容器
docker stop 容器名            # 停
docker rm 容器名              # 删
```

::: warn 国内拉镜像会失败
报错长这样：

```
dial tcp ...:443: connect: connection refused
```

解决办法：配镜像加速器，写 `/etc/docker/daemon.json`：

```json
{
  "registry-mirrors": [
    "https://docker.m.daocloud.io",
    "https://docker.1panel.live"
  ]
}
```

然后 `sudo systemctl restart docker`。
:::

## 三个限制

1. **共用宿主内核** → 只能跑同内核的系统
2. **隔离比虚拟机弱** → 陌生镜像别乱跑
3. **不保存数据** → 容器删了，里面的东西就没了

## 下一步

容器里最常见的软件是什么？数据库。[MySQL](24-mysql.html)。

