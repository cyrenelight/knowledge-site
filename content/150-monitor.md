# 服务监控与告警

> 出事了你得**比别人先知道。**

::: tip 前置知识
先看 [系统监控](87-monitor.html)。
:::

## 一、监控什么

| 层次 | 指标 |
|---|---|
| **机器** | CPU、内存、磁盘、网络 |
| **服务** | 进程活着吗、端口通吗 |
| **接口** | 响应时间、错误率、QPS |
| **业务** | 订单数、注册数、支付成功率 |
| **依赖** | 数据库、Redis、第三方接口 |

## 二、四个黄金指标

```
延迟 Latency    请求多快
流量 Traffic    多少请求
错误 Errors     多少失败
饱和度 Saturation 资源用了多少
```

**任何系统都可以从这四个维度看。**

## 三、最简单的监控：脚本 + 定时

```bash
#!/bin/bash
# check.sh
if ! curl -sf http://localhost:3000/health > /dev/null; then
  echo "服务挂了" | mail -s "告警" you@example.com
  systemctl restart myapp
fi
```

```bash
*/5 * * * * /home/user/check.sh
```

**小项目这样够了。**

## 四、健康检查接口

```js
app.get('/health', async (req, res) => {
  try {
    await db.query('SELECT 1')
    res.json({ status: 'ok', time: Date.now() })
  } catch (e) {
    res.status(503).json({ status: 'db down' })
  }
})
```

**监控系统定时打这个接口。**

## 五、看什么指标（nginx / 应用）

```bash
# 磁盘
df -h

# 负载
uptime

# 端口
ss -lntp | grep 3000

# 进程
ps aux | grep node

# 内存
free -h
```

## 六、Prometheus + Grafana（标准方案）

```
应用暴露 /metrics
    ↓
Prometheus 定时抓取
    ↓
Grafana 画图 + 告警
```

| 组件 | 作用 |
|---|---|
| node_exporter | 机器指标 |
| mysqld_exporter | 数据库指标 |
| Prometheus | 存储与查询 |
| Grafana | 展示 |

**大一点的项目基本都用这套。**

## 七、告警怎么设计

| 原则 | 说明 |
|---|---|
| **少而准** | 告警太多会被忽略 |
| **分级** | 严重打电话，一般发消息 |
| **有处理指引** | 收到的人知道做什么 |
| **能自动恢复** | 重启/扩容优先自动化 |

::: warn 告警疲劳
一天 200 条告警，最后没人看。

**只对"影响用户"的事情告警。**
:::

## 八、告警规则示例

```yaml
# CPU 持续 5 分钟 > 90%
- alert: HighCPU
  expr: avg(rate(node_cpu_seconds_total{mode!="idle"}[5m])) > 0.9
  for: 5m
  labels:
    severity: warning

# 接口错误率 > 5%
- alert: HighErrorRate
  expr: rate(http_requests_total{status=~"5.."}[5m]) > 0.05
  for: 2m
  labels:
    severity: critical
```

## 九、日志与监控结合

```
指标告诉你"出问题了"
日志告诉你"为什么"
```

**两个都要有。**

## 十、一个最小可用方案

```
□ 健康检查接口
□ cron 每 5 分钟检查 + 自动重启
□ 邮件/微信通知（Server酱、钉钉机器人）
□ 磁盘使用率告警
□ 证书到期提醒
```

**这五项能覆盖小项目 90% 的事故。**

## 十一、证书到期提醒

```bash
# 检查证书剩余天数
echo | openssl s_client -connect example.com:443 2>/dev/null | \
  openssl x509 -noout -dates
```

**certbot 一般会自动续，但要确认它在跑。**

## 下一步

数据怎么讲清楚：[数据可视化](151-data-viz.html)。

