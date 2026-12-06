#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""检查三个版本是否同步：电脑版 / 手机版 / GitHub"""
import json
import re
import subprocess
import sys
from datetime import datetime
from pathlib import Path

SITE = Path(r"D:\学习电脑\网站")
MOBILE = Path(r"D:\学习电脑\手机版知识站.html")


def ts(p):
    return datetime.fromtimestamp(p.stat().st_mtime).strftime("%m-%d %H:%M:%S")


def main():
    ok = True
    print("=" * 46)
    print("  同步检查")
    print("=" * 46)

    # ---- 电脑版 ----
    pages = list((SITE / "pages").glob("*.html"))
    site_newest = max(pages, key=lambda p: p.stat().st_mtime)
    print(f"电脑版    {len(pages):>4} 页   最后生成 {ts(site_newest)}")

    # ---- 手机版 ----
    if not MOBILE.exists():
        print("手机版    不存在   [FAIL] 需要运行 build_mobile.py")
        return 1

    raw = MOBILE.read_text(encoding="utf-8")
    m = re.search(r"var DATA = (\{.*?\});\n", raw, re.S)
    mob_count = len(json.loads(m.group(1))["pages"]) if m else 0
    print(f"手机版    {mob_count:>4} 页   最后生成 {ts(MOBILE)}   ({MOBILE.stat().st_size/1024/1024:.1f} MB)")

    # 页数
    if mob_count != len(pages):
        print(f"          [WARN] 页数不一致（电脑 {len(pages)} / 手机 {mob_count}）")
        ok = False
    else:
        print("          页数一致 [OK]")

    # 新旧
    if MOBILE.stat().st_mtime < site_newest.stat().st_mtime:
        print("          [WARN] 手机版比电脑版旧 —— 重新运行一键重建")
        ok = False
    else:
        print("          手机版是最新的 [OK]")

    # ---- Git ----
    try:
        st = subprocess.run(
            ["git", "-C", str(SITE), "status", "--porcelain"],
            capture_output=True, text=True, encoding="utf-8", timeout=20,
        )
        changed = [l for l in st.stdout.splitlines() if l.strip()]
        if changed:
            print(f"Git       {len(changed)} 个文件未提交  [WARN] 需要 commit + push")
            ok = False
        else:
            print("Git       没有未提交的改动 [OK]")

        # 和远程比较
        rev = subprocess.run(
            ["git", "-C", str(SITE), "rev-parse", "HEAD"],
            capture_output=True, text=True, timeout=20,
        ).stdout.strip()
        remote = subprocess.run(
            ["git", "-C", str(SITE), "rev-parse", "origin/main"],
            capture_output=True, text=True, timeout=20,
        ).stdout.strip()
        if rev and remote and rev != remote:
            print("          [WARN] 本地比线上新 —— 运行 git push")
            ok = False
        elif rev:
            print("          线上版本一致 [OK]")
    except Exception as e:
        print(f"Git       检查失败（{e}）")

    print("=" * 46)
    if ok:
        print("  三个版本全部同步")
    else:
        print("  有不同步的地方，看上面对应那行")
    print("=" * 46)
    return 0 if ok else 0


if __name__ == "__main__":
    sys.exit(main())
