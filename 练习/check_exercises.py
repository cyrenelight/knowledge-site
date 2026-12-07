#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
练习答案自检
每个练习文件里写一段 REQUIRE = {...}，声明"答案必须包含什么"。
这个脚本逐条检查，缺一条就报错。

用法：python check_exercises.py
"""
import json
import re
import sys
from pathlib import Path

PRACTICE = Path(r"D:\学习电脑\网站\练习")


def extract(html: str, var: str):
    """取出 JS 里 var XXX = `...`; 的内容"""
    m = re.search(var + r"\s*=\s*`(.*?)`;", html, re.S)
    return m.group(1) if m else None


def main():
    files = sorted(PRACTICE.glob("*.html"))
    if not files:
        print("没有练习文件")
        return 1

    total_ok = total_fail = 0
    print("=" * 58)
    print("  练习答案自检")
    print("=" * 58)

    for f in files:
        html = f.read_text(encoding="utf-8", errors="replace")
        # 声明块：<script id="require" type="application/json"> {...} </script>
        m = re.search(r'<script id="require"[^>]*>(.*?)</script>', html, re.S)
        if not m:
            print(f"\n  {f.name}")
            print("    ⚠ 没有 REQUIRE 声明，跳过（建议补上）")
            continue

        try:
            req = json.loads(m.group(1))
        except Exception as e:
            print(f"\n  {f.name}\n    ✗ REQUIRE 不是合法 JSON：{e}")
            total_fail += 1
            continue

        print(f"\n  {f.name}")

        # 1) 答案必须包含的片段
        ref = extract(html, "var REFERENCE") or extract(html, "var REF")
        for item in req.get("reference_contains", []):
            ok = ref is not None and item in ref
            print(f"    {'✓' if ok else '✗'} 答案包含：{item}")
            total_ok += ok
            total_fail += (not ok)

        # 2) 答案不能包含的片段（防抄错）
        for item in req.get("reference_forbids", []):
            ok = ref is not None and item not in ref
            print(f"    {'✓' if ok else '✗'} 答案不含：{item}")
            total_ok += ok
            total_fail += (not ok)

        # 3) 题目要求里提到的关键数值，答案里必须出现
        req_text = html
        for item in req.get("requirement_keywords", []):
            ok = item in req_text
            print(f"    {'✓' if ok else '✗'} 题干含关键词：{item}")
            total_ok += ok
            total_fail += (not ok)

        # 4) 必须有术语卡（知道思路但不知道英文，是常见卡点）
        term_count = html.count('{cn:')
        ok = term_count >= 3
        print(f"    {'✓' if ok else '✗'} 术语卡：{term_count} 个（至少 3 个）")
        total_ok += ok
        total_fail += (not ok)

        # 5) 提示层数够不够
        need = req.get("hints_min")
        if need:
            n_hint = html.count("where:")
            ok = n_hint >= need
            print(f"    {'✓' if ok else '✗'} 提示层数：{n_hint}（要求 ≥{need}）")
            total_ok += ok
            total_fail += (not ok)

        # 6) 判定答案必须与题目一致（针对填空型）
        for item in req.get("answer_must_be", []):
            ok = item in html
            print(f"    {'✓' if ok else '✗'} 判定答案：{item}")
            total_ok += ok
            total_fail += (not ok)

    print("\n" + "=" * 58)
    if total_fail:
        print(f"  ✗ 失败 {total_fail} 项，通过 {total_ok} 项")
        print("  答案不可发布，先修好")
    else:
        print(f"  ✓ 全部通过（{total_ok} 项）")
    print("=" * 58)
    return 0 if total_fail == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
