window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['git'] = {
 "title": "Git 版本控制",
 "sub": "课程 24 题 + 20 题基础 + 1 道项目题",
 "items": [
  {
   "id": "git-01",
   "lv": 1,
   "type": "fill",
   "title": "初始化仓库",
   "task": "在一个新文件夹里创建 Git 仓库，命令是什么？",
   "answer": [
    "git init"
   ],
   "explain": "git init 会在当前目录生成 .git 隐藏文件夹，从此这个目录被 Git 管理。",
   "hintTip": "答案是 `git init`。",
   "hints": [
    {
     "t": "第 1 层 · 一条命令",
     "where": "git init",
     "why": "init = initialize，初始化仓库。"
    },
    {
     "t": "第 2 层 · 生成了什么",
     "where": "一个 .git 隐藏目录",
     "why": "所有版本记录都在里面，删了就等于删了历史。"
    },
    {
     "t": "第 3 层 · 检查",
     "where": "git status",
     "why": "能看到「当前分支 main」就说明初始化成功。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "运行后 ls -a 看有没有 .git",
     "why": "看到 .git 目录说明初始化成功；再 git status 应提示「在 main 分支上」。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别在家目录初始化",
     "why": "在 C:\\Users\\你 里 init 会把整个用户目录纳入版本控制，之后每台机器都很卡；一定先进项目文件夹。"
    }
   ],
   "terms": [
    {
     "cn": "仓库",
     "en": "repository",
     "what": "被 Git 管理的目录。",
     "use": "git init 创建"
    },
    {
     "cn": ".git 目录",
     "en": ".git",
     "what": "存放所有历史记录。",
     "use": "别手动改"
    },
    {
     "cn": "状态",
     "en": "git status",
     "what": "看当前有哪些改动。",
     "use": "最常用命令"
    }
   ],
   "topic": "基础操作",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "git-02",
   "lv": 1,
   "type": "fill",
   "title": "看当前状态",
   "task": "想知道哪些文件改了但还没提交，用什么命令？",
   "answer": [
    "git status"
   ],
   "explain": "git status 显示工作区和暂存区的差异，是使用频率最高的命令。",
   "hintTip": "答案是 `git status`。",
   "hints": [
    {
     "t": "第 1 层 · 最常用",
     "where": "git status",
     "why": "它告诉你「现在是什么情况」。"
    },
    {
     "t": "第 2 层 · 看什么",
     "where": "已修改 / 已暂存 / 未跟踪",
     "why": "红色是未暂存，绿色是已暂存。"
    },
    {
     "t": "第 3 层 · 简短版",
     "where": "git status -s",
     "why": "一行一个文件，适合习惯命令行的人。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "改一个文件再看一次",
     "why": "改动前显示「无文件要提交」，改动后出现 modified；说明 status 真的在反映状态。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "红绿颜色的含义",
     "why": "红色是「还没 add」，绿色是「已暂存待提交」；分不清就会以为 add 没用。"
    }
   ],
   "terms": [
    {
     "cn": "状态查看",
     "en": "git status",
     "what": "显示改动和暂存情况。",
     "use": "提交前必看"
    },
    {
     "cn": "未跟踪",
     "en": "untracked",
     "what": "新文件还没被 Git 记录。",
     "use": "需要 git add"
    },
    {
     "cn": "暂存区",
     "en": "staging",
     "what": "准备提交的内容。",
     "use": "git add 进去"
    }
   ],
   "topic": "基础操作",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "git-03",
   "lv": 1,
   "type": "fill",
   "title": "把文件加进暂存区",
   "task": "把 index.html 加进暂存区，命令是什么？",
   "answer": [
    "git add index.html",
    "git add ."
   ],
   "explain": "git add 把改动放进暂存区；git add . 是加所有改动。",
   "hintTip": "答案是 `git add index.html`（或 git add .）。",
   "hints": [
    {
     "t": "第 1 层 · add 是「挑选」",
     "where": "git add 文件名",
     "why": "告诉 Git：这些改动我要提交。"
    },
    {
     "t": "第 2 层 · 全部加入",
     "where": "git add .",
     "why": "点表示当前目录下的所有改动。"
    },
    {
     "t": "第 3 层 · 为什么要暂存",
     "where": "可以只提交一部分改动",
     "why": "暂存区让你「分次提交」，历史更清楚。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "add 完再看 status",
     "why": "文件名应从红色变绿色；没变色说明路径写错（注意相对当前目录）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "git add . 会带上不该提交的",
     "why": "node_modules、.env 会被一起加进去；先配好 .gitignore 再 add .。"
    }
   ],
   "terms": [
    {
     "cn": "暂存",
     "en": "git add",
     "what": "把改动放进暂存区。",
     "use": "提交之前"
    },
    {
     "cn": "全部加入",
     "en": "git add .",
     "what": "加当前目录所有改动。",
     "use": "图省事"
    },
    {
     "cn": "工作区",
     "en": "working tree",
     "what": "你正在编辑的文件。",
     "use": "改动发生的地方"
    }
   ],
   "topic": "基础操作",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "git-04",
   "lv": 1,
   "type": "fill",
   "title": "提交",
   "task": "把暂存区的内容提交，说明写「初始化项目」，命令怎么写？",
   "answer": [
    "git commit -m \"初始化项目\"",
    "git commit -m '初始化项目'"
   ],
   "explain": "git commit -m 后面跟提交说明；不写 -m 会打开编辑器让你写长说明。",
   "hintTip": "答案是 `git commit -m \"初始化项目\"`。",
   "hints": [
    {
     "t": "第 1 层 · commit",
     "where": "git commit",
     "why": "把暂存区的内容存成一个版本。"
    },
    {
     "t": "第 2 层 · -m",
     "where": "-m 后面跟说明文字",
     "why": "m = message，一句话描述这次改了什么。"
    },
    {
     "t": "第 3 层 · 说明怎么写",
     "where": "「做了什么」而不是「改了哪个文件」",
     "why": "好说明让人一眼看懂历史。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "commit 后用 git log 看",
     "why": "应出现一条带「初始化项目」说明的记录和 commit 号。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "没 add 就 commit",
     "why": "提示「nothing added to commit」；先 git add，再 commit。"
    }
   ],
   "terms": [
    {
     "cn": "提交",
     "en": "commit",
     "what": "生成一个版本快照。",
     "use": "记下改动"
    },
    {
     "cn": "提交说明",
     "en": "-m",
     "what": "一句话描述改动。",
     "use": "写清楚为什么改"
    },
    {
     "cn": "版本号",
     "en": "commit hash",
     "what": "每次提交的唯一 ID。",
     "use": "回滚时用"
    }
   ],
   "topic": "基础操作",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "git-05",
   "lv": 1,
   "type": "fill",
   "title": "看提交历史",
   "task": "查看之前提交过哪些版本，用什么命令？",
   "answer": [
    "git log",
    "git log --oneline"
   ],
   "explain": "git log 显示完整历史；--oneline 每行一个，更直观。",
   "hintTip": "答案是 `git log`。",
   "hints": [
    {
     "t": "第 1 层 · log",
     "where": "git log",
     "why": "列出所有提交记录。"
    },
    {
     "t": "第 2 层 · 太长了",
     "where": "git log --oneline",
     "why": "一行一个提交，适合快速浏览。"
    },
    {
     "t": "第 3 层 · 按 q 退出",
     "where": "进入分页视图后按 q",
     "why": "不然会卡住在末尾。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看提交条数和时间",
     "why": "条数应和你提交次数一致；只有一条说明之前没提交成功。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "卡在分页里出不来",
     "why": "git log 用分页器，按 q 退出；按 Ctrl+C 也行，但不太优雅。"
    }
   ],
   "terms": [
    {
     "cn": "历史",
     "en": "git log",
     "what": "查看提交记录。",
     "use": "回溯改动"
    },
    {
     "cn": "单行模式",
     "en": "--oneline",
     "what": "每个提交一行。",
     "use": "快速浏览"
    },
    {
     "cn": "分页",
     "en": "less",
     "what": "git log 用分页显示。",
     "use": "按 q 退出"
    }
   ],
   "topic": "基础操作",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "git-06",
   "lv": 2,
   "type": "fill",
   "title": "看改了什么",
   "task": "想知道某个文件这次具体改了哪几行，用什么命令？",
   "answer": [
    "git diff",
    "git diff index.html"
   ],
   "explain": "git diff 显示工作区与上次提交的差异；加文件名只看那个文件。",
   "hintTip": "答案是 `git diff`。",
   "hints": [
    {
     "t": "第 1 层 · diff",
     "where": "git diff",
     "why": "diff = difference，显示差异。"
    },
    {
     "t": "第 2 层 · 看某个文件",
     "where": "git diff 文件名",
     "why": "改了很多文件时更聚焦。"
    },
    {
     "t": "第 3 层 · 已暂存的",
     "where": "git diff --staged",
     "why": "看已经 add 进去的改动。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "读 diff 的加减号",
     "why": "+ 是你新增的行，- 是删掉的行；看懂这两类符号就够日常用了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "add 之后 diff 变空",
     "why": "git diff 只看未暂存的改动；已经 add 的要用 git diff --staged。"
    }
   ],
   "terms": [
    {
     "cn": "差异",
     "en": "git diff",
     "what": "显示改了哪些行。",
     "use": "提交前自查"
    },
    {
     "cn": "加号减号",
     "en": "+ / -",
     "what": "+ 是新增，- 是删除。",
     "use": "读 diff"
    },
    {
     "cn": "已暂存差异",
     "en": "--staged",
     "what": "看暂存区里的改动。",
     "use": "提交前确认"
    }
   ],
   "topic": "对比与撤销",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "git-07",
   "lv": 2,
   "type": "fill",
   "title": "撤销工作区改动",
   "task": "刚改乱了 index.html，想恢复到上次提交的样子，命令是什么？",
   "answer": [
    "git checkout -- index.html",
    "git restore index.html"
   ],
   "explain": "git restore 是新写法；checkout 是老写法，两者效果一样——丢弃未提交的改动。",
   "hintTip": "答案是 `git restore index.html`。",
   "hints": [
    {
     "t": "第 1 层 · 两种写法",
     "where": "git restore 文件 / git checkout -- 文件",
     "why": "新版 Git 推荐 restore。"
    },
    {
     "t": "第 2 层 · 危险提示",
     "where": "会丢掉未提交的改动",
     "why": "这个操作不可撤销，先确认真的不要了。"
    },
    {
     "t": "第 3 层 · 只想撤销暂存",
     "where": "git restore --staged 文件",
     "why": "把文件从暂存区拿出来，改动还留着。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "restore 后再看文件",
     "why": "文件应回到上次提交的样子；如果改动还在，说明路径写错或没保存过。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "这个操作不可撤销",
     "why": "未提交的改动一旦 restore 就找不回来（除非编辑器有本地历史）；动手前先想清楚。"
    }
   ],
   "terms": [
    {
     "cn": "撤销改动",
     "en": "git restore",
     "what": "丢弃工作区未提交的修改。",
     "use": "改乱了回退"
    },
    {
     "cn": "老写法",
     "en": "git checkout --",
     "what": "同样效果。",
     "use": "旧教程常见"
    },
    {
     "cn": "取消暂存",
     "en": "--staged",
     "what": "从暂存区撤回。",
     "use": "add 错了"
    }
   ],
   "topic": "对比与撤销",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "git-08",
   "lv": 2,
   "type": "choice",
   "title": "git pull 和 git fetch 的区别",
   "task": "git pull 和 git fetch 有什么区别？",
   "options": [
    "fetch 只下载远端更新，pull 会下载并合并到当前分支",
    "两者完全一样",
    "pull 只下载不合并",
    "fetch 会删除本地改动"
   ],
   "correct": 0,
   "explain": "pull = fetch + merge。想先看看再决定要不要合并，就用 fetch。",
   "hints": [
    {
     "t": "第 1 层 · 拆开看",
     "where": "pull = fetch + merge",
     "why": "pull 会直接改你的工作区。"
    },
    {
     "t": "第 2 层 · 什么时候用 fetch",
     "where": "想先看远端改了什么",
     "why": "fetch 不动你的代码，安全。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "团队协作里先 fetch 再决定，更稳。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看工作区有没有变化",
     "why": "fetch 之后代码文件不变（只更新了远端信息），pull 之后文件会变——这就是最直观的区别。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "本地有未提交改动时 pull",
     "why": "可能冲突或被拒绝；先 commit 或 stash，再 pull。"
    }
   ],
   "terms": [
    {
     "cn": "拉取",
     "en": "git fetch",
     "what": "只同步远端信息。",
     "use": "先看看"
    },
    {
     "cn": "拉取并合并",
     "en": "git pull",
     "what": "下载 + 合并。",
     "use": "日常更新"
    },
    {
     "cn": "合并",
     "en": "merge",
     "what": "把两条历史合到一起。",
     "use": "pull 的第二步"
    }
   ],
   "topic": "远程与克隆",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "git-09",
   "lv": 2,
   "type": "choice",
   "title": "分支有什么用",
   "task": "为什么开发新功能时要新建分支？",
   "options": [
    "在独立线上开发，不影响主分支的稳定版本",
    "让代码跑得更快",
    "必须建分支才能提交",
    "分支会自动测试"
   ],
   "correct": 0,
   "explain": "分支让多件事并行：主分支保持可发布，新功能在分支上做，做完再合并。",
   "hints": [
    {
     "t": "第 1 层 · 并行",
     "where": "一个分支一件事",
     "why": "互不干扰，出问题只影响那条线。"
    },
    {
     "t": "第 2 层 · 主分支",
     "where": "main 保持能用",
     "why": "随时能发布，不被半成品污染。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "一句记法：分支 = 平行宇宙。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看分支列表",
     "why": "git branch 能看到多条线；每条线的提交历史互不影响，合并前 main 一直是干净的。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "在 main 上直接改",
     "why": "实验性代码混进主分支，回滚很麻烦；动手前先开分支。"
    }
   ],
   "terms": [
    {
     "cn": "分支",
     "en": "branch",
     "what": "独立的开发线。",
     "use": "做新功能"
    },
    {
     "cn": "主分支",
     "en": "main / master",
     "what": "稳定可发布的分支。",
     "use": "别直接乱改"
    },
    {
     "cn": "合并",
     "en": "merge",
     "what": "把分支并回主线。",
     "use": "功能完成后"
    }
   ],
   "topic": "分支",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "git-10",
   "lv": 2,
   "type": "fill",
   "title": "建分支并切过去",
   "task": "新建一个叫 feature-login 的分支并切换过去，一条命令怎么写？",
   "answer": [
    "git checkout -b feature-login",
    "git switch -c feature-login"
   ],
   "explain": "switch -c 是新写法；checkout -b 是老写法。两者都是「创建 + 切换」。",
   "hintTip": "答案是 `git switch -c feature-login`。",
   "hints": [
    {
     "t": "第 1 层 · 创建+切换",
     "where": "-c 或 -b 表示 create",
     "why": "一条命令搞定两件事。"
    },
    {
     "t": "第 2 层 · 新旧写法",
     "where": "git switch -c / git checkout -b",
     "why": "新版推荐 switch，语义更清楚。"
    },
    {
     "t": "第 3 层 · 确认",
     "where": "git branch",
     "why": "当前分支前面会有 * 号。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看提示符或 git branch",
     "why": "当前分支前有 * 号；切换失败通常是分支名写错或工作区有冲突改动。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "只建不切",
     "why": "git branch 名字 只创建不切换；要切换得用 switch 或 checkout。"
    }
   ],
   "terms": [
    {
     "cn": "创建分支",
     "en": "switch -c",
     "what": "新建并切过去。",
     "use": "开始新功能"
    },
    {
     "cn": "老写法",
     "en": "checkout -b",
     "what": "同样效果。",
     "use": "旧教程"
    },
    {
     "cn": "查看分支",
     "en": "git branch",
     "what": "列出所有本地分支。",
     "use": "确认在哪条线"
    }
   ],
   "topic": "分支",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "git-11",
   "lv": 3,
   "type": "fill",
   "title": "合并分支",
   "task": "把 feature-login 合并到当前所在的 main 分支，命令是什么？",
   "answer": [
    "git merge feature-login"
   ],
   "explain": "先切到 main，再 git merge 分支名。合并方向是「把参数分支合进当前分支」。",
   "hintTip": "答案是 `git merge feature-login`。",
   "hints": [
    {
     "t": "第 1 层 · 先切到目标",
     "where": "git switch main",
     "why": "合并是「合进当前分支」。"
    },
    {
     "t": "第 2 层 · 再合并",
     "where": "git merge feature-login",
     "why": "参数是被合并的那条线。"
    },
    {
     "t": "第 3 层 · 冲突",
     "where": "同一行被两边改过会冲突",
     "why": "手动解决后 git add + commit。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看 main 的提交历史",
     "why": "合并后 git log 里应出现被合并分支的提交；文件内容也应对上。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "合并方向反了",
     "why": "在 feature 上 merge main 和 在 main 上 merge feature 结果不同；先切到接收方再合并。"
    }
   ],
   "terms": [
    {
     "cn": "合并",
     "en": "git merge",
     "what": "把另一条分支的改动并进来。",
     "use": "功能完成"
    },
    {
     "cn": "冲突",
     "en": "conflict",
     "what": "两边改了同一处，Git 无法自动决定。",
     "use": "手动解决"
    },
    {
     "cn": "当前分支",
     "en": "HEAD",
     "what": "你现在所在的分支。",
     "use": "merge 的方向"
    }
   ],
   "topic": "分支",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "git-12",
   "lv": 3,
   "type": "choice",
   "title": "远程仓库",
   "task": "git remote add origin <地址> 这条命令在做什么？",
   "options": [
    "给远程仓库起个别名叫 origin，方便以后用 origin 代表那个地址",
    "把代码上传到远程",
    "删除远程仓库",
    "下载远程代码"
   ],
   "correct": 0,
   "explain": "remote add 只是「登记地址 + 起别名」，真正上传要 git push。",
   "hints": [
    {
     "t": "第 1 层 · 只是登记",
     "where": "不传任何代码",
     "why": "它只是告诉 Git「origin 是哪台服务器」。"
    },
    {
     "t": "第 2 层 · origin 是什么",
     "where": "约定俗成的默认别名",
     "why": "你也可以叫别的，但大家都用 origin。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "上传用 push，下载用 clone/pull。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "git remote -v 看地址",
     "why": "能看到 origin 对应的 URL 就说明登记成功；这一步不会动任何代码。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "以为 add remote 就上传了",
     "why": "它只是记地址；真正上传要 push，下载要 clone/pull。"
    }
   ],
   "terms": [
    {
     "cn": "远程",
     "en": "remote",
     "what": "托管代码的服务器地址。",
     "use": "协作/备份"
    },
    {
     "cn": "别名",
     "en": "origin",
     "what": "远程地址的简称。",
     "use": "push origin main"
    },
    {
     "cn": "推送",
     "en": "git push",
     "what": "把本地提交传到远程。",
     "use": "发布代码"
    }
   ],
   "topic": "远程与克隆",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "git-13",
   "lv": 3,
   "type": "fill",
   "title": "推送到远程",
   "task": "把本地 main 分支的提交推送到 origin，命令怎么写？",
   "answer": [
    "git push origin main",
    "git push -u origin main",
    "git push"
   ],
   "explain": "首次推送常用 -u 记住上游分支，之后直接 git push 就行。",
   "hintTip": "答案是 `git push origin main`。",
   "hints": [
    {
     "t": "第 1 层 · push 的方向",
     "where": "git push 远程 分支",
     "why": "把本地提交送到远程。"
    },
    {
     "t": "第 2 层 · -u 的作用",
     "where": "记住上游，之后 git push 就够",
     "why": "u = upstream。"
    },
    {
     "t": "第 3 层 · 失败排查",
     "where": "权限/分支名/是否已 pull",
     "why": "被拒绝时先 pull 再 push。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "去网页上看仓库",
     "why": "push 成功后，远程仓库页面应出现你的新提交和文件。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "被 rejected",
     "why": "远程有你没有的提交：先 git pull --rebase，再 push；别直接 --force。"
    }
   ],
   "terms": [
    {
     "cn": "推送",
     "en": "git push",
     "what": "本地 → 远程。",
     "use": "发布"
    },
    {
     "cn": "上游",
     "en": "-u",
     "what": "记住默认远程和分支。",
     "use": "首次推送"
    },
    {
     "cn": "拒绝推送",
     "en": "rejected",
     "what": "远程有你没有的提交。",
     "use": "先 pull"
    }
   ],
   "topic": "远程与克隆",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "git-14",
   "lv": 3,
   "type": "fill",
   "title": "克隆仓库",
   "task": "把 https://github.com/xx/demo.git 克隆到本地，命令是什么？",
   "answer": [
    "git clone https://github.com/xx/demo.git"
   ],
   "explain": "git clone 会把整个仓库（含历史）下载下来，并自动建好 origin。",
   "hintTip": "答案是 `git clone 地址`。",
   "hints": [
    {
     "t": "第 1 层 · clone",
     "where": "git clone 地址",
     "why": "下载代码 + 历史 + 远程配置。"
    },
    {
     "t": "第 2 层 · 只下最新一次",
     "where": "git clone --depth 1 地址",
     "why": "浅克隆，速度快很多，适合只要代码不要历史。"
    },
    {
     "t": "第 3 层 · 克隆到指定目录",
     "where": "git clone 地址 目录名",
     "why": "不加就用仓库名当目录。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "进目录看 git log",
     "why": "克隆下来的仓库应有完整历史，remote 也已指向原地址。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "https 和 ssh 的选择",
     "why": "https 要输账号 token，ssh 要配密钥；公司网络常封 22 端口，ssh 可能连不上。"
    }
   ],
   "terms": [
    {
     "cn": "克隆",
     "en": "git clone",
     "what": "下载整个仓库。",
     "use": "获取项目"
    },
    {
     "cn": "浅克隆",
     "en": "--depth 1",
     "what": "只拉最新提交。",
     "use": "省时间"
    },
    {
     "cn": "目录名",
     "en": "克隆参数",
     "what": "决定放哪个文件夹。",
     "use": "自定义位置"
    }
   ],
   "topic": "远程与克隆",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "git-15",
   "lv": 3,
   "type": "choice",
   "title": ".gitignore 的作用",
   "task": "不想把 node_modules 和 .env 提交到仓库，该怎么做？",
   "options": [
    "写进 .gitignore 文件",
    "每次提交时手动跳过",
    "删掉这些文件",
    "用 git rm 删除它们"
   ],
   "correct": 0,
   "explain": ".gitignore 列出不纳入版本控制的文件/目录，Git 就不提示也不提交它们。",
   "hints": [
    {
     "t": "第 1 层 · 规则文件",
     "where": ".gitignore",
     "why": "一行一条规则，支持通配符。"
    },
    {
     "t": "第 2 层 · 已跟踪的怎么办",
     "where": "先 git rm --cached 再 ignore",
     "why": "已经在仓库里的文件，ignore 不会自动移除。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "依赖目录、密钥、编译产物都该忽略。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "git status 看还提不提示",
     "why": "被忽略的文件不再出现在未跟踪列表里，说明规则生效。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "已提交过的文件忽略不掉",
     "why": ".gitignore 只对未跟踪文件生效；已跟踪的要先 git rm --cached。"
    }
   ],
   "terms": [
    {
     "cn": "忽略规则",
     "en": ".gitignore",
     "what": "声明哪些文件不进版本控制。",
     "use": "排除依赖/密钥"
    },
    {
     "cn": "通配符",
     "en": "*.log",
     "what": "匹配一批文件。",
     "use": "忽略日志"
    },
    {
     "cn": "取消跟踪",
     "en": "git rm --cached",
     "what": "从索引里移除但保留本地文件。",
     "use": "已误提交时"
    }
   ],
   "topic": "协作规范",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "git-16",
   "lv": 4,
   "type": "fill",
   "title": "撤销一次提交但保留改动",
   "task": "想撤销最近一次提交，但保留代码改动，命令是什么？",
   "answer": [
    "git reset --soft HEAD~1",
    "git reset --soft HEAD^"
   ],
   "explain": "--soft 只移动 HEAD，改动回到暂存区；--hard 会连改动一起丢掉。",
   "hintTip": "答案是 `git reset --soft HEAD~1`。",
   "hints": [
    {
     "t": "第 1 层 · 三个模式",
     "where": "--soft / --mixed / --hard",
     "why": "越往后丢得越多。"
    },
    {
     "t": "第 2 层 · 为什么用 soft",
     "where": "提交说明写错了想重写",
     "why": "改动还在暂存区，改完再 commit。"
    },
    {
     "t": "第 3 层 · 危险",
     "where": "--hard 会丢改动",
     "why": "用之前先确认没有未保存的东西。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "reset 后看 git status",
     "why": "应显示「已暂存的改动」，说明提交被撤销、内容还在。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "--hard 会连改动一起丢",
     "why": "确认没有未保存的东西再用；误操作后只能靠 reflog 抢救。"
    }
   ],
   "terms": [
    {
     "cn": "回退",
     "en": "git reset",
     "what": "移动 HEAD 指针。",
     "use": "撤销提交"
    },
    {
     "cn": "软回退",
     "en": "--soft",
     "what": "改动保留在暂存区。",
     "use": "重写提交说明"
    },
    {
     "cn": "硬回退",
     "en": "--hard",
     "what": "连同改动一起丢弃。",
     "use": "谨慎使用"
    },
    {
     "cn": "HEAD~1",
     "en": "上一个提交",
     "what": "HEAD~2 是上两个。",
     "use": "指定回退几个"
    }
   ],
   "topic": "对比与撤销",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "git-17",
   "lv": 4,
   "type": "choice",
   "title": "merge 和 rebase 的区别",
   "task": "git merge 和 git rebase 的主要区别是？",
   "options": [
    "merge 保留分叉历史并生成合并提交，rebase 把提交接到目标分支后面，历史是一条直线",
    "rebase 更安全",
    "merge 会删除分支",
    "两者完全一样"
   ],
   "correct": 0,
   "explain": "merge 保留真实的分叉；rebase 重写提交历史，更线性但会改变 commit id，别对已推送的公共分支 rebase。",
   "hints": [
    {
     "t": "第 1 层 · 历史形状",
     "where": "merge 有分叉，rebase 变直线",
     "why": "这是最直观的差别。"
    },
    {
     "t": "第 2 层 · 代价",
     "where": "rebase 会重写 commit id",
     "why": "别人基于旧提交的工作会乱。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "推进公共分支用 merge，整理自己的分支用 rebase。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看历史图形",
     "why": "git log --graph --oneline 能直观看到 merge 有分叉、rebase 是一条直线。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别 rebase 公共分支",
     "why": "会改写 commit id，别人的分支全对不上；只在自己还没推送的分支上 rebase。"
    }
   ],
   "terms": [
    {
     "cn": "合并",
     "en": "merge",
     "what": "保留分叉，生成 merge commit。",
     "use": "公共分支"
    },
    {
     "cn": "变基",
     "en": "rebase",
     "what": "把提交挪到另一条线后面。",
     "use": "整理本地历史"
    },
    {
     "cn": "重写历史",
     "en": "rewrite",
     "what": "commit id 会变。",
     "use": "已推送分支慎用"
    }
   ],
   "topic": "分支",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "git-18",
   "lv": 4,
   "type": "fill",
   "title": "查看某文件的历史",
   "task": "想看 index.html 这个文件被谁改过、改了什么，用什么命令？",
   "answer": [
    "git log index.html",
    "git log -p index.html",
    "git log --follow index.html"
   ],
   "explain": "git log 文件名 只看这个文件的历史；-p 显示每次的具体改动。",
   "hintTip": "答案是 `git log -p index.html`。",
   "hints": [
    {
     "t": "第 1 层 · 限定文件",
     "where": "git log 文件名",
     "why": "过滤出只跟这个文件相关的提交。"
    },
    {
     "t": "第 2 层 · 看改动内容",
     "where": "-p 显示 diff",
     "why": "不然只看到提交说明。"
    },
    {
     "t": "第 3 层 · 追改名",
     "where": "--follow",
     "why": "文件改过名也能追到历史。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "对照文件当前内容",
     "why": "log -p 里最后一次改动，应该和文件现在的样子一致。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "文件改名后历史断了",
     "why": "默认不追踪改名；加 --follow 才能看到改名前的记录。"
    }
   ],
   "terms": [
    {
     "cn": "文件历史",
     "en": "git log 文件",
     "what": "只看这个文件的提交。",
     "use": "追责/回溯"
    },
    {
     "cn": "显示补丁",
     "en": "-p",
     "what": "显示具体改动行。",
     "use": "看改了什么"
    },
    {
     "cn": "追踪改名",
     "en": "--follow",
     "what": "跨重命名追历史。",
     "use": "文件改过名"
    }
   ],
   "topic": "协作规范",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "git-19",
   "lv": 4,
   "type": "choice",
   "title": "什么时候该提交",
   "task": "下面的提交习惯，哪个最合理？",
   "options": [
    "每完成一个小的、能说清的逻辑单元就提交一次",
    "一天结束才提交一次",
    "想到就提交，说明随便写",
    "只在发布时提交"
   ],
   "correct": 0,
   "explain": "小步提交 + 清晰说明，好处是回滚精确、review 容易、冲突好解。",
   "hints": [
    {
     "t": "第 1 层 · 提交粒度",
     "where": "一个逻辑单元一次",
     "why": "回滚时不会连带无关改动。"
    },
    {
     "t": "第 2 层 · 说明怎么写",
     "where": "动词开头：修复/新增/重构",
     "why": "让人一眼看出这次做了什么。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "大提交 = 无法回滚的提交。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看自己最近的 log",
     "why": "如果一条提交里塞了五个不相关的改动，说明粒度过大；之后回滚会很痛苦。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "提交说明写「update」",
     "why": "一周后你自己也看不懂改了什么；写清「修了什么/为什么」。"
    }
   ],
   "terms": [
    {
     "cn": "提交粒度",
     "en": "atomic commit",
     "what": "一次只做一件事。",
     "use": "好历史的基础"
    },
    {
     "cn": "提交说明",
     "en": "commit message",
     "what": "描述「为什么改」。",
     "use": "方便回溯"
    },
    {
     "cn": "回滚",
     "en": "revert",
     "what": "撤销某次提交。",
     "use": "小提交才好回滚"
    }
   ],
   "topic": "协作规范",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "git-20",
   "lv": 5,
   "type": "choice",
   "title": "协作时最危险的操作",
   "task": "团队协作中，下面哪个操作最危险？",
   "options": [
    "对已经推送到公共分支的历史执行 rebase 并强推",
    "git status",
    "git fetch",
    "git log"
   ],
   "correct": 0,
   "explain": "重写公共历史会让别人的分支对不上，强推（--force）还可能覆盖别人的提交。自己的分支随便 rebase，公共分支别动。",
   "hints": [
    {
     "t": "第 1 层 · 影响别人",
     "where": "公共历史被改写",
     "why": "所有人都得重新对齐，容易丢提交。"
    },
    {
     "t": "第 2 层 · 强推",
     "where": "--force / --force-with-lease",
     "why": "后者稍微安全，但仍要确认。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "铁律：**别重写别人的历史。**"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "想别人要做什么",
     "why": "强推后同事必须 reset --hard 或重新 clone，未推送的提交可能直接丢失。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "force-with-lease 也不能乱用",
     "why": "它只是在你确认远端没变时才允许强推，仍然会改写历史；公共分支一律禁止。"
    }
   ],
   "terms": [
    {
     "cn": "变基",
     "en": "rebase",
     "what": "重写提交历史。",
     "use": "自己的分支用"
    },
    {
     "cn": "强推",
     "en": "--force",
     "what": "覆盖远端分支。",
     "use": "极度危险"
    },
    {
     "cn": "公共分支",
     "en": "main/develop",
     "what": "多人共用的分支。",
     "use": "只合并不重写"
    }
   ],
   "topic": "协作规范",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "git01-01",
   "group": "git01",
   "lv": 1,
   "type": "fill",
   "title": "建仓库的第一步",
   "task": "新建一个空文件夹，把它变成 Git 仓库，命令是什么？",
   "answer": [
    "git init"
   ],
   "explain": "git init 会在当前目录生成 .git，从此被版本控制。",
   "hintTip": "答案是 `git init`。",
   "hints": [
    {
     "t": "一条命令",
     "where": "git init",
     "why": "init = initialize 初始化"
    },
    {
     "t": "生成了什么",
     "where": "一个隐藏的 .git 目录",
     "why": "所有历史都在里面，删了等于删历史"
    },
    {
     "t": "确认成功",
     "where": "git status 看提示",
     "why": "会显示「在 main 分支上」"
    },
    {
     "t": "怎么自查",
     "where": "ls -a 能看到 .git",
     "why": "看不到说明初始化失败或路径不对"
    },
    {
     "t": "常见坑",
     "where": "在用户家目录 init",
     "why": "会把整个用户目录纳入版本控制；一定先 cd 进项目文件夹"
    }
   ],
   "terms": [
    {
     "cn": "初始化",
     "en": "git init",
     "what": "建仓库。",
     "use": "第一步"
    },
    {
     "cn": "仓库",
     "en": "repository",
     "what": "被管理的目录。",
     "use": "存历史"
    },
    {
     "cn": ".git",
     "en": "隐藏目录",
     "what": "所有版本数据。",
     "use": "别手动改"
    }
   ],
   "topic": "基础操作",
   "topicKey": "git01"
  },
  {
   "id": "git01-02",
   "group": "git01",
   "lv": 2,
   "type": "fill",
   "title": "写 README 并提交",
   "task": "建一个 README.md，写一行内容，然后提交（说明写「add readme」）。写出完整的两条命令。",
   "answer": [
    "git add README.md; git commit -m \"add readme\"",
    "git add README.md\ngit commit -m \"add readme\"",
    "git add . commit"
   ],
   "explain": "先 add 进暂存区，再 commit 生成版本。",
   "hintTip": "答案：`git add README.md` 然后 `git commit -m \"add readme\"`。",
   "hints": [
    {
     "t": "两步",
     "where": "add 再 commit",
     "why": "add 挑文件，commit 存档"
    },
    {
     "t": "说明",
     "where": "-m 后面跟文字",
     "why": "一句话说清这次做了什么"
    },
    {
     "t": "一次提交多个文件",
     "where": "git add .",
     "why": "点表示全部"
    },
    {
     "t": "怎么自查",
     "where": "git log 能看到这条提交",
     "why": "说明文字要对"
    },
    {
     "t": "常见坑",
     "where": "忘了引号",
     "why": "说明里有空格时，不加引号会被当参数"
    }
   ],
   "terms": [
    {
     "cn": "暂存",
     "en": "git add",
     "what": "把改动放进暂存区。",
     "use": "提交前"
    },
    {
     "cn": "提交",
     "en": "git commit",
     "what": "生成版本。",
     "use": "存档"
    },
    {
     "cn": "说明",
     "en": "-m",
     "what": "提交描述。",
     "use": "写清楚"
    }
   ],
   "topic": "基础操作",
   "topicKey": "git01"
  },
  {
   "id": "git01-03",
   "group": "git01",
   "lv": 2,
   "type": "fill",
   "title": "看提交历史",
   "task": "再改一次并提交，然后用「一行一个提交」的形式查看历史，命令是什么？",
   "answer": [
    "git log --oneline"
   ],
   "explain": "--oneline 把每个提交压成一行，适合快速浏览。",
   "hintTip": "答案是 `git log --oneline`。",
   "hints": [
    {
     "t": "基础命令",
     "where": "git log",
     "why": "列出所有提交"
    },
    {
     "t": "压缩显示",
     "where": "--oneline",
     "why": "一行一个，带短 commit id"
    },
    {
     "t": "退出分页",
     "where": "按 q",
     "why": "log 用分页器显示"
    },
    {
     "t": "怎么自查",
     "where": "应看到两条记录",
     "why": "少一条说明有一次没提交成功"
    },
    {
     "t": "常见坑",
     "where": "以为 q 会删记录",
     "why": "它只是退出查看"
    }
   ],
   "terms": [
    {
     "cn": "历史",
     "en": "git log",
     "what": "查看提交记录。",
     "use": "回溯"
    },
    {
     "cn": "单行模式",
     "en": "--oneline",
     "what": "每提交一行。",
     "use": "快速看"
    },
    {
     "cn": "提交号",
     "en": "commit hash",
     "what": "唯一 ID。",
     "use": "回退时用"
    }
   ],
   "topic": "基础操作",
   "topicKey": "git01"
  },
  {
   "id": "git01-04",
   "group": "git01",
   "lv": 2,
   "type": "choice",
   "title": "status 的三种输出",
   "task": "下面哪种不属于 git status 的典型状态？",
   "options": [
    "already pushed（已推送）",
    "untracked files（未跟踪）",
    "Changes to be committed（已暂存）",
    "Changes not staged for commit（已修改未暂存）"
   ],
   "correct": 0,
   "explain": "status 只描述工作区和暂存区；「已推送」是在 log 和远程对比里看的。",
   "hints": [
    {
     "t": "status 管什么",
     "where": "工作区 + 暂存区",
     "why": "不管远端"
    },
    {
     "t": "三种典型",
     "where": "未跟踪 / 已修改 / 已暂存",
     "why": "颜色和措辞不同"
    },
    {
     "t": "怎么制造",
     "where": "新建文件→改文件→add 文件",
     "why": "各看一次 status"
    },
    {
     "t": "怎么自查",
     "where": "每次 status 的输出文字都不同",
     "why": "能对上三种状态"
    },
    {
     "t": "常见坑",
     "where": "把已推送当 status",
     "why": "它不显示推送情况"
    }
   ],
   "terms": [
    {
     "cn": "状态",
     "en": "git status",
     "what": "看当前改动。",
     "use": "提交前必看"
    },
    {
     "cn": "未跟踪",
     "en": "untracked",
     "what": "新文件还没被记录。",
     "use": "需要 add"
    },
    {
     "cn": "暂存区",
     "en": "staging",
     "what": "准备提交的内容。",
     "use": "add 进去"
    }
   ],
   "topic": "基础操作",
   "topicKey": "git01"
  },
  {
   "id": "git01-05",
   "group": "git01",
   "lv": 2,
   "type": "choice",
   "title": "不 add 直接 commit 会怎样",
   "task": "改了文件但没 git add，直接 git commit 会发生什么？",
   "options": [
    "提示没有要提交的内容（nothing to commit）",
    "自动帮你 add 并提交",
    "提交成功但内容为空",
    "删除所有改动"
   ],
   "correct": 0,
   "explain": "commit 只提交暂存区里的东西；没 add 就没有内容可提交。",
   "hints": [
    {
     "t": "commit 从哪拿内容",
     "where": "只从暂存区拿",
     "why": "工作区的改动不算"
    },
    {
     "t": "提示长什么样",
     "where": "no changes added to commit",
     "why": "英文提示很明确"
    },
    {
     "t": "怎么补救",
     "where": "git add 后再 commit",
     "why": "或者 git commit -a（已跟踪文件）"
    },
    {
     "t": "怎么自查",
     "where": "status 里文件是红色",
     "why": "红色就是没 add"
    },
    {
     "t": "常见坑",
     "where": "以为 -a 对谁都有效",
     "why": "新增文件仍需手动 add"
    }
   ],
   "terms": [
    {
     "cn": "提交范围",
     "en": "暂存区",
     "what": "commit 只提交这里。",
     "use": "先 add"
    },
    {
     "cn": "全加参数",
     "en": "git commit -a",
     "what": "自动 add 已跟踪文件。",
     "use": "省事但漏新文件"
    },
    {
     "cn": "提示信息",
     "en": "nothing to commit",
     "what": "没有可提交内容。",
     "use": "先 add"
    }
   ],
   "topic": "基础操作",
   "topicKey": "git01"
  },
  {
   "id": "git02-01",
   "group": "git02",
   "lv": 2,
   "type": "fill",
   "title": "连续三次提交",
   "task": "连续提交三次后，用一行一个的形式查看，写出命令。",
   "answer": [
    "git log --oneline"
   ],
   "explain": "--oneline 显示三次提交的简写。",
   "hintTip": "答案是 `git log --oneline`。",
   "hints": [
    {
     "t": "命令",
     "where": "git log --oneline",
     "why": "历史压缩成行"
    },
    {
     "t": "看什么",
     "where": "最新提交在最上面",
     "why": "顺序是倒序"
    },
    {
     "t": "数量",
     "where": "应有 3 行",
     "why": "少于 3 说明有提交失败"
    },
    {
     "t": "怎么自查",
     "where": "说明文字都对得上",
     "why": "三条各不相同"
    },
    {
     "t": "常见坑",
     "where": "忘了保存文件",
     "why": "没改动就提交不了"
    }
   ],
   "terms": [
    {
     "cn": "日志",
     "en": "git log",
     "what": "提交历史。",
     "use": "查看"
    },
    {
     "cn": "简写",
     "en": "--oneline",
     "what": "一行一条。",
     "use": "快速看"
    },
    {
     "cn": "顺序",
     "en": "倒序",
     "what": "新的在上。",
     "use": "找最近"
    }
   ],
   "topic": "历史与回退",
   "topicKey": "git02"
  },
  {
   "id": "git02-02",
   "group": "git02",
   "lv": 2,
   "type": "fill",
   "title": "看改了什么",
   "task": "改一个文件但还没 add，想看具体改了哪几行，命令是什么？",
   "answer": [
    "git diff"
   ],
   "explain": "git diff 对比工作区和上次提交，显示具体行。",
   "hintTip": "答案是 `git diff`。",
   "hints": [
    {
     "t": "命令",
     "where": "git diff",
     "why": "显示工作区差异"
    },
    {
     "t": "看符号",
     "where": "+ 新增，- 删除",
     "why": "读懂这两类就够用"
    },
    {
     "t": "只看某个文件",
     "where": "git diff 文件名",
     "why": "改了很多文件时更聚焦"
    },
    {
     "t": "怎么自查",
     "where": "能看到你刚改的那几行",
     "why": "没有输出说明没改动"
    },
    {
     "t": "常见坑",
     "where": "add 之后 diff 变空",
     "why": "已暂存的用 git diff --staged"
    }
   ],
   "terms": [
    {
     "cn": "差异",
     "en": "git diff",
     "what": "改动的具体行。",
     "use": "提交前自查"
    },
    {
     "cn": "加减号",
     "en": "+ / -",
     "what": "新增/删除。",
     "use": "读 diff"
    },
    {
     "cn": "已暂存",
     "en": "--staged",
     "what": "看暂存区差异。",
     "use": "add 之后"
    }
   ],
   "topic": "历史与回退",
   "topicKey": "git02"
  },
  {
   "id": "git02-03",
   "group": "git02",
   "lv": 2,
   "type": "fill",
   "title": "丢弃修改",
   "task": "改乱了文件，想恢复到上次提交的样子（未提交的改动不要了），命令是什么？",
   "answer": [
    "git restore .",
    "git restore 文件名",
    "git checkout -- .",
    "git checkout -- 文件名"
   ],
   "explain": "git restore 是新写法；它会丢弃工作区未提交的改动，不可撤销。",
   "hintTip": "答案是 `git restore 文件名`（或 git restore .）。",
   "hints": [
    {
     "t": "新写法",
     "where": "git restore",
     "why": "新版 Git 推荐"
    },
    {
     "t": "旧写法",
     "where": "git checkout -- 文件名",
     "why": "老教程里常见"
    },
    {
     "t": "危险",
     "where": "会丢掉未提交改动",
     "why": "先确认真的不要了"
    },
    {
     "t": "怎么自查",
     "where": "文件回到上次提交的样子",
     "why": "diff 应该没输出了"
    },
    {
     "t": "常见坑",
     "where": "以为能撤销",
     "why": "这个操作不可恢复"
    }
   ],
   "terms": [
    {
     "cn": "撤销改动",
     "en": "git restore",
     "what": "丢弃工作区修改。",
     "use": "改乱了"
    },
    {
     "cn": "旧写法",
     "en": "checkout --",
     "what": "同样效果。",
     "use": "旧教程"
    },
    {
     "cn": "不可撤销",
     "en": "危险",
     "what": "恢复不了。",
     "use": "想清楚再执行"
    }
   ],
   "topic": "历史与回退",
   "topicKey": "git02"
  },
  {
   "id": "git02-04",
   "group": "git02",
   "lv": 3,
   "type": "fill",
   "title": "撤销最近一次提交",
   "task": "想撤销最近一次提交但保留代码改动，命令是什么？",
   "answer": [
    "git reset --soft head~1",
    "git reset --soft HEAD~1"
   ],
   "explain": "--soft 只移动 HEAD，改动回到暂存区，内容不丢。",
   "hintTip": "答案是 `git reset --soft HEAD~1`。",
   "hints": [
    {
     "t": "三种模式",
     "where": "--soft / --mixed / --hard",
     "why": "越往后丢得越多"
    },
    {
     "t": "为什么 soft",
     "where": "改动还在暂存区",
     "why": "可以改完再提交"
    },
    {
     "t": "HEAD~1",
     "where": "上一个提交",
     "why": "HEAD~2 是上两个"
    },
    {
     "t": "怎么自查",
     "where": "git status 显示已暂存改动",
     "why": "内容没丢"
    },
    {
     "t": "常见坑",
     "where": "用了 --hard",
     "why": "改动会一起消失"
    }
   ],
   "terms": [
    {
     "cn": "回退",
     "en": "git reset",
     "what": "移动 HEAD。",
     "use": "撤销提交"
    },
    {
     "cn": "软回退",
     "en": "--soft",
     "what": "保留改动。",
     "use": "重写提交"
    },
    {
     "cn": "相对提交",
     "en": "HEAD~1",
     "what": "上一个提交。",
     "use": "指定回退点"
    }
   ],
   "topic": "历史与回退",
   "topicKey": "git02"
  },
  {
   "id": "git02-05",
   "group": "git02",
   "lv": 3,
   "type": "choice",
   "title": "hard 之后怎么救",
   "task": "误执行 git reset --hard 丢了提交，还能找回来吗？",
   "options": [
    "能，git reflog 里还有记录，可以 reset 回去",
    "不能，永久丢失",
    "要重装系统",
    "只能重新写代码"
   ],
   "correct": 0,
   "explain": "reflog 记录 HEAD 的每一次移动，即使分支指针回退了，也能找到原来的提交号。",
   "hints": [
    {
     "t": "reflog 是什么",
     "where": "HEAD 的移动日志",
     "why": "每次提交/回退都记一笔"
    },
    {
     "t": "怎么救",
     "where": "git reflog 找到提交号，再 git reset --hard 那个号",
     "why": "提交就回来了"
    },
    {
     "t": "时限",
     "where": "默认保留 90 天",
     "why": "够你发现错误"
    },
    {
     "t": "怎么自查",
     "where": "reflog 里能看到 reset 前后的两条",
     "why": "找回成功"
    },
    {
     "t": "常见坑",
     "where": "以为丢了就没了",
     "why": "先看 reflog 再慌"
    }
   ],
   "terms": [
    {
     "cn": "引用日志",
     "en": "git reflog",
     "what": "HEAD 移动记录。",
     "use": "找回提交"
    },
    {
     "cn": "硬回退",
     "en": "--hard",
     "what": "工作区也一起回退。",
     "use": "危险"
    },
    {
     "cn": "救命命令",
     "en": "reset --hard <hash>",
     "what": "回到指定提交。",
     "use": "恢复"
    }
   ],
   "topic": "历史与回退",
   "topicKey": "git02"
  },
  {
   "id": "git03-01",
   "group": "git03",
   "lv": 2,
   "type": "fill",
   "title": "建分支并提交",
   "task": "新建 feature-a 分支、切过去、改文件后提交。写出「创建并切换」那一条命令。",
   "answer": [
    "git switch -c feature-a",
    "git checkout -b feature-a"
   ],
   "explain": "switch -c 是新建并切换；checkout -b 是老写法。",
   "hintTip": "答案是 `git switch -c feature-a`。",
   "hints": [
    {
     "t": "创建+切换",
     "where": "-c 表示 create",
     "why": "一条命令两步"
    },
    {
     "t": "新写法",
     "where": "git switch -c",
     "why": "语义清楚"
    },
    {
     "t": "老写法",
     "where": "git checkout -b",
     "why": "旧教程常见"
    },
    {
     "t": "怎么自查",
     "where": "git branch 看当前分支带 *",
     "why": "说明切过去了"
    },
    {
     "t": "常见坑",
     "where": "只建不切",
     "why": "git branch 名字 只创建"
    }
   ],
   "terms": [
    {
     "cn": "切换",
     "en": "git switch",
     "what": "换分支。",
     "use": "新写法"
    },
    {
     "cn": "创建",
     "en": "-c",
     "what": "同时新建。",
     "use": "分支起点"
    },
    {
     "cn": "老写法",
     "en": "checkout -b",
     "what": "同样效果。",
     "use": "旧教程"
    }
   ],
   "topic": "分支",
   "topicKey": "git03"
  },
  {
   "id": "git03-02",
   "group": "git03",
   "lv": 3,
   "type": "fill",
   "title": "快进合并",
   "task": "切回 main，把 feature-a 合并进来（这条线没有分叉），命令是什么？",
   "answer": [
    "git merge feature-a"
   ],
   "explain": "没有分叉时 merge 会快进，只是把 main 指针移到前面。",
   "hintTip": "答案是 `git merge feature-a`。",
   "hints": [
    {
     "t": "先切到接收方",
     "where": "git switch main",
     "why": "合并是「合进当前分支」"
    },
    {
     "t": "再合并",
     "where": "git merge feature-a",
     "why": "参数是被合并的分支"
    },
    {
     "t": "快进是什么",
     "where": "main 指针直接前移",
     "why": "不会产生 merge 提交"
    },
    {
     "t": "怎么自查",
     "where": "git log 里看到 feature-a 的提交",
     "why": "文件内容也对"
    },
    {
     "t": "常见坑",
     "where": "在 feature-a 上 merge main",
     "why": "方向反了"
    }
   ],
   "terms": [
    {
     "cn": "合并",
     "en": "git merge",
     "what": "把分支并进来。",
     "use": "功能完成"
    },
    {
     "cn": "快进",
     "en": "fast-forward",
     "what": "指针直接前移。",
     "use": "无分叉时"
    },
    {
     "cn": "当前分支",
     "en": "HEAD",
     "what": "你所在的分支。",
     "use": "合并方向"
    }
   ],
   "topic": "分支",
   "topicKey": "git03"
  },
  {
   "id": "git03-03",
   "group": "git03",
   "lv": 4,
   "type": "choice",
   "title": "怎么制造冲突",
   "task": "下面哪种情况合并时会产生冲突？",
   "options": [
    "两个分支改了同一个文件的同一行",
    "两个分支改了不同文件",
    "一个分支新增文件",
    "两个分支都提交了但没改同一行"
   ],
   "correct": 0,
   "explain": "Git 能自动合并不同位置的改动；只有同一处被两边改成不同内容时才会冲突。",
   "hints": [
    {
     "t": "冲突条件",
     "where": "同一位置、两边都改",
     "why": "Git 无法替你选"
    },
    {
     "t": "不同文件呢",
     "where": "自动合并",
     "why": "不会冲突"
    },
    {
     "t": "同一文件不同行",
     "where": "也能自动合并",
     "why": "除非改得太近"
    },
    {
     "t": "怎么自查",
     "where": "冲突时 status 会列 both modified",
     "why": "文件里出现 <<<<<<<"
    },
    {
     "t": "常见坑",
     "where": "以为同文件必冲突",
     "why": "不同行没事"
    }
   ],
   "terms": [
    {
     "cn": "冲突",
     "en": "conflict",
     "what": "同一处被两边改。",
     "use": "需手动解决"
    },
    {
     "cn": "冲突标记",
     "en": "<<<<<<<",
     "what": "文件里的分隔标记。",
     "use": "手动编辑"
    },
    {
     "cn": "自动合并",
     "en": "auto merge",
     "what": "不同位置自动处理。",
     "use": "多数情况"
    }
   ],
   "topic": "分支",
   "topicKey": "git03"
  },
  {
   "id": "git03-04",
   "group": "git03",
   "lv": 4,
   "type": "fill",
   "title": "解决冲突后的收尾",
   "task": "手动改完冲突文件（删掉 <<<<<<< 那些标记），接下来两条命令是什么？",
   "answer": [
    "git add .; git commit",
    "git add 冲突文件; git commit -m \"merge\""
   ],
   "explain": "冲突解决后要 add 标记为已解决，再 commit 完成合并。",
   "hintTip": "答案：`git add 冲突文件` 然后 `git commit`。",
   "hints": [
    {
     "t": "先改文件",
     "where": "把标记和多余内容删干净",
     "why": "留下最终想要的版本"
    },
    {
     "t": "再标记",
     "where": "git add 文件",
     "why": "告诉 Git 已解决"
    },
    {
     "t": "最后提交",
     "where": "git commit",
     "why": "会自动带 merge 说明"
    },
    {
     "t": "怎么自查",
     "where": "status 里不再显示冲突",
     "why": "log 里出现 merge 提交"
    },
    {
     "t": "常见坑",
     "where": "忘了删标记",
     "why": "代码里残留 <<<<<<< 会报错"
    }
   ],
   "terms": [
    {
     "cn": "标记已解决",
     "en": "git add",
     "what": "把冲突文件加入暂存。",
     "use": "解决后"
    },
    {
     "cn": "完成合并",
     "en": "git commit",
     "what": "生成 merge 提交。",
     "use": "收尾"
    },
    {
     "cn": "冲突标记",
     "en": "<<<<<<<",
     "what": "必须删掉。",
     "use": "手动清理"
    }
   ],
   "topic": "分支",
   "topicKey": "git03"
  },
  {
   "id": "git03-05",
   "group": "git03",
   "lv": 3,
   "type": "fill",
   "title": "看分支图",
   "task": "用一条命令查看所有分支的分叉图（一行一个提交），命令是什么？",
   "answer": [
    "git log --graph --oneline --all",
    "git log --all --graph --oneline"
   ],
   "explain": "--graph 画线，--oneline 一行一条，--all 包含所有分支。",
   "hintTip": "答案是 `git log --graph --oneline --all`。",
   "hints": [
    {
     "t": "画图",
     "where": "--graph",
     "why": "用字符画出分叉"
    },
    {
     "t": "单行",
     "where": "--oneline",
     "why": "紧凑"
    },
    {
     "t": "所有分支",
     "where": "--all",
     "why": "不只当前分支"
    },
    {
     "t": "怎么自查",
     "where": "能看到 * 和 | 组成的分叉线",
     "why": "两个分支合并处有汇合"
    },
    {
     "t": "常见坑",
     "where": "忘了 --all",
     "why": "只能看到当前分支"
    }
   ],
   "terms": [
    {
     "cn": "图形",
     "en": "--graph",
     "what": "画提交线。",
     "use": "看分叉"
    },
    {
     "cn": "全部",
     "en": "--all",
     "what": "含所有分支。",
     "use": "全局视图"
    },
    {
     "cn": "单行",
     "en": "--oneline",
     "what": "紧凑显示。",
     "use": "好读"
    }
   ],
   "topic": "分支",
   "topicKey": "git03"
  },
  {
   "id": "git04-01",
   "group": "git04",
   "lv": 3,
   "type": "fill",
   "title": "推送到 GitHub",
   "task": "本地仓库第一次推送到 origin 的 main 分支，并记住上游，命令怎么写？",
   "answer": [
    "git push -u origin main"
   ],
   "explain": "-u 记住上游，之后直接 git push 就行。",
   "hintTip": "答案是 `git push -u origin main`。",
   "hints": [
    {
     "t": "方向",
     "where": "本地 → 远程",
     "why": "push 是推送"
    },
    {
     "t": "远程名",
     "where": "origin",
     "why": "默认别名"
    },
    {
     "t": "-u 的作用",
     "where": "记住上游分支",
     "why": "之后可省略参数"
    },
    {
     "t": "怎么自查",
     "where": "网页上能看到你的文件",
     "why": "再 push 无需参数"
    },
    {
     "t": "常见坑",
     "where": "没配 remote 就 push",
     "why": "会提示 no such remote"
    }
   ],
   "terms": [
    {
     "cn": "推送",
     "en": "git push",
     "what": "上传提交。",
     "use": "发布"
    },
    {
     "cn": "上游",
     "en": "-u",
     "what": "记住默认远程。",
     "use": "首次推送"
    },
    {
     "cn": "远程别名",
     "en": "origin",
     "what": "仓库地址简称。",
     "use": "push origin"
    }
   ],
   "topic": "远程与克隆",
   "topicKey": "git04"
  },
  {
   "id": "git04-02",
   "group": "git04",
   "lv": 3,
   "type": "fill",
   "title": "换成 SSH 地址",
   "task": "把 origin 的地址改成 SSH 形式（git@github.com:用户名/仓库.git），命令是什么？",
   "answer": [
    "git remote set-url origin git@github.com:用户名/仓库.git"
   ],
   "explain": "set-url 直接改地址，不用删了重加。",
   "hintTip": "答案是 `git remote set-url origin git@github.com:用户名/仓库.git`。",
   "hints": [
    {
     "t": "先看现在的",
     "where": "git remote -v",
     "why": "确认当前地址"
    },
    {
     "t": "改地址",
     "where": "git remote set-url",
     "why": "一条命令换掉"
    },
    {
     "t": "SSH 的好处",
     "where": "免密码，靠密钥",
     "why": "push 更顺"
    },
    {
     "t": "怎么自查",
     "where": "remote -v 显示 git@github.com",
     "why": "push 不再问密码"
    },
    {
     "t": "常见坑",
     "where": "SSH 端口被挡",
     "why": "公司网络可能连不上 22"
    }
   ],
   "terms": [
    {
     "cn": "改远程",
     "en": "remote set-url",
     "what": "换仓库地址。",
     "use": "https→ssh"
    },
    {
     "cn": "查看远程",
     "en": "remote -v",
     "what": "列出地址。",
     "use": "确认"
    },
    {
     "cn": "SSH",
     "en": "git@…",
     "what": "基于密钥的认证。",
     "use": "免密码"
    }
   ],
   "topic": "远程与克隆",
   "topicKey": "git04"
  },
  {
   "id": "git04-03",
   "group": "git04",
   "lv": 3,
   "type": "fill",
   "title": "拉取远程改动",
   "task": "别人在网页上改了 README，本地怎么把这些改动拉下来？",
   "answer": [
    "git pull",
    "git pull origin main"
   ],
   "explain": "pull = fetch + merge，直接把远程改动合到当前分支。",
   "hintTip": "答案是 `git pull`。",
   "hints": [
    {
     "t": "命令",
     "where": "git pull",
     "why": "拉取并合并"
    },
    {
     "t": "等价于",
     "where": "fetch + merge",
     "why": "两个动作"
    },
    {
     "t": "更稳的做法",
     "where": "先 fetch 看看再 merge",
     "why": "避免意外"
    },
    {
     "t": "怎么自查",
     "where": "git log 能看到远程那条提交",
     "why": "文件内容更新"
    },
    {
     "t": "常见坑",
     "where": "本地有未提交改动",
     "why": "pull 会被拒绝或产生冲突"
    }
   ],
   "terms": [
    {
     "cn": "拉取",
     "en": "git pull",
     "what": "下载并合并。",
     "use": "同步"
    },
    {
     "cn": "只下载",
     "en": "git fetch",
     "what": "不合并。",
     "use": "先看看"
    },
    {
     "cn": "合并",
     "en": "merge",
     "what": "合到当前分支。",
     "use": "pull 第二步"
    }
   ],
   "topic": "远程与克隆",
   "topicKey": "git04"
  },
  {
   "id": "git04-04",
   "group": "git04",
   "lv": 3,
   "type": "fill",
   "title": "克隆仓库",
   "task": "把远程仓库克隆到本地，命令怎么写？（用占位地址即可）",
   "answer": [
    "git clone https://github.com/用户名/仓库.git",
    "git clone git@github.com:用户名/仓库.git"
   ],
   "explain": "clone 会下载代码、完整历史和远程配置，并自动建好 origin。",
   "hintTip": "答案是 `git clone 仓库地址`。",
   "hints": [
    {
     "t": "命令",
     "where": "git clone 地址",
     "why": "一步到位"
    },
    {
     "t": "自动完成什么",
     "where": "下载 + 建 origin",
     "why": "不用再 remote add"
    },
    {
     "t": "只要最新代码",
     "where": "git clone --depth 1",
     "why": "快很多"
    },
    {
     "t": "怎么自查",
     "where": "目录里文件齐全，git log 有历史",
     "why": "remote -v 指向原仓库"
    },
    {
     "t": "常见坑",
     "where": "路径写错",
     "why": "会在错误的地方建目录"
    }
   ],
   "terms": [
    {
     "cn": "克隆",
     "en": "git clone",
     "what": "下载整个仓库。",
     "use": "获取项目"
    },
    {
     "cn": "浅克隆",
     "en": "--depth 1",
     "what": "只拉最新提交。",
     "use": "省时间"
    },
    {
     "cn": "自动配置",
     "en": "origin",
     "what": "clone 自动建立。",
     "use": "省一步"
    }
   ],
   "topic": "远程与克隆",
   "topicKey": "git04"
  },
  {
   "id": "git04-05",
   "group": "git04",
   "lv": 3,
   "type": "choice",
   "title": "误提交 node_modules 怎么清理",
   "task": "不小心把 node_modules 提交了，之后加了 .gitignore，正确的清理方式是？",
   "options": [
    "git rm -r --cached node_modules，然后提交",
    "直接删本地目录",
    "只改 .gitignore 就行",
    "重新克隆仓库"
   ],
   "correct": 0,
   "explain": ".gitignore 只对未跟踪文件生效；已跟踪的要先 rm --cached 移出索引，再提交。",
   "hints": [
    {
     "t": "为什么 ignore 没用",
     "where": "文件已在版本库",
     "why": "忽略规则不追溯"
    },
    {
     "t": "移出索引",
     "where": "git rm -r --cached node_modules",
     "why": "保留本地文件"
    },
    {
     "t": "再提交",
     "where": "把这次删除记进历史",
     "why": "仓库变小"
    },
    {
     "t": "怎么自查",
     "where": "git status 里不再出现 node_modules",
     "why": "克隆下来没有该目录"
    },
    {
     "t": "常见坑",
     "where": "直接 rm 本地目录",
     "why": "仓库里还在，别人照样下载"
    }
   ],
   "terms": [
    {
     "cn": "忽略规则",
     "en": ".gitignore",
     "what": "不进版本控制。",
     "use": "只对新文件"
    },
    {
     "cn": "移出索引",
     "en": "rm --cached",
     "what": "不删本地，只取消跟踪。",
     "use": "清理"
    },
    {
     "cn": "递归",
     "en": "-r",
     "what": "处理目录。",
     "use": "node_modules"
    }
   ],
   "topic": "远程与克隆",
   "topicKey": "git04"
  },
  {
   "id": "git05-01",
   "group": "git05",
   "lv": 3,
   "type": "choice",
   "title": "分支保护是什么",
   "task": "GitHub 上的「分支保护规则」主要用来做什么？",
   "options": [
    "禁止直接往主分支 push、要求通过 PR 和检查才能合并",
    "自动写代码",
    "加速下载",
    "加密仓库"
   ],
   "correct": 0,
   "explain": "分支保护让主分支只能通过 PR 和 CI 检查合并，避免有人直接覆盖。",
   "hints": [
    {
     "t": "它防什么",
     "where": "直接 push 主分支",
     "why": "强制走 PR"
    },
    {
     "t": "还能要求什么",
     "where": "review 通过 + CI 通过",
     "why": "合并前把关"
    },
    {
     "t": "怎么验证",
     "where": "直接 push main 会被拒",
     "why": "说明规则生效"
    },
    {
     "t": "怎么自查",
     "where": "仓库设置里能看到规则",
     "why": "规则对所有人有效"
    },
    {
     "t": "常见坑",
     "where": "规则只对普通成员",
     "why": "管理员可能绕过"
    }
   ],
   "terms": [
    {
     "cn": "分支保护",
     "en": "protected branch",
     "what": "限制直接推送。",
     "use": "保护 main"
    },
    {
     "cn": "合并请求",
     "en": "PR",
     "what": "请求把分支合入。",
     "use": "代码评审"
    },
    {
     "cn": "检查",
     "en": "CI checks",
     "what": "自动测试。",
     "use": "合并前必过"
    }
   ],
   "topic": "协作规范",
   "topicKey": "git05"
  },
  {
   "id": "git05-02",
   "group": "git05",
   "lv": 3,
   "type": "choice",
   "title": "PR 里该做什么",
   "task": "开一个 Pull Request 时，最该做的是什么？",
   "options": [
    "说明改了什么、为什么改，并自己先看一遍 diff",
    "什么都不写直接合并",
    "把不相关改动也塞进去",
    "等别人帮你找问题"
   ],
   "correct": 0,
   "explain": "PR 是给未来的自己和同事看的：说清背景、自己先 review，能省下大量沟通。",
   "hints": [
    {
     "t": "写清背景",
     "where": "改了什么、为什么",
     "why": "别人不用猜"
    },
    {
     "t": "自己先看",
     "where": "Files changed 里过一遍",
     "why": "低级错误自己先拦"
    },
    {
     "t": "控制范围",
     "where": "一个 PR 一件事",
     "why": "review 更容易"
    },
    {
     "t": "怎么自查",
     "where": "别人只看描述就懂",
     "why": "diff 里没有无关文件"
    },
    {
     "t": "常见坑",
     "where": "一个 PR 塞十个功能",
     "why": "没人愿意看"
    }
   ],
   "terms": [
    {
     "cn": "合并请求",
     "en": "PR",
     "what": "请求合并代码。",
     "use": "协作"
    },
    {
     "cn": "代码评审",
     "en": "review",
     "what": "看别人改动。",
     "use": "合并前"
    },
    {
     "cn": "改动范围",
     "en": "diff",
     "what": "这个 PR 改了啥。",
     "use": "控制粒度"
    }
   ],
   "topic": "协作规范",
   "topicKey": "git05"
  },
  {
   "id": "git05-03",
   "group": "git05",
   "lv": 3,
   "type": "fill",
   "title": "查某一行的作者",
   "task": "想知道 README 第 10 行是谁写的、哪次提交改的，用什么命令？",
   "answer": [
    "git blame readme.md",
    "git blame README.md"
   ],
   "explain": "git blame 会逐行列出提交号、作者和时间。",
   "hintTip": "答案是 `git blame README.md`。",
   "hints": [
    {
     "t": "命令",
     "where": "git blame 文件",
     "why": "逐行标注"
    },
    {
     "t": "看什么",
     "where": "左边的 commit 短号和作者",
     "why": "能追到人"
    },
    {
     "t": "配合 log",
     "where": "拿到 commit 号再 git show",
     "why": "看完整改动"
    },
    {
     "t": "怎么自查",
     "where": "第 10 行对得上你的目标行",
     "why": "作者和时间合理"
    },
    {
     "t": "常见坑",
     "where": "文件改过名",
     "why": "需要 --follow 或 blame 改名前的路径"
    }
   ],
   "terms": [
    {
     "cn": "逐行追责",
     "en": "git blame",
     "what": "每行是谁写的。",
     "use": "查来源"
    },
    {
     "cn": "提交号",
     "en": "hash",
     "what": "定位提交。",
     "use": "再查详情"
    },
    {
     "cn": "看提交",
     "en": "git show",
     "what": "某次提交的改动。",
     "use": "深入"
    }
   ],
   "topic": "协作规范",
   "topicKey": "git05"
  },
  {
   "id": "git05-04",
   "group": "git05",
   "lv": 4,
   "type": "choice",
   "title": "合并后发现问题的正确做法",
   "task": "一次 PR 合并后才发现它引入 bug，最稳妥的撤销方式是？",
   "options": [
    "用 git revert 生成一个反向提交，保留历史",
    "git reset --hard 回退并强推",
    "直接在 main 上改代码删掉那一行",
    "删库重建"
   ],
   "correct": 0,
   "explain": "公共分支上不要改写历史；revert 生成反向提交，人人可同步，历史清晰。",
   "hints": [
    {
     "t": "为什么不 reset",
     "where": "公共分支已推送",
     "why": "改写历史会让别人对不上"
    },
    {
     "t": "revert 做什么",
     "where": "生成一次反向改动",
     "why": "效果是撤销，历史保留"
    },
    {
     "t": "怎么用",
     "where": "git revert <commit>",
     "why": "会生成新提交"
    },
    {
     "t": "怎么自查",
     "where": "代码回到出问题前，log 多一条 revert",
     "why": "别人 pull 不会出问题"
    },
    {
     "t": "常见坑",
     "where": "强推 main",
     "why": "队友的分支全乱"
    }
   ],
   "terms": [
    {
     "cn": "反向提交",
     "en": "git revert",
     "what": "撤销某次提交且保留历史。",
     "use": "公共分支"
    },
    {
     "cn": "改写历史",
     "en": "reset/rebase",
     "what": "改变既有提交。",
     "use": "公共分支禁用"
    },
    {
     "cn": "强推",
     "en": "--force",
     "what": "覆盖远端。",
     "use": "危险"
    }
   ],
   "topic": "协作规范",
   "topicKey": "git05"
  },
  {
   "id": "git-proj",
   "group": "git05",
   "lv": 5,
   "type": "choice",
   "title": "项目题：给一个项目做完整版本管理",
   "task": "假设你要和朋友一起做一个「个人主页」项目（已经有一份旧代码，没有版本管理）。下面哪个流程最接近真实做法？",
   "options": [
    "① git init 建仓库 ② 写 .gitignore ③ 首次提交旧代码 ④ 建 main/develop 两条线 ⑤ 每个功能开分支 ⑥ PR + review 后合并 ⑦ 每次发布打 tag",
    "① 直接在 main 上改 ② 每天一条大提交 ③ 出问题就 reset --hard",
    "① 先把代码发微信给朋友 ② 各自改 ③ 用 U 盘合并",
    "① 建仓库 ② 所有改动都 push 到 main ③ 不写提交说明"
   ],
   "correct": 0,
   "explain": "真实项目：先建仓库并排除不该提交的文件，然后按功能开分支、走评审合并、发布打 tag。这样每一步都能回溯，出问题也能定位到具体提交。",
   "hints": [
    {
     "t": "第一步不是写代码",
     "where": "建仓库 + .gitignore",
     "why": "先把不该进版本库的排除掉"
    },
    {
     "t": "分支策略",
     "where": "main 保持可发布，功能走分支",
     "why": "互不干扰"
    },
    {
     "t": "合并方式",
     "where": "PR 评审后合并",
     "why": "至少自己 review 一遍"
    },
    {
     "t": "发布",
     "where": "打 tag 标记版本",
     "why": "以后能回到某个版本"
    },
    {
     "t": "怎么自查",
     "where": "任意一次改动都能查到是谁、为什么",
     "why": "这就是版本管理的意义"
    }
   ],
   "terms": [
    {
     "cn": "初始化",
     "en": "git init",
     "what": "建仓库。",
     "use": "第一步"
    },
    {
     "cn": "忽略文件",
     "en": ".gitignore",
     "what": "排除依赖和密钥。",
     "use": "避免误提交"
    },
    {
     "cn": "分支",
     "en": "branch",
     "what": "并行开发线。",
     "use": "一个功能一条"
    },
    {
     "cn": "合并请求",
     "en": "PR",
     "what": "评审后合并。",
     "use": "保证质量"
    },
    {
     "cn": "标签",
     "en": "tag",
     "what": "标记发布版本。",
     "use": "回溯"
    }
   ],
   "steps": [
    "建仓库：git init，并写好 .gitignore（排除 node_modules、.env）",
    "首次提交：把现有代码作为一个基线提交",
    "建分支：main 保持稳定，功能开 feature/xxx",
    "提交规范：一个逻辑单元一次提交，说明写清「为什么」",
    "推送与 PR：推到远程，开 PR 并自己先 review",
    "发布：合并后打 tag（如 v1.0.0）",
    "回溯演练：用 git log / git blame 找到某次改动"
   ],
   "topic": "协作规范",
   "topicKey": "git05"
  }
 ]
};
