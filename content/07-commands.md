# 常用命令

> 二十条命令，够你用 90% 的场景。不用背，用几次就记住了。

## 看你在哪、有什么

```bash
pwd                显示当前所在目录
ls                列出当前目录的文件
ls -lh            带大小、带权限地列出
cd ~/lab          进入 lab 目录
cd ..             退回上一层
cd -              回到上一个待过的目录
```

## 看文件内容

```bash
cat 说明.md        一次性打印全部内容
less 大文件.log    翻页看，按 q 退出
head -5 文件       看前 5 行
tail -5 文件       看后 5 行
tail -f 日志       持续盯着日志（Ctrl+C 退出）
```

## 文件操作

```bash
cp 源 目标         复制
mv 源 目标         移动 / 改名
rm -i 文件         删除（会问一次，安全些）
mkdir 目录名       新建文件夹
touch 文件名       新建空文件
```

::: danger 删除须知
Linux 的 `rm` **不进回收站**，删了就没了。养成 `rm -i` 的习惯，它会问你一次。
:::

## 权限与系统

```bash
sudo 命令          以管理员身份执行
whoami             我是谁
id                 我的用户 ID 和组
df -h              磁盘还剩多少
free -h            内存还剩多少
```

## 进程与网络

```bash
ps aux                     看所有进程
ps aux | grep 关键词       找特定进程
kill 进程ID                结束进程
ss -lntp                   看哪些端口在监听
ping 目标IP                测连通
```

## 软件管理（Ubuntu）

```bash
sudo apt update            更新软件清单
sudo apt install 软件名     安装
sudo apt remove 软件名      卸载
sudo apt search 关键词      搜索
```

## 找东西

```bash
which python3              这个命令装在哪
find . -name "*.md"        当前目录下找所有 md 文件
grep "关键词" 文件名        在文件里搜内容
```

## 五个救命快捷键

| 按键 | 作用 |
|---|---|
| **Tab** | 自动补全（最重要！少打一半字） |
| ↑ / ↓ | 翻历史命令 |
| `Ctrl + R` | 搜索历史命令 |
| `Ctrl + C` | 中断当前程序 |
| `Ctrl + L` | 清屏 |

::: tip Tab 怎么用
敲 `cd ~/l` 然后按 Tab，会自动补成 `cd ~/lab/`。连按两下 Tab 列出所有候选。
:::

## 管道：把一个命令的输出交给下一个

```bash
ls | grep txt              只留下名字带 txt 的
ps aux | grep gimp         在进程列表里过滤
history | tail -20         看最近 20 条命令
```

`|` 就是管道，左边产出、右边加工。这是 Linux 最有意思的设计之一。

## 重定向：把输出存进文件

```bash
ls > 列表.txt              覆盖写入
ls >> 列表.txt             追加
命令 2>&1                  把错误也一起输出
命令 > /dev/null           把输出扔掉（不想看）
```

## 下一步

有些命令老是报「权限不够」——为什么？[权限与 root](08-permission.html)。

