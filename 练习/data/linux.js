window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['linux'] = {
 "title": "Linux 与终端",
 "sub": "20 题 · 命令填空 + 选择题",
 "items": [
  {
   "id": "lx-01",
   "lv": 1,
   "type": "fill",
   "title": "看看当前目录有什么",
   "task": "在终端里，列出当前目录下所有文件和文件夹（含隐藏文件）的命令是什么？",
   "answer": [
    "ls -a",
    "ls -la",
    "ls -al",
    "ls -lha",
    "ls -lah"
   ],
   "explain": "ls 是「列出」，-a 表示显示隐藏文件（以点开头的也算）。",
   "hintTip": "答案是 `ls -a` 或 `ls -la`——加 l 会显示详细信息。",
   "hints": [
    {
     "t": "第 1 层 · 基本命令",
     "where": "敲一个词：ls",
     "why": "ls 来自 list，列出目录内容。"
    },
    {
     "t": "第 2 层 · 隐藏文件",
     "where": "加参数 -a",
     "why": "Linux 里以 . 开头的文件是隐藏文件，-a = all。"
    },
    {
     "t": "第 3 层 · 常用组合",
     "where": "ls -la",
     "why": "l 显示详情（权限、大小、时间），a 显示隐藏。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "对比加不加 -a 的输出",
     "why": "不加 -a 时看不到 .bashrc 这类点文件；加了才出现。能看出差异才算真懂参数。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "参数别挤成一个词",
     "why": "ls-la 会被当成文件名的第一部分；参数要用空格分开或合并成 -la。"
    }
   ],
   "terms": [
    {
     "cn": "列出目录",
     "en": "ls",
     "what": "列出当前目录的文件。",
     "use": "看有什么"
    },
    {
     "cn": "显示隐藏",
     "en": "-a",
     "what": "包括以点开头的文件。",
     "use": "看全部"
    },
    {
     "cn": "长格式",
     "en": "-l",
     "what": "显示权限、大小、时间。",
     "use": "看详情"
    }
   ],
   "topic": "文件与目录",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "lx-02",
   "lv": 1,
   "type": "fill",
   "title": "进入文件夹",
   "task": "进入名为 projects 的目录，命令是什么？",
   "answer": [
    "cd projects"
   ],
   "explain": "cd 是 change directory，后面跟目标目录名。",
   "hintTip": "答案是 `cd projects`。",
   "hints": [
    {
     "t": "第 1 层 · 切换目录用 cd",
     "where": "cd 目录名",
     "why": "cd = change directory。"
    },
    {
     "t": "第 2 层 · 常用变体",
     "where": "cd .. 回上级，cd ~ 回家目录",
     "why": ".. 表示上一级，~ 表示你的家目录。"
    },
    {
     "t": "第 3 层 · 路径别写错",
     "where": "cd projects（当前目录下的）",
     "why": "如果要跳别处，写完整路径 /home/kali/projects。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "用 pwd 确认位置",
     "why": "cd 完马上 pwd，看路径末尾是不是 projects——这是验证是否进去的最快方法。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "目录名大小写",
     "why": "Linux 区分大小写，Projects 和 projects 是两个目录，写错会报 No such file or directory。"
    }
   ],
   "terms": [
    {
     "cn": "切换目录",
     "en": "cd",
     "what": "change directory。",
     "use": "进入文件夹"
    },
    {
     "cn": "上级目录",
     "en": "..",
     "what": "表示上一级。",
     "use": "cd .. 返回"
    },
    {
     "cn": "家目录",
     "en": "~",
     "what": "当前用户的家目录。",
     "use": "cd ~"
    }
   ],
   "topic": "文件与目录",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "lx-03",
   "lv": 1,
   "type": "fill",
   "title": "我在哪",
   "task": "显示当前所在目录的完整路径，用什么命令？",
   "answer": [
    "pwd"
   ],
   "explain": "pwd = print working directory，打印当前工作目录。",
   "hintTip": "答案是 `pwd`。",
   "hints": [
    {
     "t": "第 1 层 · 三个字母",
     "where": "pwd",
     "why": "print working directory 的缩写。"
    },
    {
     "t": "第 2 层 · 为什么需要它",
     "where": "提示符里有时只显示 ~ 或目录名",
     "why": "pwd 给你绝对路径，脚本里也常用。"
    },
    {
     "t": "第 3 层 · 对比",
     "where": "和 ls 区别",
     "why": "ls 列内容，pwd 告诉你「你在哪」。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "和提示符对照",
     "why": "pwd 输出的绝对路径，末尾应该就是你当前所在目录；和提示符里的短名字能对上。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别和 ls 混",
     "why": "pwd 是「我在哪」，ls 是「这里有什么」——回答的是两个不同问题。"
    }
   ],
   "terms": [
    {
     "cn": "当前目录",
     "en": "pwd",
     "what": "打印当前工作目录的绝对路径。",
     "use": "确认位置"
    },
    {
     "cn": "绝对路径",
     "en": "/home/kali",
     "what": "从根目录写起的完整路径。",
     "use": "不会搞错位置"
    },
    {
     "cn": "工作目录",
     "en": "working directory",
     "what": "你当前所在的目录，相对路径以它为基准。",
     "use": "pwd 打印的就是它"
    }
   ],
   "topic": "文件与目录",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "lx-04",
   "lv": 2,
   "type": "fill",
   "title": "看文件内容",
   "task": "查看文件 notes.txt 的全部内容，用什么命令？（不要用编辑器）",
   "answer": [
    "cat notes.txt",
    "less notes.txt",
    "more notes.txt"
   ],
   "explain": "cat 直接把内容打到屏幕上；文件长时用 less 分页看。",
   "hintTip": "答案可以是 `cat notes.txt` 或 `less notes.txt`。",
   "hints": [
    {
     "t": "第 1 层 · 最直接",
     "where": "cat 文件名",
     "why": "cat 会把整个文件内容输出到终端。"
    },
    {
     "t": "第 2 层 · 文件太长怎么办",
     "where": "less 文件名",
     "why": "less 可以上下翻页，按 q 退出。"
    },
    {
     "t": "第 3 层 · 只看开头结尾",
     "where": "head / tail",
     "why": "大日志文件用 head -n 20 看前 20 行。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看是否一口气刷完",
     "why": "cat 会把全文直接倒出来；如果内容很长占满屏幕，说明该用 less。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "cat 不是「打开」",
     "why": "cat 只读不改；想编辑要用 nano/vim，别在 cat 里找保存键。"
    }
   ],
   "terms": [
    {
     "cn": "查看内容",
     "en": "cat",
     "what": "把文件内容打印出来。",
     "use": "看小文件"
    },
    {
     "cn": "分页查看",
     "en": "less",
     "what": "可上下滚动，q 退出。",
     "use": "看长文件"
    },
    {
     "cn": "前几行",
     "en": "head",
     "what": "显示开头若干行。",
     "use": "看日志开头"
    }
   ],
   "topic": "文件与目录",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "lx-05",
   "lv": 2,
   "type": "choice",
   "title": "权限里的 rwx 是什么意思",
   "task": "文件权限 -rwxr-xr-- 里，rwx 分别代表什么？",
   "options": [
    "读、写、执行",
    "读、删除、运行",
    "改名、写、执行",
    "读、写、重命名"
   ],
   "correct": 0,
   "explain": "r=read 读，w=write 写，x=execute 执行。三组分别对应属主、属组、其他人。",
   "hints": [
    {
     "t": "第 1 层 · 三个字母",
     "where": "r w x",
     "why": "read / write / execute 的首字母。"
    },
    {
     "t": "第 2 层 · 三组权限",
     "where": "-rwx r-x r--",
     "why": "依次是「属主 / 属组 / 其他人」的权限。"
    },
    {
     "t": "第 3 层 · 数字写法",
     "where": "rwx = 7，r-x = 5，r-- = 4",
     "why": "所以 755 就是 rwxr-xr-x。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "把 -rwxr-xr-- 念一遍",
     "why": "属主 rwx（读写执行）、属组 r-x（读执行）、其他人 r--（只读）——念得出来就记住了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别把 rwx 当固定顺序",
     "why": "顺序固定是 r→w→x，没有的位用 - 占位；看到 r-x 说明没有写权限。"
    }
   ],
   "terms": [
    {
     "cn": "读",
     "en": "r",
     "what": "能查看内容。",
     "use": "权限位"
    },
    {
     "cn": "写",
     "en": "w",
     "what": "能修改内容。",
     "use": "权限位"
    },
    {
     "cn": "执行",
     "en": "x",
     "what": "能当程序运行。",
     "use": "脚本/命令"
    },
    {
     "cn": "数字权限",
     "en": "755",
     "what": "rwxr-xr-x 的八进制写法。",
     "use": "chmod 755"
    }
   ],
   "topic": "权限",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "lx-06",
   "lv": 2,
   "type": "fill",
   "title": "给脚本加执行权限",
   "task": "让脚本 run.sh 拥有执行权限，命令怎么写？",
   "answer": [
    "chmod +x run.sh",
    "chmod u+x run.sh",
    "chmod 755 run.sh"
   ],
   "explain": "chmod +x 给所有人加执行权限；u+x 只给属主加。",
   "hintTip": "答案可以是 `chmod +x run.sh`。",
   "hints": [
    {
     "t": "第 1 层 · chmod 是什么",
     "where": "chmod 权限 文件",
     "why": "change mode，修改文件权限。"
    },
    {
     "t": "第 2 层 · +x",
     "where": "+x 表示增加执行权限",
     "why": "x 是 execute，脚本必须能执行才能 ./run.sh。"
    },
    {
     "t": "第 3 层 · 更精确",
     "where": "chmod 755 或 u+x",
     "why": "755 = 属主可读写执行、其他人可读可执行。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "用 ls -l 看权限位",
     "why": "执行后 run.sh 那行应出现 x（如 -rwxr-xr-x）；没有 x 说明命令没生效。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "chmod 只管权限不管内容",
     "why": "脚本第一行没写 #!/bin/bash 时，即使可执行也可能跑不起来。"
    }
   ],
   "terms": [
    {
     "cn": "改权限",
     "en": "chmod",
     "what": "修改文件权限。",
     "use": "加执行权限"
    },
    {
     "cn": "加执行",
     "en": "+x",
     "what": "增加执行位。",
     "use": "脚本能跑"
    },
    {
     "cn": "八进制",
     "en": "755",
     "what": "权限的数字写法。",
     "use": "常用组合"
    }
   ],
   "topic": "权限",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "lx-07",
   "lv": 2,
   "type": "fill",
   "title": "看进程",
   "task": "显示当前系统所有正在运行的进程（含完整命令行），用什么命令？",
   "answer": [
    "ps aux",
    "ps -ef",
    "ps -aux"
   ],
   "explain": "ps aux 是最常用的写法，能看 PID、CPU、内存和完整命令。",
   "hintTip": "答案是 `ps aux` 或 `ps -ef`。",
   "hints": [
    {
     "t": "第 1 层 · ps",
     "where": "ps 显示进程",
     "why": "process status 的缩写。"
    },
    {
     "t": "第 2 层 · 两个常用组合",
     "where": "ps aux 或 ps -ef",
     "why": "a 所有用户、u 用户友好、x 含无终端的进程。"
    },
    {
     "t": "第 3 层 · 找特定进程",
     "where": "配合 grep：ps aux | grep python",
     "why": "管道把输出交给 grep 过滤。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "配合 grep 精确找",
     "why": "ps aux | grep python 能立刻看到 python 进程；这比翻长列表快得多。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "grep 会匹配到自己",
     "why": "grep python 那行本身也含 python；用 grep -v grep 把它排掉。"
    }
   ],
   "terms": [
    {
     "cn": "进程列表",
     "en": "ps",
     "what": "列出运行中的进程。",
     "use": "看谁在跑"
    },
    {
     "cn": "管道",
     "en": "|",
     "what": "把前一个命令的输出交给后一个。",
     "use": "配合 grep 过滤"
    },
    {
     "cn": "进程号",
     "en": "PID",
     "what": "每个进程的唯一编号。",
     "use": "杀进程时用"
    }
   ],
   "topic": "进程",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "lx-08",
   "lv": 3,
   "type": "fill",
   "title": "结束一个进程",
   "task": "PID 为 1234 的进程卡住了，强制结束它的命令是什么？",
   "answer": [
    "kill -9 1234",
    "kill -KILL 1234"
   ],
   "explain": "kill -9 是强制终止（SIGKILL）；不加参数是礼貌地请求退出（SIGTERM）。",
   "hintTip": "答案是 `kill -9 1234`。",
   "hints": [
    {
     "t": "第 1 层 · kill 语法",
     "where": "kill 进程号",
     "why": "默认发送 TERM 信号，请进程自己退出。"
    },
    {
     "t": "第 2 层 · 强杀",
     "where": "kill -9 进程号",
     "why": "-9 = SIGKILL，进程无法拒绝，但可能丢数据。"
    },
    {
     "t": "第 3 层 · 顺序",
     "where": "先 kill，不行再 kill -9",
     "why": "给程序机会清理临时文件。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "杀完再 ps 看一眼",
     "why": "进程应该从列表消失；如果还在，可能 PID 写错或权限不够。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "先礼后兵",
     "why": "直接 -9 会让程序来不及保存；先 kill（默认 TERM），不行再 -9。"
    }
   ],
   "terms": [
    {
     "cn": "结束进程",
     "en": "kill",
     "what": "向进程发信号。",
     "use": "关掉卡住的程序"
    },
    {
     "cn": "信号 9",
     "en": "SIGKILL",
     "what": "强制终止。",
     "use": "最后手段"
    },
    {
     "cn": "信号 15",
     "en": "SIGTERM",
     "what": "请求退出，默认。",
     "use": "优先用"
    }
   ],
   "topic": "进程",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "lx-09",
   "lv": 3,
   "type": "fill",
   "title": "在文件里搜关键词",
   "task": "在 notes.txt 里搜索包含 error 的行，命令是什么？",
   "answer": [
    "grep error notes.txt",
    "grep \"error\" notes.txt",
    "grep 'error' notes.txt"
   ],
   "explain": "grep 在文件里按行匹配，默认区分大小写，-i 忽略大小写。",
   "hintTip": "答案是 `grep error notes.txt`。",
   "hints": [
    {
     "t": "第 1 层 · 语法",
     "where": "grep 关键词 文件",
     "why": "grep 逐行扫描，命中就打印整行。"
    },
    {
     "t": "第 2 层 · 忽略大小写",
     "where": "grep -i error notes.txt",
     "why": "-i 让 Error / ERROR 也能匹配。"
    },
    {
     "t": "第 3 层 · 递归搜目录",
     "where": "grep -r error ./src",
     "why": "-r 会进子目录，找代码常用。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看输出行里有几条 error",
     "why": "命中的整行都会打印；如果没输出，可能文件里真没有，或大小写不同（试试 -i）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "关键词带空格要加引号",
     "why": "grep connection refused file 会被当成三个文件；写成 grep \"connection refused\" file。"
    }
   ],
   "terms": [
    {
     "cn": "搜索",
     "en": "grep",
     "what": "按行匹配关键词。",
     "use": "找日志里的 error"
    },
    {
     "cn": "忽略大小写",
     "en": "-i",
     "what": "不区分大小写。",
     "use": "更宽松的匹配"
    },
    {
     "cn": "递归",
     "en": "-r",
     "what": "连子目录一起搜。",
     "use": "搜整个项目"
    }
   ],
   "topic": "文本处理",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "lx-10",
   "lv": 2,
   "type": "fill",
   "title": "复制和移动",
   "task": "把 a.txt 复制成 b.txt，命令是什么？",
   "answer": [
    "cp a.txt b.txt"
   ],
   "explain": "cp 是复制，mv 是移动（也用于改名）。",
   "hintTip": "答案是 `cp a.txt b.txt`。",
   "hints": [
    {
     "t": "第 1 层 · cp",
     "where": "cp 源 目标",
     "why": "copy 复制，原文件保留。"
    },
    {
     "t": "第 2 层 · 改名=移动",
     "where": "mv a.txt b.txt",
     "why": "同一目录下移动就是改名。"
    },
    {
     "t": "第 3 层 · 复制目录",
     "where": "cp -r 目录 目标",
     "why": "-r 递归，复制目录必须加。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "用 ls 看两个文件都在",
     "why": "cp 之后 a.txt 和 b.txt 应同时存在；如果只剩一个，说明你用的是 mv。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "复制目录要 -r",
     "why": "cp 目录 目标 会报 omitting directory；必须 cp -r。"
    }
   ],
   "terms": [
    {
     "cn": "复制",
     "en": "cp",
     "what": "复制文件或目录。",
     "use": "做备份"
    },
    {
     "cn": "移动",
     "en": "mv",
     "what": "移动或改名。",
     "use": "整理文件"
    },
    {
     "cn": "递归",
     "en": "-r",
     "what": "处理目录及其内容。",
     "use": "cp -r"
    }
   ],
   "topic": "文件与目录",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "lx-11",
   "lv": 3,
   "type": "choice",
   "title": "软链接和硬链接",
   "task": "关于 ln -s（软链接）和 ln（硬链接），说法正确的是？",
   "options": [
    "软链接像快捷方式，原文件删了就失效；硬链接指向同一份数据",
    "两者完全一样",
    "硬链接能跨文件系统",
    "软链接会复制一份文件内容"
   ],
   "correct": 0,
   "explain": "软链接保存的是路径，原文件没了就断；硬链接是同一个 inode 的另一个名字，不能跨分区。",
   "hints": [
    {
     "t": "第 1 层 · 想想快捷方式",
     "where": "软链接 = 存路径",
     "why": "所以原文件被删，链接就指向空气。"
    },
    {
     "t": "第 2 层 · 硬链接是什么",
     "where": "同一个数据块的另一个名字",
     "why": "删掉其中一个名字，数据还在（引用计数减一）。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "记住：软链接怕原文件消失，硬链接不怕。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "ls -l 看箭头",
     "why": "软链接显示成 link -> 目标；硬链接看不出区别，但两个名字的 inode 号相同（ls -i）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "硬链接不能跨分区",
     "why": "跨文件系统做硬链接会报 Invalid cross-device link；软链接没这个限制。"
    }
   ],
   "terms": [
    {
     "cn": "软链接",
     "en": "ln -s",
     "what": "类似快捷方式，存路径。",
     "use": "跨目录引用"
    },
    {
     "cn": "硬链接",
     "en": "ln",
     "what": "同一 inode 的另一名字。",
     "use": "省空间备份"
    },
    {
     "cn": "inode",
     "en": "索引节点",
     "what": "文件数据在磁盘上的记录。",
     "use": "理解硬链接"
    }
   ],
   "topic": "链接与查找",
   "topicKey": "t-6",
   "group": "t-6"
  },
  {
   "id": "lx-12",
   "lv": 3,
   "type": "fill",
   "title": "看磁盘用了多少",
   "task": "查看各分区磁盘使用情况（人类可读的单位），命令是什么？",
   "answer": [
    "df -h"
   ],
   "explain": "df 看分区总览，du 看某个目录占了多少。",
   "hintTip": "答案是 `df -h`。",
   "hints": [
    {
     "t": "第 1 层 · df",
     "where": "df 看文件系统",
     "why": "disk free，显示各分区容量和剩余。"
    },
    {
     "t": "第 2 层 · -h",
     "where": "-h 人类可读（GB/MB）",
     "why": "不加 -h 看到的是字节数，很难读。"
    },
    {
     "t": "第 3 层 · 对比 du",
     "where": "du -sh 目录",
     "why": "想知道某个文件夹多大用 du。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看 Use% 那一列",
     "why": "接近 100% 的分区就是快满了；注意 / 满了会导致系统异常。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "df 看分区，du 看目录",
     "why": "想知道「谁占的空间」要用 du -sh 目录；用 df 是看不到具体目录的。"
    }
   ],
   "terms": [
    {
     "cn": "磁盘用量",
     "en": "df -h",
     "what": "各分区已用/剩余。",
     "use": "看空间够不够"
    },
    {
     "cn": "目录大小",
     "en": "du -sh",
     "what": "某个目录占多少。",
     "use": "找出大文件夹"
    },
    {
     "cn": "人类可读",
     "en": "-h",
     "what": "用 GB/MB 显示。",
     "use": "更好读"
    }
   ],
   "topic": "磁盘与打包",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "lx-13",
   "lv": 3,
   "type": "fill",
   "title": "查自己的 IP",
   "task": "在 Linux 里看本机所有网卡的 IP 地址，命令是什么？",
   "answer": [
    "ip a",
    "ip addr",
    "ip address",
    "ifconfig"
   ],
   "explain": "新版系统推荐 ip a；ifconfig 属于老工具，可能没装。",
   "hintTip": "答案是 `ip a`。",
   "hints": [
    {
     "t": "第 1 层 · ip 命令",
     "where": "ip a",
     "why": "a 是 addr 的缩写，列出所有网卡和地址。"
    },
    {
     "t": "第 2 层 · 看哪一块",
     "where": "lo 是回环，eth0/wlan0 是真实网卡",
     "why": "inet 后面就是 IPv4 地址。"
    },
    {
     "t": "第 3 层 · 老命令",
     "where": "ifconfig",
     "why": "很多新系统默认没装，用 ip 更稳。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "找 inet 那一行",
     "why": "eth0 或 wlan0 后面的 inet 就是你的地址；只有 127.0.0.1 说明没连上网。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别把回环当本机 IP",
     "why": "127.0.0.1 永远指自己，别人连不上；要给别人地址得用网卡上的那个。"
    }
   ],
   "terms": [
    {
     "cn": "网卡信息",
     "en": "ip a",
     "what": "列出网卡和 IP。",
     "use": "查自己的地址"
    },
    {
     "cn": "回环",
     "en": "lo",
     "what": "127.0.0.1，只指自己。",
     "use": "测本机"
    },
    {
     "cn": "老命令",
     "en": "ifconfig",
     "what": "传统工具，可能未安装。",
     "use": "兼容旧教程"
    }
   ],
   "topic": "网络命令",
   "topicKey": "t-5",
   "group": "t-5"
  },
  {
   "id": "lx-14",
   "lv": 4,
   "type": "fill",
   "title": "看服务状态",
   "task": "用 systemd 查看 ssh 服务是否在运行，命令是什么？",
   "answer": [
    "systemctl status ssh",
    "systemctl status sshd",
    "service ssh status"
   ],
   "explain": "systemctl status 服务名 能看到运行状态、启动时间和最近日志。",
   "hintTip": "答案是 `systemctl status ssh`。",
   "hints": [
    {
     "t": "第 1 层 · systemctl",
     "where": "systemctl status 服务名",
     "why": "systemd 是主流 Linux 的服务管理器。"
    },
    {
     "t": "第 2 层 · 看什么",
     "where": "Active: active (running)",
     "why": "这行就是「在跑」的意思。"
    },
    {
     "t": "第 3 层 · 启停",
     "where": "systemctl start/stop/enable",
     "why": "enable 是开机自启，start 只是现在起来。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "找 Active 那一行",
     "why": "看到 active (running) 就是在跑；inactive (dead) 说明没启动。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "服务名要准",
     "why": "Debian 系叫 ssh，有些系统叫 sshd；名字错了会报 Unit not found。"
    }
   ],
   "terms": [
    {
     "cn": "服务管理",
     "en": "systemctl",
     "what": "控制服务启停和状态。",
     "use": "查 ssh"
    },
    {
     "cn": "状态",
     "en": "status",
     "what": "显示运行状态和日志。",
     "use": "排错第一步"
    },
    {
     "cn": "开机自启",
     "en": "enable",
     "what": "设置开机自动启动。",
     "use": "长期运行的服务"
    }
   ],
   "topic": "网络命令",
   "topicKey": "t-5",
   "group": "t-5"
  },
  {
   "id": "lx-15",
   "lv": 4,
   "type": "choice",
   "title": "sudo 是干什么的",
   "task": "为什么很多命令前面要加 sudo？",
   "options": [
    "临时以管理员（root）权限执行这一条命令",
    "加速命令执行",
    "让命令在后台运行",
    "把命令保存到历史记录"
   ],
   "correct": 0,
   "explain": "sudo = superuser do，临时提权执行一条命令。它比直接登录 root 安全，因为每次提权都有记录。",
   "hints": [
    {
     "t": "第 1 层 · 权限不够",
     "where": "普通用户改不了系统文件",
     "why": "安装软件、改配置常需要 root。"
    },
    {
     "t": "第 2 层 · 为什么不用 root 登录",
     "where": "最小权限原则",
     "why": "平时用普通用户，只在需要时提权，误操作影响小。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "记住：sudo 是「这一次我要管理员权限」。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看提示符变化",
     "why": "sudo 执行时不换用户，但命令以 root 身份运行；失败会提示「不在 sudoers 文件中」。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "sudo 只对一条命令生效",
     "why": "想连续多条用 sudo -i 或 sudo bash；写 sudo cd 是没意义的（cd 是 shell 内置）。"
    }
   ],
   "terms": [
    {
     "cn": "提权执行",
     "en": "sudo",
     "what": "临时用 root 权限运行一条命令。",
     "use": "装软件"
    },
    {
     "cn": "管理员",
     "en": "root",
     "what": "Linux 的最高权限用户。",
     "use": "别日常使用"
    },
    {
     "cn": "最小权限",
     "en": "least privilege",
     "what": "只在必要时提升权限。",
     "use": "安全习惯"
    }
   ],
   "topic": "权限",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "lx-16",
   "lv": 4,
   "type": "fill",
   "title": "找文件",
   "task": "在整个磁盘上按文件名查找 nginx.conf，命令怎么写？",
   "answer": [
    "find / -name nginx.conf",
    "find / -name \"nginx.conf\"",
    "find / -name 'nginx.conf'"
   ],
   "explain": "find 按路径递归找文件；locate 靠数据库更快但需要先更新索引。",
   "hintTip": "答案是 `find / -name nginx.conf`。",
   "hints": [
    {
     "t": "第 1 层 · 语法",
     "where": "find 路径 -name 名字",
     "why": "/ 表示从根目录开始找。"
    },
    {
     "t": "第 2 层 · 权限报错",
     "where": "普通用户会刷一堆 Permission denied",
     "why": "可以加 2>/dev/null 丢掉错误输出。"
    },
    {
     "t": "第 3 层 · 更快的方式",
     "where": "locate nginx.conf",
     "why": "靠预建索引，秒出结果，但可能过期。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看输出路径对不对",
     "why": "找到的路径应真实存在（ls 一下）；如果刷了一屏 Permission denied，那是正常的权限噪音。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "通配符要加引号",
     "why": "find / -name *.conf 会被 shell 先展开；写 '*.conf' 才是让 find 自己匹配。"
    }
   ],
   "terms": [
    {
     "cn": "查找文件",
     "en": "find",
     "what": "按名字/大小/时间递归查找。",
     "use": "找配置文件"
    },
    {
     "cn": "按名字",
     "en": "-name",
     "what": "匹配文件名。",
     "use": "nginx.conf"
    },
    {
     "cn": "丢弃错误",
     "en": "2>/dev/null",
     "what": "把标准错误丢掉。",
     "use": "避免刷屏"
    }
   ],
   "topic": "链接与查找",
   "topicKey": "t-6",
   "group": "t-6"
  },
  {
   "id": "lx-17",
   "lv": 3,
   "type": "fill",
   "title": "输出重定向",
   "task": "把 ls 的结果写入文件 list.txt（覆盖原内容），命令怎么写？",
   "answer": [
    "ls > list.txt"
   ],
   "explain": "> 覆盖写入，>> 追加写入，| 是管道（交给下一个命令）。",
   "hintTip": "答案是 `ls > list.txt`。",
   "hints": [
    {
     "t": "第 1 层 · 大于号",
     "where": "命令 > 文件",
     "why": "把命令的输出从屏幕改到文件。"
    },
    {
     "t": "第 2 层 · 覆盖 vs 追加",
     "where": "> 覆盖，>> 追加",
     "why": "写日志一般用 >>，避免把之前的内容冲掉。"
    },
    {
     "t": "第 3 层 · 管道不是重定向",
     "where": "| 是把输出给下一个命令",
     "why": "> 是写到文件，两者别混。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "cat 一下 list.txt",
     "why": "文件内容应和刚才屏幕上的输出一致；如果文件是空的，说明命令写错了或没有输出。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "覆盖和追加",
     "why": "用 > 写日志会一次次清空；写日志要用 >>，否则只留最后一次。"
    }
   ],
   "terms": [
    {
     "cn": "覆盖写入",
     "en": ">",
     "what": "输出到文件，清空原内容。",
     "use": "生成新文件"
    },
    {
     "cn": "追加写入",
     "en": ">>",
     "what": "输出到文件末尾。",
     "use": "写日志"
    },
    {
     "cn": "管道",
     "en": "|",
     "what": "把输出传给下一个命令。",
     "use": "grep 过滤"
    }
   ],
   "topic": "文本处理",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "lx-18",
   "lv": 4,
   "type": "fill",
   "title": "打包和压缩",
   "task": "把目录 project 打包并压缩成 project.tar.gz，命令怎么写？",
   "answer": [
    "tar -czf project.tar.gz project",
    "tar czf project.tar.gz project",
    "tar -zcvf project.tar.gz project"
   ],
   "explain": "tar -czf：c 创建、z 用 gzip 压缩、f 指定文件名。解压是 -xzf。",
   "hintTip": "答案是 `tar -czf project.tar.gz project`。",
   "hints": [
    {
     "t": "第 1 层 · 三个参数",
     "where": "-c 创建 -z gzip -f 文件名",
     "why": "f 后面必须紧跟压缩包名字。"
    },
    {
     "t": "第 2 层 · 顺序很重要",
     "where": "先写压缩包名，再写要打包的目录",
     "why": "写反了会把文件名当目录。"
    },
    {
     "t": "第 3 层 · 解压",
     "where": "tar -xzf project.tar.gz",
     "why": "x 表示解压，其他参数一样。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "ls -lh 看压缩包大小",
     "why": "应生成 project.tar.gz；大小为 0 说明参数顺序写错，把文件名当成了目录。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "-f 后面紧跟文件名",
     "why": "tar -czf 文件名 目录：f 的参数必须是包名，不能写 tar czf 目录 文件名。"
    }
   ],
   "terms": [
    {
     "cn": "打包压缩",
     "en": "tar -czf",
     "what": "创建 gzip 压缩包。",
     "use": "备份目录"
    },
    {
     "cn": "解压",
     "en": "tar -xzf",
     "what": "解开 tar.gz。",
     "use": "恢复备份"
    },
    {
     "cn": "参数含义",
     "en": "c/z/f",
     "what": "创建/gzip/文件名。",
     "use": "记住组合"
    }
   ],
   "topic": "磁盘与打包",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "lx-19",
   "lv": 4,
   "type": "choice",
   "title": "管道 | 的作用",
   "task": "命令 A | B 是什么意思？",
   "options": [
    "把 A 的输出作为 B 的输入",
    "同时运行 A 和 B",
    "把 A 的结果保存成文件 B",
    "A 失败时才运行 B"
   ],
   "correct": 0,
   "explain": "管道把前一个命令的标准输出接到后一个命令的标准输入。例如 ps aux | grep python。",
   "hints": [
    {
     "t": "第 1 层 · 一条竖线",
     "where": "|",
     "why": "它是「管道」，连接两个命令。"
    },
    {
     "t": "第 2 层 · 典型用法",
     "where": "ps aux | grep python",
     "why": "先列出所有进程，再过滤出含 python 的行。"
    },
    {
     "t": "第 3 层 · 和重定向的区别",
     "where": "| 接命令，> 接文件",
     "why": "别混：> 是写文件。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "想象数据流向",
     "why": "左边输出 → 右边输入；如果你写的命令没有输出（比如 cd），管道后面就什么也收不到。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "管道 vs 重定向",
     "why": "| 后面接命令，> 后面接文件；写成 ps aux > grep python 会生成一个叫 grep 的文件（然后报错）。"
    }
   ],
   "terms": [
    {
     "cn": "管道",
     "en": "|",
     "what": "把输出接到下一个命令。",
     "use": "过滤/统计"
    },
    {
     "cn": "标准输入",
     "en": "stdin",
     "what": "命令的输入流。",
     "use": "管道接收"
    },
    {
     "cn": "组合命令",
     "en": "a | b | c",
     "what": "可以串很多个。",
     "use": "一次处理完"
    }
   ],
   "topic": "管道与重定向",
   "topicKey": "t-7",
   "group": "t-7"
  },
  {
   "id": "lx-20",
   "lv": 5,
   "type": "fill",
   "title": "一行命令：找出占 CPU 最高的进程",
   "task": "用 ps 和 sort 组合，按 CPU 占用从高到低列出前 5 个进程（命令大致怎么写即可）。",
   "answer": [
    "ps aux --sort=-%cpu | head -6",
    "ps aux --sort=-%cpu | head -5",
    "ps -eo pid,pcpu,cmd --sort=-pcpu | head -5",
    "ps aux | sort -k3 -rn | head -5"
   ],
   "explain": "ps 排序后 head 取前几行；--sort=-%cpu 的减号表示降序。",
   "hintTip": "答案是 `ps aux --sort=-%cpu | head -6` 这类写法。",
   "hints": [
    {
     "t": "第 1 层 · 先排序",
     "where": "ps aux --sort=-%cpu",
     "why": "减号表示降序（从大到小）。"
    },
    {
     "t": "第 2 层 · 取前几行",
     "where": "| head -6",
     "why": "head 取开头几行；表头占 1 行，所以取 6 能看到 5 个进程。"
    },
    {
     "t": "第 3 层 · 另一种写法",
     "where": "ps aux | sort -k3 -rn | head -5",
     "why": "sort 的 -k3 指定第 3 列（CPU%），-rn 降序按数字排。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看第一行是不是表头",
     "why": "head -5 会把表头算进去，所以实际只看到 4 个进程；想看 5 个用 head -6。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "降序的减号",
     "why": "--sort=-%cpu 的减号表示降序，漏了就是升序，看到的是最闲的进程。"
    }
   ],
   "terms": [
    {
     "cn": "排序",
     "en": "--sort=-%cpu",
     "what": "按 CPU 降序。",
     "use": "找最吃 CPU 的"
    },
    {
     "cn": "取前几行",
     "en": "head",
     "what": "显示开头 N 行。",
     "use": "只要前 5 个"
    },
    {
     "cn": "指定列排序",
     "en": "sort -k3 -rn",
     "what": "按第 3 列数字降序。",
     "use": "手工排序"
    }
   ],
   "topic": "进程",
   "topicKey": "t-2",
   "group": "t-2"
  }
 ]
};
