window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['linux'] = {
 "title": "Linux 与终端",
 "sub": "课程 35 题 + 20 题基础 + 1 道项目题",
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
  },
  {
   "id": "lx01-01",
   "group": "linux01",
   "lv": 1,
   "type": "fill",
   "title": "我在哪个目录",
   "task": "打开终端，想知道自己当前在哪个目录，命令是什么？",
   "answer": [
    "pwd"
   ],
   "explain": "pwd = print working directory，打印当前路径。",
   "hintTip": "答案是 `pwd`。",
   "hints": [
    {
     "t": "三个字母",
     "where": "pwd",
     "why": "print working directory"
    },
    {
     "t": "看什么",
     "where": "输出的绝对路径",
     "why": "末尾就是你现在的位置"
    },
    {
     "t": "配合 cd",
     "where": "cd 之后 pwd 确认",
     "why": "养成确认习惯"
    },
    {
     "t": "怎么自查",
     "where": "输出以 / 开头",
     "why": "说明是绝对路径"
    },
    {
     "t": "常见坑",
     "where": "和 ls 混",
     "why": "pwd 告诉我「在哪」，ls 告诉我「有什么」"
    }
   ],
   "terms": [
    {
     "cn": "当前目录",
     "en": "pwd",
     "what": "打印工作目录。",
     "use": "确认位置"
    },
    {
     "cn": "绝对路径",
     "en": "/home/kali",
     "what": "从根写起。",
     "use": "不会迷路"
    },
    {
     "cn": "切换",
     "en": "cd",
     "what": "换目录。",
     "use": "配合 pwd"
    }
   ],
   "topic": "认识终端",
   "topicKey": "linux01"
  },
  {
   "id": "lx01-02",
   "group": "linux01",
   "lv": 1,
   "type": "fill",
   "title": "看家目录全部内容",
   "task": "查看家目录里所有文件和隐藏文件（长格式），命令是什么？",
   "answer": [
    "ls -la ~",
    "ls -la",
    "ls -al ~"
   ],
   "explain": "-l 长格式、-a 含隐藏文件；~ 表示家目录。",
   "hintTip": "答案是 `ls -la ~`。",
   "hints": [
    {
     "t": "参数",
     "where": "-l 详情、-a 全部",
     "why": "可写成 -la"
    },
    {
     "t": "家目录",
     "where": "~ 或 cd ~",
     "why": "当前用户的主目录"
    },
    {
     "t": "隐藏文件",
     "where": "以 . 开头",
     "why": "比如 .bashrc"
    },
    {
     "t": "怎么自查",
     "where": "能看到 . 和 .. 两行",
     "why": "说明 -a 生效"
    },
    {
     "t": "常见坑",
     "where": "只看 ls",
     "why": "隐藏文件看不到"
    }
   ],
   "terms": [
    {
     "cn": "列出",
     "en": "ls",
     "what": "列目录内容。",
     "use": "看文件"
    },
    {
     "cn": "隐藏文件",
     "en": "-a",
     "what": "显示点文件。",
     "use": "看全部"
    },
    {
     "cn": "家目录",
     "en": "~",
     "what": "主目录简写。",
     "use": "快速进入"
    }
   ],
   "topic": "认识终端",
   "topicKey": "linux01"
  },
  {
   "id": "lx01-03",
   "group": "linux01",
   "lv": 1,
   "type": "fill",
   "title": "进出目录",
   "task": "进入 Documents 再返回上一级，写出两条命令。",
   "answer": [
    "cd documents",
    "cd Documents",
    "cd Documents; cd ..",
    "cd ~/Documents"
   ],
   "explain": "cd 目录进入，cd .. 返回上一级。",
   "hintTip": "答案：`cd Documents` 然后 `cd ..`。",
   "hints": [
    {
     "t": "进入",
     "where": "cd Documents",
     "why": "相对当前目录"
    },
    {
     "t": "返回",
     "where": "cd ..",
     "why": "两个点表示上一级"
    },
    {
     "t": "一次回家",
     "where": "cd ~",
     "why": "直接回到家目录"
    },
    {
     "t": "怎么自查",
     "where": "pwd 看路径变化",
     "why": "进去再回来"
    },
    {
     "t": "常见坑",
     "where": "大小写",
     "why": "Linux 区分大小写，documents ≠ Documents"
    }
   ],
   "terms": [
    {
     "cn": "切换目录",
     "en": "cd",
     "what": "change directory。",
     "use": "进出"
    },
    {
     "cn": "上级",
     "en": "..",
     "what": "上一级目录。",
     "use": "cd .."
    },
    {
     "cn": "大小写",
     "en": "敏感",
     "what": "Linux 区分大小写。",
     "use": "路径要写对"
    }
   ],
   "topic": "认识终端",
   "topicKey": "linux01"
  },
  {
   "id": "lx01-04",
   "group": "linux01",
   "lv": 1,
   "type": "fill",
   "title": "打印一句话",
   "task": "用 echo 打印你的名字，命令怎么写？",
   "answer": [
    "echo 昔涟",
    "echo 你的名字",
    "echo \"昔涟\""
   ],
   "explain": "echo 后面跟内容，原样输出到终端。",
   "hintTip": "答案是 `echo 昔涟`。",
   "hints": [
    {
     "t": "命令",
     "where": "echo 内容",
     "why": "原样输出"
    },
    {
     "t": "带空格",
     "where": "用引号包起来",
     "why": "echo \"hello world\""
    },
    {
     "t": "常用场景",
     "where": "配合 > 写文件",
     "why": "echo hi > a.txt"
    },
    {
     "t": "怎么自查",
     "where": "终端显示你写的内容",
     "why": "没有多余符号"
    },
    {
     "t": "常见坑",
     "where": "中文没加引号",
     "why": "一般也能输出，但空格会出问题"
    }
   ],
   "terms": [
    {
     "cn": "输出",
     "en": "echo",
     "what": "打印文本。",
     "use": "测试"
    },
    {
     "cn": "引号",
     "en": "\" \"",
     "what": "包住带空格的内容。",
     "use": "整句"
    },
    {
     "cn": "重定向",
     "en": ">",
     "what": "写到文件。",
     "use": "echo hi > a.txt"
    }
   ],
   "topic": "认识终端",
   "topicKey": "linux01"
  },
  {
   "id": "lx01-05",
   "group": "linux01",
   "lv": 2,
   "type": "choice",
   "title": "敲错命令会怎样",
   "task": "输入 lss 回车，终端会显示什么？",
   "options": [
    "command not found（找不到命令）",
    "自动纠正成 ls",
    "没有反应",
    "重启终端"
   ],
   "correct": 0,
   "explain": "Shell 找不到这个命令就会报 command not found；这也说明命令名必须精确。",
   "hints": [
    {
     "t": "报错含义",
     "where": "找不到这个命令",
     "why": "拼写错误或没安装"
    },
    {
     "t": "怎么确认",
     "where": "which lss 没有输出",
     "why": "which ls 有路径"
    },
    {
     "t": "补救",
     "where": "用 tab 补全",
     "why": "减少拼写错误"
    },
    {
     "t": "怎么自查",
     "where": "报错里会带上你敲的那个词",
     "why": "就是它没找到"
    },
    {
     "t": "常见坑",
     "where": "以为命令名可以简写",
     "why": "不行，必须准确"
    }
   ],
   "terms": [
    {
     "cn": "找不到命令",
     "en": "command not found",
     "what": "命令不存在。",
     "use": "拼写错误"
    },
    {
     "cn": "查找命令",
     "en": "which",
     "what": "命令在哪。",
     "use": "确认存在"
    },
    {
     "cn": "补全",
     "en": "Tab",
     "what": "自动补全。",
     "use": "少打错"
    }
   ],
   "topic": "认识终端",
   "topicKey": "linux01"
  },
  {
   "id": "lx02-01",
   "group": "linux02",
   "lv": 2,
   "type": "fill",
   "title": "建文件夹和子文件夹",
   "task": "在家目录建「练习」文件夹，里面再建三个子文件夹（a/b/c），命令怎么写？",
   "answer": [
    "mkdir -p ~/练习/a ~/练习/b ~/练习/c",
    "mkdir -p ~/练习/{a,b,c}"
   ],
   "explain": "mkdir -p 可以一次建多级目录，不存在就自动创建。",
   "hintTip": "答案示例：`mkdir -p ~/练习/{a,b,c}`。",
   "hints": [
    {
     "t": "建目录",
     "where": "mkdir 名字",
     "why": "一个目录"
    },
    {
     "t": "多级",
     "where": "-p",
     "why": "父目录不存在也自动建"
    },
    {
     "t": "一次多个",
     "where": "mkdir a b c",
     "why": "空格分隔"
    },
    {
     "t": "怎么自查",
     "where": "ls ~/练习 看到三个目录",
     "why": "名字对"
    },
    {
     "t": "常见坑",
     "where": "中文目录名带空格",
     "why": "要用引号包住"
    }
   ],
   "terms": [
    {
     "cn": "建目录",
     "en": "mkdir",
     "what": "创建文件夹。",
     "use": "练习"
    },
    {
     "cn": "多级创建",
     "en": "-p",
     "what": "父目录自动建。",
     "use": "一次到位"
    },
    {
     "cn": "批量",
     "en": "{a,b,c}",
     "what": "花括号展开。",
     "use": "一次建三个"
    }
   ],
   "topic": "文件操作",
   "topicKey": "linux02"
  },
  {
   "id": "lx02-02",
   "group": "linux02",
   "lv": 2,
   "type": "fill",
   "title": "写一句话进文件",
   "task": "在 a 目录里建 hello.txt，写入一句歌词，命令怎么写？",
   "answer": [
    "echo \"歌词\" > ~/练习/a/hello.txt",
    "echo 歌词 > ~/练习/a/hello.txt"
   ],
   "explain": "echo + 重定向 > 就能写文件（覆盖）。",
   "hintTip": "答案示例：`echo \"我的歌词\" > ~/练习/a/hello.txt`。",
   "hints": [
    {
     "t": "写入",
     "where": "echo 内容 > 文件",
     "why": "> 是覆盖写入"
    },
    {
     "t": "中文",
     "where": "加引号更稳",
     "why": "空格和特殊字符都不会出事"
    },
    {
     "t": "追加",
     "where": ">> 追加",
     "why": "不覆盖原内容"
    },
    {
     "t": "怎么自查",
     "where": "cat hello.txt 看到内容",
     "why": "内容正确"
    },
    {
     "t": "常见坑",
     "where": "> 和 >> 用反",
     "why": "用 > 会清空原文件"
    }
   ],
   "terms": [
    {
     "cn": "输出重定向",
     "en": ">",
     "what": "写到文件。",
     "use": "创建文件"
    },
    {
     "cn": "追加",
     "en": ">>",
     "what": "写末尾。",
     "use": "日志"
    },
    {
     "cn": "查看",
     "en": "cat",
     "what": "看文件内容。",
     "use": "验证"
    }
   ],
   "topic": "文件操作",
   "topicKey": "linux02"
  },
  {
   "id": "lx02-03",
   "group": "linux02",
   "lv": 2,
   "type": "fill",
   "title": "复制、改名、移动",
   "task": "把 hello.txt 复制一份叫 hello2.txt，再移到 b 目录，写出两条命令。",
   "answer": [
    "cp ~/练习/a/hello.txt ~/练习/a/hello2.txt; mv ~/练习/a/hello2.txt ~/练习/b/"
   ],
   "explain": "cp 复制，mv 移动（同目录下就是改名）。",
   "hintTip": "答案：`cp hello.txt hello2.txt` 然后 `mv hello2.txt ../b/`。",
   "hints": [
    {
     "t": "复制",
     "where": "cp 源 目标",
     "why": "原文件保留"
    },
    {
     "t": "改名",
     "where": "mv 旧 新",
     "why": "同目录移动即改名"
    },
    {
     "t": "移动",
     "where": "mv 文件 目录/",
     "why": "移到别处"
    },
    {
     "t": "怎么自查",
     "where": "ls b 里能看到 hello2.txt",
     "why": "原文件还在 a"
    },
    {
     "t": "常见坑",
     "where": "目标目录不存在",
     "why": "mv 会把它当文件名"
    }
   ],
   "terms": [
    {
     "cn": "复制",
     "en": "cp",
     "what": "复制文件。",
     "use": "备份"
    },
    {
     "cn": "移动/改名",
     "en": "mv",
     "what": "移动或改名。",
     "use": "整理"
    },
    {
     "cn": "目录结尾斜杠",
     "en": "目录/",
     "what": "明确是目录。",
     "use": "避免歧义"
    }
   ],
   "topic": "文件操作",
   "topicKey": "linux02"
  },
  {
   "id": "lx02-04",
   "group": "linux02",
   "lv": 3,
   "type": "fill",
   "title": "找回刚才的文件",
   "task": "用 find 在家目录里找 hello2.txt，命令怎么写？",
   "answer": [
    "find ~ -name hello2.txt",
    "find /home -name hello2.txt"
   ],
   "explain": "find 路径 -name 文件名，递归查找。",
   "hintTip": "答案是 `find ~ -name hello2.txt`。",
   "hints": [
    {
     "t": "语法",
     "where": "find 范围 -name 名字",
     "why": "从哪找、找什么"
    },
    {
     "t": "范围",
     "where": "~ 或 /home",
     "why": "家目录"
    },
    {
     "t": "忽略错误",
     "where": "2>/dev/null",
     "why": "权限报错不刷屏"
    },
    {
     "t": "怎么自查",
     "where": "输出路径以 hello2.txt 结尾",
     "why": "能对应上"
    },
    {
     "t": "常见坑",
     "where": "通配符没加引号",
     "why": "shell 先展开，find 就找不到"
    }
   ],
   "terms": [
    {
     "cn": "查找",
     "en": "find",
     "what": "递归找文件。",
     "use": "找丢的文件"
    },
    {
     "cn": "按名字",
     "en": "-name",
     "what": "匹配文件名。",
     "use": "hello2.txt"
    },
    {
     "cn": "错误丢弃",
     "en": "2>/dev/null",
     "what": "不看报错。",
     "use": "清爽输出"
    }
   ],
   "topic": "文件操作",
   "topicKey": "linux02"
  },
  {
   "id": "lx02-05",
   "group": "linux02",
   "lv": 3,
   "type": "choice",
   "title": "rm 的注意点",
   "task": "关于 rm，下面哪个说法对？",
   "options": [
    "rm 删除后不进回收站，基本无法恢复",
    "rm 会先问一遍再删",
    "rm 只能删空目录",
    "rm 删掉的文件在 ~/.trash 里"
   ],
   "correct": 0,
   "explain": "Linux 命令行删除默认没有回收站；删之前一定确认路径，别在 / 或家目录乱用通配符。",
   "hints": [
    {
     "t": "有没有回收站",
     "where": "命令行 rm 没有",
     "why": "删了就没了"
    },
    {
     "t": "删目录",
     "where": "rm -r 目录",
     "why": "递归删除"
    },
    {
     "t": "强制",
     "where": "rm -f",
     "why": "不提示，更危险"
    },
    {
     "t": "怎么自查",
     "where": "删除前先 ls 确认目标",
     "why": "路径对再删"
    },
    {
     "t": "常见坑",
     "where": "rm -rf ~/*",
     "why": "灾难级操作"
    }
   ],
   "terms": [
    {
     "cn": "删除",
     "en": "rm",
     "what": "删除文件。",
     "use": "谨慎"
    },
    {
     "cn": "递归",
     "en": "-r",
     "what": "删目录及内容。",
     "use": "目录"
    },
    {
     "cn": "强制",
     "en": "-f",
     "what": "不提示。",
     "use": "更危险"
    }
   ],
   "topic": "文件操作",
   "topicKey": "linux02"
  },
  {
   "id": "lx03-01",
   "group": "linux03",
   "lv": 2,
   "type": "fill",
   "title": "数一数有几个文件",
   "task": "统计 ~/练习 目录下有几个文件，命令怎么写？",
   "answer": [
    "ls ~/练习 | wc -l"
   ],
   "explain": "ls 的输出交给 wc -l 数行数。",
   "hintTip": "答案是 `ls ~/练习 | wc -l`。",
   "hints": [
    {
     "t": "管道",
     "where": "| 把输出交给下一个命令",
     "why": "组合的基础"
    },
    {
     "t": "计数",
     "where": "wc -l",
     "why": "数行"
    },
    {
     "t": "只数文件",
     "where": "ls -p | grep -v /",
     "why": "排除目录"
    },
    {
     "t": "怎么自查",
     "where": "数字和 ls 出来的行数一致",
     "why": "自己数一下"
    },
    {
     "t": "常见坑",
     "where": "以为管道是重定向",
     "why": "| 接命令，> 接文件"
    }
   ],
   "terms": [
    {
     "cn": "管道",
     "en": "|",
     "what": "输出转输入。",
     "use": "组合命令"
    },
    {
     "cn": "行数",
     "en": "wc -l",
     "what": "统计行数。",
     "use": "计数"
    },
    {
     "cn": "列出",
     "en": "ls",
     "what": "列文件。",
     "use": "输入来源"
    }
   ],
   "topic": "命令组合",
   "topicKey": "linux03"
  },
  {
   "id": "lx03-02",
   "group": "linux03",
   "lv": 2,
   "type": "fill",
   "title": "把列表存成文件",
   "task": "把 ls -lah 的输出存到 列表.txt，命令怎么写？",
   "answer": [
    "ls -lah > 列表.txt"
   ],
   "explain": "重定向 > 把输出写进文件。",
   "hintTip": "答案是 `ls -lah > 列表.txt`。",
   "hints": [
    {
     "t": "重定向",
     "where": "> 文件名",
     "why": "覆盖写入"
    },
    {
     "t": "追加",
     "where": ">> 保留原内容",
     "why": "日志常用"
    },
    {
     "t": "怎么自查",
     "where": "cat 列表.txt 看到内容",
     "why": "行数对"
    },
    {
     "t": "常见坑",
     "where": "目录不存在",
     "why": "会报 No such file"
    },
    {
     "t": "第 4 层 · 常见坑",
     "where": "目标目录必须存在",
     "why": "路径里有不存在的目录时，重定向会报 No such file or directory；先 mkdir 或确认路径"
    }
   ],
   "terms": [
    {
     "cn": "重定向",
     "en": ">",
     "what": "输出到文件。",
     "use": "保存结果"
    },
    {
     "cn": "追加",
     "en": ">>",
     "what": "写末尾。",
     "use": "日志"
    },
    {
     "cn": "长格式",
     "en": "-lah",
     "what": "详情+隐藏+可读大小。",
     "use": "看全貌"
    }
   ],
   "topic": "命令组合",
   "topicKey": "linux03"
  },
  {
   "id": "lx03-03",
   "group": "linux03",
   "lv": 3,
   "type": "fill",
   "title": "谁最占空间",
   "task": "看当前目录下每个子目录占多少空间（人类可读），命令怎么写？",
   "answer": [
    "du -sh *"
   ],
   "explain": "du -sh 每个目录一行，-h 用 MB/GB 显示。",
   "hintTip": "答案是 `du -sh *`。",
   "hints": [
    {
     "t": "du",
     "where": "du 看占用",
     "why": "disk usage"
    },
    {
     "t": "参数",
     "where": "-s 汇总、-h 可读",
     "why": "-sh"
    },
    {
     "t": "排序",
     "where": "du -sh * | sort -h",
     "why": "从大到小"
    },
    {
     "t": "怎么自查",
     "where": "每个目录一行，单位是 K/M/G",
     "why": "加起来接近总量"
    },
    {
     "t": "常见坑",
     "where": "和 df 混",
     "why": "df 看分区，du 看目录"
    }
   ],
   "terms": [
    {
     "cn": "目录大小",
     "en": "du -sh",
     "what": "每个目录占多少。",
     "use": "找大目录"
    },
    {
     "cn": "排序",
     "en": "sort -h",
     "what": "按大小排。",
     "use": "找罪魁"
    },
    {
     "cn": "分区",
     "en": "df -h",
     "what": "磁盘剩余。",
     "use": "另一个问题"
    }
   ],
   "topic": "命令组合",
   "topicKey": "linux03"
  },
  {
   "id": "lx03-04",
   "group": "linux03",
   "lv": 3,
   "type": "fill",
   "title": "打包再解开",
   "task": "把 ~/练习 打包成 练习.tar.gz，再解压，写出两条命令。",
   "answer": [
    "tar -czf 练习.tar.gz ~/练习; tar -xzf 练习.tar.gz"
   ],
   "explain": "-czf 打包压缩，-xzf 解压。",
   "hintTip": "答案：`tar -czf 练习.tar.gz ~/练习`、`tar -xzf 练习.tar.gz`。",
   "hints": [
    {
     "t": "打包",
     "where": "-czf 包名 目录",
     "why": "c 创建、z gzip、f 文件名"
    },
    {
     "t": "解压",
     "where": "-xzf 包名",
     "why": "x 解压"
    },
    {
     "t": "看内容",
     "where": "tar -tzf 包名",
     "why": "不解压先看"
    },
    {
     "t": "怎么自查",
     "where": "ls 有 tar.gz 文件，解压后目录还在",
     "why": "两层都对"
    },
    {
     "t": "常见坑",
     "where": "参数顺序",
     "why": "f 后面必须紧跟文件名"
    }
   ],
   "terms": [
    {
     "cn": "打包",
     "en": "tar -czf",
     "what": "创建压缩包。",
     "use": "备份"
    },
    {
     "cn": "解压",
     "en": "tar -xzf",
     "what": "解开包。",
     "use": "恢复"
    },
    {
     "cn": "预览",
     "en": "tar -tzf",
     "what": "列出内容。",
     "use": "先看看"
    }
   ],
   "topic": "命令组合",
   "topicKey": "linux03"
  },
  {
   "id": "lx03-05",
   "group": "linux03",
   "lv": 3,
   "type": "fill",
   "title": "找自己的 shell",
   "task": "用 ps 和 grep 找出自己的 bash 进程，命令怎么写？",
   "answer": [
    "ps aux | grep bash"
   ],
   "explain": "ps aux 列出所有进程，grep 过滤。",
   "hintTip": "答案是 `ps aux | grep bash`。",
   "hints": [
    {
     "t": "进程列表",
     "where": "ps aux",
     "why": "全部进程"
    },
    {
     "t": "过滤",
     "where": "| grep bash",
     "why": "只看含 bash 的行"
    },
    {
     "t": "排除自己",
     "where": "| grep -v grep",
     "why": "去掉 grep 那一行"
    },
    {
     "t": "怎么自查",
     "where": "能看到你的 shell 进程和 PID",
     "why": "PID 对应得上"
    },
    {
     "t": "常见坑",
     "where": "只写 ps",
     "why": "进程太多看不清"
    }
   ],
   "terms": [
    {
     "cn": "进程",
     "en": "ps aux",
     "what": "列出所有进程。",
     "use": "查找"
    },
    {
     "cn": "过滤",
     "en": "grep",
     "what": "按关键词筛。",
     "use": "bash"
    },
    {
     "cn": "进程号",
     "en": "PID",
     "what": "进程唯一编号。",
     "use": "杀进程"
    }
   ],
   "topic": "命令组合",
   "topicKey": "linux03"
  },
  {
   "id": "lx04-01",
   "group": "linux04",
   "lv": 2,
   "type": "fill",
   "title": "看文件权限",
   "task": "建一个 test.txt，查看它的权限，命令怎么写？",
   "answer": [
    "ls -l test.txt"
   ],
   "explain": "-l 会显示 rwx 权限位。",
   "hintTip": "答案是 `ls -l test.txt`。",
   "hints": [
    {
     "t": "命令",
     "where": "ls -l 文件",
     "why": "长格式"
    },
    {
     "t": "读权限",
     "where": "如 -rw-r--r--",
     "why": "属主/属组/其他人"
    },
    {
     "t": "数字写法",
     "where": "644 = rw-r--r--",
     "why": "常用对照"
    },
    {
     "t": "怎么自查",
     "where": "第一列是 -rw-r--r-- 之类",
     "why": "十位字符"
    },
    {
     "t": "常见坑",
     "where": "只看文件名",
     "why": "不加 -l 看不到权限"
    }
   ],
   "terms": [
    {
     "cn": "长格式",
     "en": "ls -l",
     "what": "显示权限等详情。",
     "use": "看权限"
    },
    {
     "cn": "权限位",
     "en": "rwx",
     "what": "读/写/执行。",
     "use": "理解 644"
    },
    {
     "cn": "三类人",
     "en": "属主/属组/其他",
     "what": "权限分三组。",
     "use": "分组看"
    }
   ],
   "topic": "权限",
   "topicKey": "linux04"
  },
  {
   "id": "lx04-02",
   "group": "linux04",
   "lv": 2,
   "type": "fill",
   "title": "改成 600",
   "task": "把 test.txt 的权限改成只有自己能读写（600），命令是什么？",
   "answer": [
    "chmod 600 test.txt"
   ],
   "explain": "chmod 600 = rw-------，其他人没有任何权限。",
   "hintTip": "答案是 `chmod 600 test.txt`。",
   "hints": [
    {
     "t": "命令",
     "where": "chmod 数字 文件",
     "why": "数字是八进制"
    },
    {
     "t": "600 含义",
     "where": "属主 rw，其他无",
     "why": "私有文件"
    },
    {
     "t": "符号写法",
     "where": "chmod u=rw,go= test.txt",
     "why": "一样的效果"
    },
    {
     "t": "怎么自查",
     "where": "ls -l 显示 -rw-------",
     "why": "其他人权限为 -"
    },
    {
     "t": "常见坑",
     "where": "给目录 600",
     "why": "自己都进不去，需要 x 位"
    }
   ],
   "terms": [
    {
     "cn": "改权限",
     "en": "chmod",
     "what": "修改权限。",
     "use": "600"
    },
    {
     "cn": "八进制",
     "en": "600",
     "what": "rw-------。",
     "use": "私有"
    },
    {
     "cn": "目录需要 x",
     "en": "执行位",
     "what": "进目录靠 x。",
     "use": "目录用 700/755"
    }
   ],
   "topic": "权限",
   "topicKey": "linux04"
  },
  {
   "id": "lx04-03",
   "group": "linux04",
   "lv": 3,
   "type": "fill",
   "title": "脚本加执行权限",
   "task": "写一个 hello.sh 打印「你好」，加上执行权限并运行，写出三条命令。",
   "answer": [
    "echo 'echo 你好' > hello.sh; chmod +x hello.sh; ./hello.sh"
   ],
   "explain": "脚本要能执行必须加 x 位，运行用 ./脚本名。",
   "hintTip": "答案：`echo 'echo 你好' > hello.sh` → `chmod +x hello.sh` → `./hello.sh`。",
   "hints": [
    {
     "t": "第一行",
     "where": "#!/bin/bash",
     "why": "指定解释器，建议加上"
    },
    {
     "t": "加权限",
     "where": "chmod +x hello.sh",
     "why": "+x 执行位"
    },
    {
     "t": "运行",
     "where": "./hello.sh",
     "why": "必须带 ./，否则会去 PATH 找"
    },
    {
     "t": "怎么自查",
     "where": "输出「你好」",
     "why": "没有 Permission denied"
    },
    {
     "t": "常见坑",
     "where": "直接 hello.sh",
     "why": "提示 command not found"
    }
   ],
   "terms": [
    {
     "cn": "执行权限",
     "en": "+x",
     "what": "允许运行。",
     "use": "脚本"
    },
    {
     "cn": "运行",
     "en": "./脚本",
     "what": "从当前目录执行。",
     "use": "必须写 ./"
    },
    {
     "cn": "解释器",
     "en": "#!/bin/bash",
     "what": "脚本第一行。",
     "use": "指定 shell"
    }
   ],
   "topic": "权限",
   "topicKey": "linux04"
  },
  {
   "id": "lx04-04",
   "group": "linux04",
   "lv": 4,
   "type": "choice",
   "title": "目录 000 还能进吗",
   "task": "把一个目录 chmod 000，普通用户还能 cd 进去吗？",
   "options": [
    "不能，没有 x 权限就无法进入目录",
    "能，只是看不到内容",
    "能，而且能新建文件",
    "能，root 也不行"
   ],
   "correct": 0,
   "explain": "目录的 x 位代表「能否进入/穿过」，没有 x 连 cd 都不行；r 只决定能否列出名字。",
   "hints": [
    {
     "t": "目录的权限含义",
     "where": "r 列名、x 进入、w 新建",
     "why": "和文件不同"
    },
    {
     "t": "没有 x",
     "where": "无法 cd、无法访问里面的文件",
     "why": "即使文件本身可读"
    },
    {
     "t": "root 例外",
     "where": "root 能绕过大部分限制",
     "why": "但普通用户不行"
    },
    {
     "t": "怎么自查",
     "where": "chmod 000 后 cd 提示 Permission denied",
     "why": "改回 755 又能进"
    },
    {
     "t": "常见坑",
     "where": "以为 r 就够了",
     "why": "目录必须 x"
    }
   ],
   "terms": [
    {
     "cn": "进入目录",
     "en": "x 位",
     "what": "目录的执行位。",
     "use": "cd 需要"
    },
    {
     "cn": "列目录",
     "en": "r 位",
     "what": "能看文件名。",
     "use": "ls 需要"
    },
    {
     "cn": "新建文件",
     "en": "w 位",
     "what": "能增删内容。",
     "use": "touch 需要"
    }
   ],
   "topic": "权限",
   "topicKey": "linux04"
  },
  {
   "id": "lx04-05",
   "group": "linux04",
   "lv": 4,
   "type": "choice",
   "title": "umask 与 644",
   "task": "新建文件的权限通常是 644，这是怎么来的？",
   "options": [
    "默认 666 减去 umask 022 得到 644",
    "系统固定写死 644",
    "由文件名决定",
    "随机生成的"
   ],
   "correct": 0,
   "explain": "创建文件默认 666（目录 777），减去 umask 里禁止的位，就得到实际权限。",
   "hints": [
    {
     "t": "默认值",
     "where": "文件 666、目录 777",
     "why": "再减 umask"
    },
    {
     "t": "umask 是什么",
     "where": "禁止的权限位",
     "why": "常见 022"
    },
    {
     "t": "算一下",
     "where": "666 - 022 = 644",
     "why": "去掉组和其他人的写"
    },
    {
     "t": "怎么自查",
     "where": "umask 看当前值",
     "why": "touch 新文件再用 ls -l 验证"
    },
    {
     "t": "常见坑",
     "where": "以为 644 是硬编码",
     "why": "改 umask 就会变"
    }
   ],
   "terms": [
    {
     "cn": "默认权限",
     "en": "666",
     "what": "文件创建上限。",
     "use": "减 umask"
    },
    {
     "cn": "掩码",
     "en": "umask",
     "what": "禁止哪些位。",
     "use": "022"
    },
    {
     "cn": "结果",
     "en": "644",
     "what": "实际权限。",
     "use": "常见值"
    }
   ],
   "topic": "权限",
   "topicKey": "linux04"
  },
  {
   "id": "lx05-01",
   "group": "linux05",
   "lv": 2,
   "type": "choice",
   "title": "换源有什么用",
   "task": "把 apt 源换成国内镜像（如清华源），主要效果是？",
   "options": [
    "下载软件包更快、更稳定",
    "让系统更安全",
    "自动升级内核",
    "减少磁盘占用"
   ],
   "correct": 0,
   "explain": "源决定从哪下载；国内镜像延迟低，速度明显变快。",
   "hints": [
    {
     "t": "源是什么",
     "where": "软件包的下载地址",
     "why": "决定快慢"
    },
    {
     "t": "换完要做什么",
     "where": "apt update 刷新索引",
     "why": "不然还是旧列表"
    },
    {
     "t": "怎么验证",
     "where": "apt update 的速度和报错",
     "why": "明显变快就对了"
    },
    {
     "t": "怎么自查",
     "where": "apt policy 看源地址",
     "why": "是镜像站"
    },
    {
     "t": "常见坑",
     "where": "改了源不 update",
     "why": "装的还是旧版本"
    }
   ],
   "terms": [
    {
     "cn": "软件源",
     "en": "apt source",
     "what": "下载地址列表。",
     "use": "换镜像"
    },
    {
     "cn": "刷新索引",
     "en": "apt update",
     "what": "更新包列表。",
     "use": "换源后必做"
    },
    {
     "cn": "升级",
     "en": "apt upgrade",
     "what": "升级已装软件。",
     "use": "另一个动作"
    }
   ],
   "topic": "软件安装",
   "topicKey": "linux05"
  },
  {
   "id": "lx05-02",
   "group": "linux05",
   "lv": 2,
   "type": "fill",
   "title": "装 tree 并看两层",
   "task": "安装 tree，然后只看家目录两层结构，写出两条命令。",
   "answer": [
    "sudo apt install -y tree; tree -l 2 ~",
    "apt install tree; tree -L 2 ~"
   ],
   "explain": "apt install 装包，tree -L 2 限制深度。",
   "hintTip": "答案：`sudo apt install tree` 然后 `tree -L 2 ~`。",
   "hints": [
    {
     "t": "安装",
     "where": "sudo apt install tree",
     "why": "需要管理员权限"
    },
    {
     "t": "限制深度",
     "where": "-L 2",
     "why": "只看两层"
    },
    {
     "t": "只看目录",
     "where": "-d",
     "why": "不显示文件"
    },
    {
     "t": "怎么自查",
     "where": "能画出目录树",
     "why": "层级符合预期"
    },
    {
     "t": "常见坑",
     "where": "大小写",
     "why": "是 -L 不是 -l（-l 是软链接跟随）"
    }
   ],
   "terms": [
    {
     "cn": "安装",
     "en": "apt install",
     "what": "装软件包。",
     "use": "tree"
    },
    {
     "cn": "目录树",
     "en": "tree",
     "what": "树形显示目录。",
     "use": "看结构"
    },
    {
     "cn": "深度",
     "en": "-L 2",
     "what": "限制两层。",
     "use": "避免刷屏"
    }
   ],
   "topic": "软件安装",
   "topicKey": "linux05"
  },
  {
   "id": "lx05-03",
   "group": "linux05",
   "lv": 3,
   "type": "choice",
   "title": "htop 和 top 的区别",
   "task": "htop 相比 top 最明显的优势是？",
   "options": [
    "可以鼠标点击、彩色显示、直接杀进程，界面更友好",
    "占用内存更小",
    "只能 root 用",
    "不需要安装"
   ],
   "correct": 0,
   "explain": "top 是系统自带的基础版；htop 更直观，能滚动、搜索、按 F9 杀进程。",
   "hints": [
    {
     "t": "top 的特点",
     "where": "自带、纯文本",
     "why": "够用但不好用"
    },
    {
     "t": "htop 加了什么",
     "where": "颜色、鼠标、快捷键",
     "why": "交互更好"
    },
    {
     "t": "都能做什么",
     "where": "看 CPU/内存、杀进程",
     "why": "功能重合"
    },
    {
     "t": "怎么自查",
     "where": "htop 里按 F9 能选信号杀进程",
     "why": "top 里要记快捷键"
    },
    {
     "t": "常见坑",
     "where": "以为 htop 一定装了",
     "why": "需要 apt install htop"
    }
   ],
   "terms": [
    {
     "cn": "进程查看",
     "en": "top",
     "what": "系统自带。",
     "use": "基础版"
    },
    {
     "cn": "增强版",
     "en": "htop",
     "what": "更友好的界面。",
     "use": "日常看"
    },
    {
     "cn": "杀进程",
     "en": "F9",
     "what": "htop 里选信号。",
     "use": "结束程序"
    }
   ],
   "topic": "软件安装",
   "topicKey": "linux05"
  },
  {
   "id": "lx05-04",
   "group": "linux05",
   "lv": 2,
   "type": "fill",
   "title": "看包详情",
   "task": "查看 nginx 这个包的详细信息（版本、大小、描述），命令怎么写？",
   "answer": [
    "apt show nginx"
   ],
   "explain": "apt show 会列出包的信息和依赖。",
   "hintTip": "答案是 `apt show nginx`。",
   "hints": [
    {
     "t": "命令",
     "where": "apt show 包名",
     "why": "显示详情"
    },
    {
     "t": "看什么",
     "where": "Version、Size、Description",
     "why": "版本和大小"
    },
    {
     "t": "已装的看什么",
     "where": "dpkg -l | grep nginx",
     "why": "本地已安装"
    },
    {
     "t": "怎么自查",
     "where": "能看到版本号和描述",
     "why": "信息完整"
    },
    {
     "t": "常见坑",
     "where": "包名写错",
     "why": "会提示 Unable to locate package"
    }
   ],
   "terms": [
    {
     "cn": "包信息",
     "en": "apt show",
     "what": "查看详情。",
     "use": "装前确认"
    },
    {
     "cn": "已安装",
     "en": "dpkg -l",
     "what": "本地包列表。",
     "use": "确认装了没"
    },
    {
     "cn": "搜索",
     "en": "apt search",
     "what": "按关键词找包。",
     "use": "不知道名字时"
    }
   ],
   "topic": "软件安装",
   "topicKey": "linux05"
  },
  {
   "id": "lx05-05",
   "group": "linux05",
   "lv": 3,
   "type": "fill",
   "title": "卸载并清理",
   "task": "卸载 tree，并清理不再需要的依赖，写出两条命令。",
   "answer": [
    "sudo apt remove -y tree; sudo apt autoremove -y"
   ],
   "explain": "remove 卸载，autoremove 清理孤立的依赖。",
   "hintTip": "答案：`sudo apt remove tree`、`sudo apt autoremove`。",
   "hints": [
    {
     "t": "卸载",
     "where": "apt remove 包名",
     "why": "保留配置文件"
    },
    {
     "t": "彻底卸载",
     "where": "apt purge 包名",
     "why": "连配置一起删"
    },
    {
     "t": "清理依赖",
     "where": "apt autoremove",
     "why": "删掉没人用的依赖"
    },
    {
     "t": "怎么自查",
     "where": "tree 命令不存在了",
     "why": "which tree 无输出"
    },
    {
     "t": "常见坑",
     "where": "直接 autoremove",
     "why": "确认它列出的包你都不需要"
    }
   ],
   "terms": [
    {
     "cn": "卸载",
     "en": "apt remove",
     "what": "删除软件包。",
     "use": "tree"
    },
    {
     "cn": "清理",
     "en": "apt autoremove",
     "what": "删除孤立依赖。",
     "use": "省空间"
    },
    {
     "cn": "彻底删",
     "en": "apt purge",
     "what": "连配置删。",
     "use": "重装前"
    }
   ],
   "topic": "软件安装",
   "topicKey": "linux05"
  },
  {
   "id": "lx06-01",
   "group": "linux06",
   "lv": 2,
   "type": "fill",
   "title": "找自己的 shell",
   "task": "找到自己的 bash 进程，命令怎么写？",
   "answer": [
    "ps aux | grep bash"
   ],
   "explain": "ps aux 列出全部，grep 过滤。",
   "hintTip": "答案是 `ps aux | grep bash`。",
   "hints": [
    {
     "t": "列表",
     "where": "ps aux",
     "why": "所有进程"
    },
    {
     "t": "过滤",
     "where": "grep bash",
     "why": "只看 bash"
    },
    {
     "t": "排除自身",
     "where": "grep -v grep",
     "why": "去掉 grep 行"
    },
    {
     "t": "怎么自查",
     "where": "看到自己的 shell 和 PID",
     "why": "PID 能对上"
    },
    {
     "t": "常见坑",
     "where": "只看名字",
     "why": "容易混进别的 bash"
    }
   ],
   "terms": [
    {
     "cn": "进程",
     "en": "ps aux",
     "what": "列进程。",
     "use": "查找"
    },
    {
     "cn": "过滤",
     "en": "grep",
     "what": "筛选。",
     "use": "bash"
    },
    {
     "cn": "PID",
     "en": "进程号",
     "what": "唯一编号。",
     "use": "操作目标"
    }
   ],
   "topic": "进程与服务",
   "topicKey": "linux06"
  },
  {
   "id": "lx06-02",
   "group": "linux06",
   "lv": 3,
   "type": "choice",
   "title": "htop 按 CPU 排序找元凶",
   "task": "在 htop 里按 CPU 占用排序，应该按哪个键？",
   "options": [
    "F6 选 PERCENT_CPU（或 P）",
    "F1",
    "F10",
    "F2"
   ],
   "correct": 0,
   "explain": "F6 打开排序菜单，选 CPU%；也可以直接按 P 快速按 CPU 排。",
   "hints": [
    {
     "t": "排序菜单",
     "where": "F6",
     "why": "选排序字段"
    },
    {
     "t": "快捷方式",
     "where": "P 键",
     "why": "直接按 CPU 排"
    },
    {
     "t": "看结果",
     "where": "第一行就是最占 CPU 的",
     "why": "重点看它"
    },
    {
     "t": "怎么自查",
     "where": "CPU% 从高到低",
     "why": "顺序正确"
    },
    {
     "t": "常见坑",
     "where": "按内存排序当成 CPU",
     "why": "字段不同"
    }
   ],
   "terms": [
    {
     "cn": "排序",
     "en": "F6",
     "what": "选排序字段。",
     "use": "CPU%"
    },
    {
     "cn": "CPU 排序",
     "en": "P",
     "what": "按 CPU 占用排。",
     "use": "找元凶"
    },
    {
     "cn": "进程名",
     "en": "COMMAND",
     "what": "哪个程序。",
     "use": "定位"
    }
   ],
   "topic": "进程与服务",
   "topicKey": "linux06"
  },
  {
   "id": "lx06-03",
   "group": "linux06",
   "lv": 3,
   "type": "fill",
   "title": "起一个后台进程再杀",
   "task": "起一个 sleep 1000 的后台进程，然后杀掉它，写出两条命令。",
   "answer": [
    "sleep 1000 &",
    "kill %1",
    "kill 进程号"
   ],
   "explain": "& 放到后台；kill 用 PID 或 jobs 编号。",
   "hintTip": "答案：`sleep 1000 &`，然后 `kill %1`（或 kill PID）。",
   "hints": [
    {
     "t": "后台",
     "where": "命令 &",
     "why": "放后台运行"
    },
    {
     "t": "查编号",
     "where": "jobs",
     "why": "显示 [1] 之类"
    },
    {
     "t": "杀掉",
     "where": "kill %1 或 kill PID",
     "why": "两种都行"
    },
    {
     "t": "怎么自查",
     "where": "jobs 里没有该任务了",
     "why": "ps 也查不到"
    },
    {
     "t": "常见坑",
     "where": "kill 写错编号",
     "why": "先 jobs 确认"
    }
   ],
   "terms": [
    {
     "cn": "后台运行",
     "en": "&",
     "what": "放后台。",
     "use": "sleep"
    },
    {
     "cn": "任务编号",
     "en": "%1",
     "what": "jobs 里的编号。",
     "use": "kill %1"
    },
    {
     "cn": "结束进程",
     "en": "kill",
     "what": "发信号。",
     "use": "终止"
    }
   ],
   "topic": "进程与服务",
   "topicKey": "linux06"
  },
  {
   "id": "lx06-04",
   "group": "linux06",
   "lv": 4,
   "type": "choice",
   "title": "开机自启的服务",
   "task": "写一个自己的 systemd service 让程序开机自启，最关键的两步是？",
   "options": [
    "写 .service 文件放进 /etc/systemd/system/，然后 systemctl enable --now 服务名",
    "把程序加到 crontab",
    "在 .bashrc 里启动",
    "开机手动运行"
   ],
   "correct": 0,
   "explain": "systemd 服务要描述文件 + enable；enable 才会开机启动，--now 顺便立刻启动。",
   "hints": [
    {
     "t": "写文件",
     "where": "/etc/systemd/system/xxx.service",
     "why": "描述怎么启动"
    },
    {
     "t": "重载",
     "where": "systemctl daemon-reload",
     "why": "改完要重载"
    },
    {
     "t": "启用",
     "where": "systemctl enable --now xxx",
     "why": "开机自启 + 立即启动"
    },
    {
     "t": "怎么自查",
     "where": "systemctl status xxx 显示 active",
     "why": "重启后还在"
    },
    {
     "t": "常见坑",
     "where": "只 start 不 enable",
     "why": "重启就没了"
    }
   ],
   "terms": [
    {
     "cn": "服务文件",
     "en": ".service",
     "what": "描述服务怎么跑。",
     "use": "systemd"
    },
    {
     "cn": "开机自启",
     "en": "enable",
     "what": "设置开机启动。",
     "use": "常驻服务"
    },
    {
     "cn": "状态",
     "en": "status",
     "what": "看运行情况。",
     "use": "排错"
    }
   ],
   "topic": "进程与服务",
   "topicKey": "linux06"
  },
  {
   "id": "lx06-05",
   "group": "linux06",
   "lv": 4,
   "type": "fill",
   "title": "看实时日志",
   "task": "实时查看某个 systemd 服务的日志，命令怎么写？",
   "answer": [
    "journalctl -u 服务名 -f"
   ],
   "explain": "-u 指定服务，-f 跟随输出。",
   "hintTip": "答案是 `journalctl -u 服务名 -f`。",
   "hints": [
    {
     "t": "journalctl",
     "where": "看 systemd 日志",
     "why": "统一日志"
    },
    {
     "t": "指定服务",
     "where": "-u 服务名",
     "why": "只看它"
    },
    {
     "t": "实时",
     "where": "-f",
     "why": "像 tail -f"
    },
    {
     "t": "怎么自查",
     "where": "有新日志会不断滚动",
     "why": "Ctrl+C 退出"
    },
    {
     "t": "常见坑",
     "where": "不带 -u",
     "why": "会刷全系统日志"
    }
   ],
   "terms": [
    {
     "cn": "日志",
     "en": "journalctl",
     "what": "systemd 日志工具。",
     "use": "排错"
    },
    {
     "cn": "按服务",
     "en": "-u",
     "what": "只看某个服务。",
     "use": "精准"
    },
    {
     "cn": "跟随",
     "en": "-f",
     "what": "实时输出。",
     "use": "盯着看"
    }
   ],
   "topic": "进程与服务",
   "topicKey": "linux06"
  },
  {
   "id": "lx07-01",
   "group": "linux07",
   "lv": 1,
   "type": "fill",
   "title": "看自己的 IP",
   "task": "查看本机网卡和 IP，命令是什么？",
   "answer": [
    "ip addr",
    "ip a"
   ],
   "explain": "ip addr 列出所有网卡和地址。",
   "hintTip": "答案是 `ip addr`。",
   "hints": [
    {
     "t": "命令",
     "where": "ip addr",
     "why": "新版工具"
    },
    {
     "t": "简写",
     "where": "ip a",
     "why": "常用"
    },
    {
     "t": "看哪行",
     "where": "inet 后面是 IPv4",
     "why": "lo 是回环"
    },
    {
     "t": "怎么自查",
     "where": "能看到 eth0/wlan0 的地址",
     "why": "不是只有 127.0.0.1"
    },
    {
     "t": "常见坑",
     "where": "用老命令 ifconfig",
     "why": "有些系统没装"
    }
   ],
   "terms": [
    {
     "cn": "网卡信息",
     "en": "ip addr",
     "what": "列网卡和 IP。",
     "use": "查地址"
    },
    {
     "cn": "inet",
     "en": "地址行",
     "what": "IPv4 地址。",
     "use": "定位"
    },
    {
     "cn": "回环",
     "en": "lo",
     "what": "127.0.0.1。",
     "use": "本机测试"
    }
   ],
   "topic": "网络实践",
   "topicKey": "linux07"
  },
  {
   "id": "lx07-02",
   "group": "linux07",
   "lv": 3,
   "type": "fill",
   "title": "起临时网页服务",
   "task": "用 Python 起一个 8000 端口的静态服务，再用 ss 看这个端口，写出两条命令。",
   "answer": [
    "python3 -m http.server 8000 &",
    "ss -lntp | grep 8000"
   ],
   "explain": "http.server 内置就能起服务；ss -lntp 看监听端口。",
   "hintTip": "答案：`python3 -m http.server 8000 &`，然后 `ss -lntp | grep 8000`。",
   "hints": [
    {
     "t": "起服务",
     "where": "python3 -m http.server 8000",
     "why": "当前目录当网站根"
    },
    {
     "t": "后台",
     "where": "命令末尾加 &",
     "why": "不阻塞终端"
    },
    {
     "t": "看端口",
     "where": "ss -lntp",
     "why": "监听状态"
    },
    {
     "t": "怎么自查",
     "where": "浏览器访问 localhost:8000 能打开",
     "why": "ss 里能看到 8000"
    },
    {
     "t": "常见坑",
     "where": "端口被占用",
     "why": "换端口或先杀掉占用者"
    }
   ],
   "terms": [
    {
     "cn": "临时服务",
     "en": "http.server",
     "what": "Python 内置静态服务器。",
     "use": "分享文件"
    },
    {
     "cn": "监听端口",
     "en": "ss -lntp",
     "what": "看谁在听。",
     "use": "验证"
    },
    {
     "cn": "后台",
     "en": "&",
     "what": "放后台。",
     "use": "继续用终端"
    }
   ],
   "topic": "网络实践",
   "topicKey": "linux07"
  },
  {
   "id": "lx07-03",
   "group": "linux07",
   "lv": 4,
   "type": "fill",
   "title": "SSH 免密",
   "task": "给自己配 SSH 免密（本机测试），写出两个关键命令。",
   "answer": [
    "ssh-keygen -t rsa",
    "ssh-copy-id localhost",
    "ssh-keygen; ssh-copy-id 用户@主机"
   ],
   "explain": "先生成密钥，再把公钥拷到目标机的 authorized_keys。",
   "hintTip": "答案：`ssh-keygen -t rsa`，然后 `ssh-copy-id localhost`。",
   "hints": [
    {
     "t": "生成密钥",
     "where": "ssh-keygen -t rsa",
     "why": "一路回车即可"
    },
    {
     "t": "拷贝公钥",
     "where": "ssh-copy-id 目标",
     "why": "自动写入对方 authorized_keys"
    },
    {
     "t": "验证",
     "where": "ssh localhost 不再问密码",
     "why": "成功标志"
    },
    {
     "t": "怎么自查",
     "where": "~/.ssh/ 下有 id_rsa 和 id_rsa.pub",
     "why": "两个文件"
    },
    {
     "t": "常见坑",
     "where": "权限太开放",
     "why": ".ssh 要 700，私钥 600"
    }
   ],
   "terms": [
    {
     "cn": "生成密钥",
     "en": "ssh-keygen",
     "what": "创建公私钥。",
     "use": "免密基础"
    },
    {
     "cn": "拷贝公钥",
     "en": "ssh-copy-id",
     "what": "写入目标机。",
     "use": "免密"
    },
    {
     "cn": "权限",
     "en": "600",
     "what": "私钥权限。",
     "use": "安全要求"
    }
   ],
   "topic": "网络实践",
   "topicKey": "linux07"
  },
  {
   "id": "lx07-04",
   "group": "linux07",
   "lv": 4,
   "type": "fill",
   "title": "传文件到虚拟机",
   "task": "用 scp 把本地 a.txt 传到虚拟机的家目录，命令怎么写？",
   "answer": [
    "scp a.txt kali@192.168.56.10:~/",
    "scp a.txt 用户@主机:~/"
   ],
   "explain": "scp 源 目标：目标写成 用户@主机:路径。",
   "hintTip": "答案是 `scp a.txt kali@192.168.56.10:~/`。",
   "hints": [
    {
     "t": "语法",
     "where": "scp 源 用户@主机:路径",
     "why": "冒号分隔主机和路径"
    },
    {
     "t": "反向",
     "where": "从远程拉回",
     "why": "scp 用户@主机:文件 ."
    },
    {
     "t": "目录要 -r",
     "where": "scp -r 目录 目标",
     "why": "递归"
    },
    {
     "t": "怎么自查",
     "where": "目标机上 ls 能看到文件",
     "why": "大小一致"
    },
    {
     "t": "常见坑",
     "where": "主机不可达",
     "why": "先 ping 通再传"
    }
   ],
   "terms": [
    {
     "cn": "传文件",
     "en": "scp",
     "what": "安全复制。",
     "use": "跨机器"
    },
    {
     "cn": "用户主机",
     "en": "user@host",
     "what": "目标地址。",
     "use": "kali@ip"
    },
    {
     "cn": "递归",
     "en": "-r",
     "what": "传目录。",
     "use": "整个文件夹"
    }
   ],
   "topic": "网络实践",
   "topicKey": "linux07"
  },
  {
   "id": "lx07-05",
   "group": "linux07",
   "lv": 4,
   "type": "choice",
   "title": "放行 80 端口",
   "task": "用 ufw 放行 80 端口并从 Windows 浏览器访问，关键两步是？",
   "options": [
    "sudo ufw allow 80/tcp，然后确认 ufw status 显示放行",
    "直接关掉防火墙",
    "改 hosts 文件",
    "重启网卡"
   ],
   "correct": 0,
   "explain": "ufw allow 80/tcp 放行，status 确认生效；别用 disable 图省事。",
   "hints": [
    {
     "t": "放行",
     "where": "sudo ufw allow 80/tcp",
     "why": "指定端口和协议"
    },
    {
     "t": "确认",
     "where": "sudo ufw status",
     "why": "看到的规则"
    },
    {
     "t": "验证",
     "where": "Windows 浏览器访问虚拟机 IP",
     "why": "能打开页面"
    },
    {
     "t": "怎么自查",
     "where": "status 里有 80/tcp ALLOW",
     "why": "规则生效"
    },
    {
     "t": "常见坑",
     "where": "用 ufw disable",
     "why": "等于关掉防护"
    }
   ],
   "terms": [
    {
     "cn": "防火墙",
     "en": "ufw",
     "what": "Ubuntu 简易防火墙。",
     "use": "放行端口"
    },
    {
     "cn": "放行",
     "en": "allow 80/tcp",
     "what": "允许该端口。",
     "use": "开网页"
    },
    {
     "cn": "查看规则",
     "en": "ufw status",
     "what": "当前规则。",
     "use": "确认"
    }
   ],
   "topic": "网络实践",
   "topicKey": "linux07"
  },
  {
   "id": "lx-proj",
   "group": "linux07",
   "lv": 5,
   "type": "choice",
   "title": "项目题：搭一个自己的「家庭文件站」",
   "task": "要在虚拟机里搭一个局域网可访问的文件站：能看文件列表、能看日志、开机自启。下面哪个方案最完整？",
   "options": [
    "写一个 systemd 服务跑 python3 -m http.server（或 nginx），放行端口，重启验证自启，把访问日志重定向到文件并用 journalctl 查看",
    "每次手动 python3 -m http.server",
    "把文件拷到 Windows 桌面",
    "用 U 盘传"
   ],
   "correct": 0,
   "explain": "完整方案要覆盖：服务化（systemd）、权限（端口放行）、持久化（开机自启）、可观测（日志）。",
   "hints": [
    {
     "t": "先能访问",
     "where": "起服务 + 放行端口",
     "why": "局域网内能打开"
    },
    {
     "t": "再能持久",
     "where": "写 systemd 服务并 enable",
     "why": "重启后还在"
    },
    {
     "t": "还要能查问题",
     "where": "日志重定向或 journalctl",
     "why": "出问题能定位"
    },
    {
     "t": "安全",
     "where": "只在内网、别映射公网",
     "why": "家里用够了"
    },
    {
     "t": "怎么自查",
     "where": "重启虚拟机后直接能访问",
     "why": "不需要手动操作"
    }
   ],
   "terms": [
    {
     "cn": "服务化",
     "en": "systemd",
     "what": "让程序作为服务运行。",
     "use": "开机自启"
    },
    {
     "cn": "端口放行",
     "en": "ufw allow",
     "what": "防火墙允许访问。",
     "use": "80"
    },
    {
     "cn": "日志",
     "en": "journalctl",
     "what": "查看服务日志。",
     "use": "排错"
    },
    {
     "cn": "静态服务",
     "en": "http.server",
     "what": "把目录当网站。",
     "use": "共享文件"
    }
   ],
   "steps": [
    "在虚拟机里选一个目录，起 http.server（或装 nginx）",
    "写 xxx.service 文件，ExecStart 指向你的启动命令",
    "systemctl daemon-reload + enable --now",
    "ufw allow 端口，并从宿主机浏览器访问验证",
    "重启虚拟机，确认服务自动起来",
    "把日志写到文件或确认 journalctl 能查到"
   ],
   "topic": "网络实践",
   "topicKey": "linux07"
  }
 ]
};
