# 办公自动化

> 把重复的文件操作交给程序，**一次省几小时。**

::: tip 前置知识
先看 [Python 文件与异常](156-python-file.html)、[效率工作流](64-workflow.html)。
:::

## 一、能自动化什么

```
□ 批量重命名
□ 批量转格式（Word→PDF、Excel→CSV）
□ 批量替换文档内容
□ 合并多个表格
□ 批量发邮件（带附件）
□ 定时备份
```

## 二、批量重命名

```python
from pathlib import Path

folder = Path("D:/照片")
for i, f in enumerate(sorted(folder.glob("*.jpg")), 1):
    new = f.with_name(f"照片_{i:03d}{f.suffix}")
    f.rename(new)
    print(f.name, "→", new.name)
```

## 三、批量转 PDF（Word）

```python
# 需要装 Word 或用 LibreOffice
import subprocess
from pathlib import Path

for doc in Path("D:/文档").glob("*.docx"):
    subprocess.run([
        "soffice", "--headless", "--convert-to", "pdf",
        "--outdir", "D:/pdf输出", str(doc)
    ])
```

## 四、批量改文档内容

```python
from docx import Document
from pathlib import Path

for f in Path("D:/文档").glob("*.docx"):
    doc = Document(f)
    for p in doc.paragraphs:
        if "旧公司名" in p.text:
            p.text = p.text.replace("旧公司名", "新公司名")
    doc.save(f)
```

## 五、合并多个 Excel

```python
import pandas as pd
from pathlib import Path

frames = [pd.read_excel(f) for f in Path("D:/表格").glob("*.xlsx")]
df = pd.concat(frames, ignore_index=True)
df.to_excel("合并结果.xlsx", index=False)
print("共", len(df), "行")
```

## 六、批量发邮件

```python
import smtplib
from email.message import EmailMessage
import pandas as pd

df = pd.read_excel("名单.xlsx")
smtp = smtplib.SMTP_SSL("smtp.qq.com", 465)
smtp.login("你的邮箱", "授权码")

for _, row in df.iterrows():
    msg = EmailMessage()
    msg["Subject"] = f"{row['姓名']}的成绩单"
    msg["From"] = "你的邮箱"
    msg["To"] = row["邮箱"]
    msg.set_content(f"{row['姓名']}同学，你的成绩是 {row['成绩']}。")

    with open(f"成绩单/{row['姓名']}.pdf", "rb") as f:
        msg.add_attachment(f.read(), maintype="application", subtype="pdf",
                           filename=f"{row['姓名']}.pdf")

    smtp.send_message(msg)

smtp.quit()
```

::: danger 授权码不是密码
QQ/163 邮箱要用"授权码"，在设置里生成。

**直接填登录密码会失败。**
:::

## 七、定时任务

Windows：任务计划程序
Linux：cron

```bash
# 每天早上 8 点跑
0 8 * * * cd /home/user/scripts && /usr/bin/python3 daily.py >> log.txt 2>&1
```

## 八、几个现成工具

| 需求 | 工具 |
|---|---|
| 批量重命名 | PowerToys PowerRename |
| 批量转格式 | Format Factory |
| PDF 处理 | pdf24 |
| 表格处理 | Excel Power Query |
| 定时备份 | FreeFileSync |

::: tip 别一上来就写代码
**先看有没有现成工具。**

有的话直接用来得快。
:::

## 九、写自动化的原则

```
1. 先手动跑一遍，确认步骤
2. 只自动化最耗时的环节
3. 加日志，出问题能查
4. 先在测试数据上跑
5. 保留原始文件
```

## 十、一个真实收益

```
200 份实习证明，手动：2 小时
用脚本（Word 模板 + 邮件合并）：5 分钟
```

**写脚本花 1 小时，从第二个项目开始就是净赚。**

## 下一步

怎么学得更快：[高效学习法](196-learning.html)。

