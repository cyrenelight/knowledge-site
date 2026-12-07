window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['git'] = {
 "title": "Git 版本控制",
 "sub": "20 题 · 提交 / 分支 / 远程 / 回退",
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
  }
 ]
};
