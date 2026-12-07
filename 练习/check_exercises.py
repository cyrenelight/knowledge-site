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




# ============ 题库（data/*.js）检查 ============
def check_banks():
    import json
    data_dir = PRACTICE / "data"
    files = sorted(data_dir.glob("*.js"))
    if not files:
        return 0, 0
    ok = fail = 0
    print("\n" + "=" * 58)
    print("  题库检查（data/*.js）")
    print("=" * 58)
    for f in files:
        raw = f.read_text(encoding="utf-8")
        key = f.stem
        try:
            payload = raw.split("window.EXERCISES['" + key + "'] = ", 1)[1].rstrip(";\n")
            d = json.loads(payload)
        except Exception as e:
            print(f"\n  {f.name}\n    ✗ 解析失败：{e}")
            fail += 1
            continue
        items = d.get("items", [])
        print(f"\n  {f.name}（{len(items)} 题）")
        probs = []
        if len(items) < 20:
            probs.append(f"题数 {len(items)} < 20")
        for it in items:
            if len(it.get("hints", [])) < 5:
                probs.append(f"{it['id']} 提示不足 5 层")
            if len(it.get("terms", [])) < 3:
                probs.append(f"{it['id']} 术语不足 3 个")
            if it.get("type") in ("code", "py"):
                _st = re.sub(r"\s+", "", it.get("starter", ""))
                _rf = re.sub(r"\s+", "", it.get("reference", ""))
                if len(_rf) > 20 and _rf in _st:
                    probs.append(f"{it['id']} 初始代码里已经包含答案")
            if it.get("type") == "code" and not it.get("reference"):
                probs.append(f"{it['id']} 缺参考答案")
            if it.get("type") == "code" and "<html>" not in it.get("starter", ""):
                probs.append(f"{it['id']} 初始代码不是完整页面")
            if it.get("type") == "choice" and not it.get("options"):
                probs.append(f"{it['id']} 缺选项")
        lv = [it.get("lv", 1) for it in items]
        print(f"    难度范围：{min(lv)} ~ {max(lv)}")
        if probs:
            for p_ in probs[:8]:
                print(f"    ✗ {p_}")
            fail += 1
        else:
            print("    ✓ 结构完整")
            ok += 1
    return ok, fail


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

    b_ok, b_fail = check_banks()
    total_ok += b_ok
    total_fail += b_fail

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
