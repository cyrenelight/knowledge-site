# 第 5 篇：Web 测试入门

> 岗位最多、门槛最低、最实用的方向。

## 一、先搭靶场

**DVWA** 是最经典的入门靶场（故意做了一堆漏洞）：

```bash
sudo apt install -y docker.io
sudo docker run -d -p 80:80 vulnerables/web-dvwa
```

浏览器打开 `http://127.0.0.1`，默认账号 `admin` / `password`，
进去后在 **DVWA Security** 里把难度调成 **Low**。

## 二、burpsuite：抓包改包

Web 测试的核心工具。作用是**拦下浏览器和服务器之间的请求**，让你随便改。

### 基本流程

```
① 启动 burpsuite（菜单 03 - Web Application Analysis）
② 浏览器设置代理 127.0.0.1:8080
③ 打开 Proxy → Intercept is on
④ 在网页上随便点一下 → 请求被拦住
⑤ 改参数（比如把 id=1 改成 id=2）→ Forward
```

::: tip 为什么它最重要
**网页上看到什么，不代表服务器收到什么。**

有了抓包，你才能看到隐藏字段、改价格、改 ID —— 这是"手工测试"的起点。
:::

## 三、目录爆破：ffuf / gobuster

网站有隐藏路径（`/admin`、`/backup.zip`），你可以用字典去猜。

```bash
ffuf -w /usr/share/wordlists/dirb/common.txt -u http://127.0.0.1/FUZZ
```

| 参数 | 意思 |
|---|---|
| `-w 字典` | 用哪个字典 |
| `-u ...FUZZ` | FUZZ 会被替换成字典里的词 |
| `-mc 200` | 只看 200 状态码的响应 |

## 四、sqlmap：SQL 注入自动化

```bash
sqlmap -u "http://127.0.0.1/vulnerabilities/sqli/?id=1&Submit=Submit" \
       --cookie="PHPSESSID=你的; security=low" --batch --dbs
```

::: warn 先手工，再自动化
不会手工注入就用 sqlmap，等于**黑箱按按钮**。
面试和答辩都会问"你怎么判断这里有注入的"，答不上来就露馅。
:::

## 五、nikto / nuclei：快速体检

```bash
nikto -h http://127.0.0.1
nuclei -u http://127.0.0.1
```

`nuclei` 用模板批量扫常见漏洞，速度快；`nikto` 偏 Web 服务器配置检查。

## 六、手工测试清单（OWASP 前五）

```
□ SQL 注入：在输入框里试 ' OR '1'='1
□ XSS：试 <script>alert(1)</script>
□ 文件上传：传个 .php 看能不能执行
□ 命令注入：试 ; ls
□ 越权：改 URL 里的 id，看能不能看别人的数据
```

## 七、这一篇学完能干什么

| 能力 | 验证方式 |
|---|---|
| 抓包改包 | 在 DVWA 里改一个参数，看到页面变化 |
| 找隐藏路径 | ffuf 扫出 DVWA 的 `/docs` |
| 判断注入 | 手工证明 id 参数有注入 |
| 说清原理 | 能解释"为什么这句 SQL 会返回全表" |

## 相关

- [第 4 篇：信息收集](kali03-info.html)
- [第 6 篇：漏洞利用](kali05-exploit.html)
- [SQL 注入](143-sql-advanced.html)
- [Web 常见漏洞](176-web-security.html)
