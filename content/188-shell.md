# Shell 脚本入门

> Linux 上的"bat"，**但比 bat 强得多。**

## 一、脚本到底解决什么

```bash
每天要做：
  cd /var/www/app
  git pull
  npm install
  npm run build
  systemctl restart myapp
```

**五条命令，每天敲一遍。**

写成脚本：`./deploy.sh` —— 一条命令。

## 二、第一个脚本

```bash
#!/bin/bash
echo "开始部署"
cd /var/www/app
git pull
npm install && npm run build
systemctl restart myapp
echo "完成"
```

```bash
chmod +x deploy.sh
./deploy.sh
```

::: warn 第一行和权限都不能少
`#!/bin/bash` 告诉系统用哪个解释器。

`chmod +x` 给执行权限——**没有它，只能 `bash deploy.sh`。**
:::

## 三、变量与引号

```bash
NAME="张三"
echo "你好，$NAME"
echo "你好，${NAME}"        # 推荐加花括号

NOW=$(date +%F)             # 命令结果赋值
```

::: danger 变量一定要加双引号
```bash
rm $FILE          # 文件名有空格时，会删错东西
rm "$FILE"        # ✅
```

**加引号，永远不亏。**
:::

## 四、判断

```bash
if [ -f "config.yml" ]; then
    echo "有配置"
elif [ -d "src" ]; then
    echo "有目录"
else
    echo "都没有"
fi
```

| 判断 | 意思 |
|---|---|
| `-f 文件` | 是文件 |
| `-d 目录` | 是目录 |
| `-e 路径` | 存在 |
| `-z "$x"` | 字符串为空 |
| `"$a" = "$b"` | 字符串相等 |
| `$a -eq $b` | 数字相等 |

::: warn 中括号两边要有空格
```bash
if [$a -eq 1]      # ❌ 报错
if [ $a -eq 1 ]    # ✅
```
:::

## 五、循环

```bash
for f in *.log; do
    echo "处理 $f"
done

for i in {1..5}; do
    echo $i
done

while read line; do
    echo "$line"
done < list.txt
```

## 六、错误处理：`set -e`

```bash
#!/bin/bash
set -euo pipefail
```

| 选项 | 作用 |
|---|---|
| `-e` | 任何命令失败就退出 |
| `-u` | 用未定义变量就报错 |
| `-o pipefail` | 管道里任一失败就算失败 |

**生产脚本开头都加这三个。**

## 七、一个真实可用的部署脚本

```bash
#!/bin/bash
set -euo pipefail

APP=/var/www/app
LOG=/var/log/deploy.log

log() { echo "[$(date '+%F %T')] $*" | tee -a "$LOG"; }

log "开始部署"
cd "$APP"

log "拉取代码"
git pull --ff-only

log "安装依赖"
npm ci

log "构建"
npm run build

log "重启服务"
systemctl restart myapp

log "部署完成"
```

**有日志、有失败退出、每步有提示——这才是能上生产的样子。**

## 八、函数

```bash
backup() {
    local src=$1
    local dst=$2
    mkdir -p "$dst"
    rsync -a "$src/" "$dst/"
    echo "备份完成：$dst"
}

backup /var/www /backup/www
```

**`local` 让变量只在函数内有效。**

## 九、参数

```bash
echo "脚本名：$0"
echo "第一个参数：$1"
echo "参数个数：$#"
echo "所有参数：$@"
```

```bash
./deploy.sh production    # $1 = production
```

**参数校验**：

```bash
if [ $# -lt 1 ]; then
    echo "用法：$0 <环境>"
    exit 1
fi
```

## 十、调试

```bash
bash -x script.sh        # 打印每条执行的命令
```

**或脚本里临时加 `set -x`。**

## 十一、常见坑

| 坑 | 说明 |
|---|---|
| 变量不加引号 | 空格裂开 |
| 用 `==` | POSIX 里用 `=` |
| 忘了 `set -e` | 出错了还往下跑 |
| 相对路径 | 用绝对路径 |
| CRLF 换行 | Windows 编辑过的脚本会报 `\r` 错 |

::: tip CRLF 怎么修
```bash
sed -i 's/\r$//' script.sh
```
:::

## 相关

- [常用命令](07-commands.html)
- [定时任务](88-cron.html)
- [Linux 第 3 课：常用命令](linux03-commands.html)

