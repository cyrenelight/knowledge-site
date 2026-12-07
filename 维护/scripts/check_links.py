from pathlib import Path
import re

BASE = Path(r"D:\学习电脑\网站")
bad = []
count = 0

for f in list(BASE.glob("*.html")) + list((BASE / "pages").glob("*.html")):
    txt = f.read_text(encoding="utf-8")
    for href in re.findall(r'href="([^"]+)"', txt):
        if href.startswith(("http", "#", "mailto")):
            continue
        count += 1
        href_path = href.split("?")[0].split("#")[0]
        target = (f.parent / href_path).resolve()
        if not target.exists():
            bad.append((f.name, href))

print(f"检查链接 {count} 个")
if bad:
    print("[FAIL] 失效链接：")
    for b in bad[:20]:
        print("   ", b[0], "->", b[1])
else:
    print("[OK] 所有内部链接有效")

# 统计
pages = len(list((BASE / "pages").glob("*.html")))
size = sum(p.stat().st_size for p in BASE.rglob("*") if p.is_file())
print(f"页面数: {pages}  总大小: {size/1024:.0f} KB")
