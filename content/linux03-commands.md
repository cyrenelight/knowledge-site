# 第 3 课：常用命令

> 前两课会了十来个。**这一课补齐日常真的会用到的那一套。**

## 这一课在整条路的哪里

```
第2课 文件与目录
第3课 常用命令 ← 你在这里
第4课 权限与用户
```

## 一、`man`：忘了怎么用就查它

```bash
man ls          # 查看 ls 的说明书
man -k 关键字   # 搜索相关命令
命令 --help     # 大多数命令都支持
```

**按 `q` 退出。**

::: tip 别背参数
**Linux 命令 thousands 个参数，没人全记得住。**

会查 `man` 才是真会。
:::

## 二、查看与搜索（4 条）

```bash
ls -lah              # 详细列表，人性化大小
du -sh 目录          # 目录多大多（disk usage）
df -h                # 磁盘用了多少
tree                 # 树状显示（要装）
```

| 命令 | 看什么 |
|---|---|
| `du -sh *` | 当前目录下每个东西多大 |
| `df -h` | 各分区剩余空间 |
| `find . -name "*.log"` | 找文件 |
| `grep -rn "错误" .` | 在目录里搜内容（`-r` 递归，`-n` 行号） |

## 三、管道：把命令接起来

**这是 Linux 最精髓的东西。**

```bash
命令1 | 命令2
```

**意思是**：命令 1 的输出，变成命令 2 的输入。

### 常用组合

```bash
ls | wc -l                    # 这个目录有几个文件
ps aux | grep nginx           # 找 nginx 进程
cat 文件.txt | grep "错误"     # 在文件里找
history | grep git            # 找历史里的 git 命令
du -sh * | sort -h            # 按大小排序
```

::: tip 记住这个思维
**每个命令只干一件小事，用管道拼起来干大事。**

这是 Linux 设计哲学。
:::

## 四、重定向：把结果写到文件

```bash
echo "内容" > 文件.txt      # 覆盖写入
echo "更多" >> 文件.txt     # 追加
命令 > 输出.txt             # 把命令输出存文件
命令 2> 错误.txt            # 只存错误
命令 > out.txt 2>&1         # 输出和错误都存（最常用）
echo "x" > /dev/null       # 丢掉不要
```

| 写法 | 意思 |
|---|---|
| `>` | 覆盖到文件 |
| `>>` | 追加到文件 |
| `2>` | 错误流 |
| `&>` | 全部 |
| `/dev/null` | 黑洞 |

## 五、通配符：批量匹配

```bash
*.txt         所有 txt
test*         以 test 开头
?.log         单个字符
[abc]*        以 a/b/c 开头
```

```bash
rm *.tmp               # 删所有临时文件
cp *.jpg ~/图片/        # 复制所有图片
ls *.md | wc -l        # 有几篇 md
```

::: danger 通配符配合 rm
`rm *.txt` 会**立刻删掉所有 txt，没有任何确认**。

**先 `ls *.txt` 看一眼再删。**
:::

## 六、压缩与打包

```bash
tar -czf 备份.tar.gz 目录/       # 打包压缩（c=create z=gzip f=file）
tar -xzf 备份.tar.gz             # 解压
tar -tzf 备份.tar.gz             # 看里面有什么（不解压）
zip -r 包.zip 目录/              # zip
unzip 包.zip                     # 解 zip
```

**记不住就记 `-czf` 打包，`-xzf` 解压。**

## 七、进程相关

```bash
ps aux              # 所有进程
ps aux | grep node  # 找 node
top                 # 实时（q 退出）
htop                # 更好看（要装）
kill 1234           # 结束 PID 1234
kill -9 1234        # 强制结束
```

::: warn kill -9 是最后手段
它不给程序"保存退出"的机会，可能丢数据。

**先试 `kill`，不行再 `-9`。**
:::

## 八、网络

```bash
ping baidu.com           # 通不通（Ctrl+C 停）
ip addr                  # 看 IP
ss -lntp                 # 谁在监听端口
curl https://baidu.com   # 发请求
wget 文件地址            # 下载
```

## 九、系统信息

```bash
whoami          # 我是谁
hostname        # 主机名
uname -a        # 系统信息
uptime          # 开机多久、负载
free -h         # 内存
date            # 时间
```

## 十、软链接

```bash
ln -s /真实/路径 链接名
```

**类似 Windows 的快捷方式。**

```bash
ln -s /var/www/html ~/网站
cd ~/网站          # 实际进的是 /var/www/html
```

## 十一、20 条速查表

| 命令 | 作用 |
|---|---|
| `pwd` | 我在哪 |
| `ls -lah` | 看目录 |
| `cd 路径` | 切换目录 |
| `mkdir -p a/b` | 建多层目录 |
| `cp -r` | 复制 |
| `mv` | 移动/改名 |
| `rm -r` | 删除 |
| `cat` / `less` | 看文件 |
| `tail -f` | 实时跟日志 |
| `find` | 按名找 |
| `grep -rn` | 按内容找 |
| `du -sh` | 目录多大 |
| `df -h` | 磁盘剩余 |
| `tar -czf` | 打包 |
| `tar -xzf` | 解包 |
| `ps aux` | 进程 |
| `kill` | 结束进程 |
| `ss -lntp` | 端口 |
| `curl` | 请求 |
| `man` | 查手册 |

## 十二、常见错误

| 现象 | 原因 |
|---|---|
| `command not found` | 拼错 / 没装 |
| `No such file` | 路径错（注意大小写） |
| `Permission denied` | 没权限（下一课讲） |
| 管道后没输出 | 前一个命令报错了 |
| 通配符没匹配到 | 当前目录没有符合的 |

## 十三、课后练习

1. 统计你 `~/练习` 目录下有几个文件（`ls | wc -l`）
2. 把 `ls -lah` 的输出存到 `列表.txt`
3. 用 `du -sh *` 看哪个目录最占空间
4. 打包 `~/练习` 成 `练习.tar.gz`，再解开
5. 用 `ps aux | grep bash` 找自己的 shell 进程

## 下一课

现在你会操作了，**但经常遇到"Permission denied"。**

[第 4 课：权限与用户 →](linux04-permission.html)

