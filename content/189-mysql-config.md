# MySQL 配置与调优

> 装完就用？**默认配置可能只有 10% 的性能。**

::: tip 前置知识
先看 [MySQL](24-mysql.html)、[索引原理](144-index.html)。
:::

## 一、最重要的几个参数

```ini
[mysqld]
# 缓冲池：最重要的参数，一般设为物理内存的 50~70%
innodb_buffer_pool_size = 4G

# 连接数
max_connections = 500

# 字符集
character-set-server = utf8mb4
collation-server = utf8mb4_unicode_ci

# 日志
slow_query_log = 1
slow_query_log_file = /var/log/mysql/slow.log
long_query_time = 1
```

::: tip utf8mb4
MySQL 的 `utf8` 是"假的"（3 字节），存不了 emoji。

**一律用 `utf8mb4`。**
:::

## 二、慢查询

```sql
-- 开启
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 1;

-- 查看
SHOW VARIABLES LIKE 'slow_query%';
```

**分析**：`mysqldumpslow` 或 `pt-query-digest`。

## 三、看当前状态

```sql
SHOW STATUS LIKE 'Threads_connected';
SHOW PROCESSLIST;               -- 正在执行的查询
SHOW ENGINE INNODB STATUS;      -- 锁、事务
```

::: warn 大量 Sleep 连接
可能是程序没关连接 / 连接池配置不对。

**不是数据库的问题。**
:::

## 四、常用调优项

| 参数 | 作用 |
|---|---|
| `innodb_buffer_pool_size` | 缓存数据和索引 |
| `innodb_log_file_size` | 重做日志大小 |
| `max_connections` | 最大连接 |
| `query_cache_size` | 查询缓存（8.0 已移除） |
| `tmp_table_size` | 临时表大小 |

## 五、备份

```bash
# 逻辑备份
mysqldump -u root -p --single-transaction 库名 > backup.sql

# 物理备份（大库）
xtrabackup --backup --target-dir=/backup
```

**`--single-transaction` 保证一致性且不锁表。**

## 六、主从复制（了解）

```
主库 → binlog → 从库重放
```

用途：

- 读写分离
- 备份
- 高可用

## 七、常见故障

| 现象 | 原因 |
|---|---|
| 连接数满 | 连接池 / 慢查询 |
| 磁盘满 | binlog 没清理 |
| CPU 高 | 慢查询 / 全表扫描 |
| 主从延迟 | 大事务 / 从库压力 |
| 表锁死 | 长事务没提交 |

## 八、安全

```sql
-- 不要用 root 连接应用
CREATE USER 'app'@'localhost' IDENTIFIED BY '强密码';
GRANT SELECT, INSERT, UPDATE, DELETE ON db.* TO 'app'@'localhost';

-- 只允许本机
bind-address = 127.0.0.1
```

::: danger 3306 别暴露公网
**几小时内就会被暴力破解。**

云服务器安全组只放行内网。
:::

## 九、一份检查清单

```
□ utf8mb4
□ buffer pool 调到内存的 50~70%
□ 开慢查询日志
□ 定期备份并演练恢复
□ 应用用独立账号
□ 只监听内网
□ 定期更新版本
```

## 下一步

Shell 脚本：[Shell 脚本入门](190-services.html)。

