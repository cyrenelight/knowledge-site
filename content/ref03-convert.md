# 文件格式转换

> 图片、音频、视频、文档 —— **换格式不是改后缀，要重新编码。**

::: danger 先说最常见的一个错
把 `照片.png` 重命名成 `照片.jpg` —— **它还是 PNG**，只是名字变了。

真正的转换要用工具**重新编码**。下面每类都给工具和命令。
:::

## 一、图片格式转换

### 什么时候转成什么

| 需求 | 转成 | 理由 |
|---|---|---|
| 网页加载快 | **WebP** | 比 JPG 小 25%~35% |
| 要透明背景 | **PNG** 或 WebP | JPG 不支持透明 |
| 交作业/打印 | **JPG**（高质量） | 通用、体积可控 |
| 图标/logo | **SVG** | 矢量，放大不糊 |
| iPhone 照片给 Windows 用 | **JPG** | Windows 默认不认 HEIC |
| 网站 favicon | **ICO** | 浏览器图标规范 |

### 工具

| 工具 | 平台 | 特点 |
|---|---|---|
| **XnConvert** | Win/Mac | 免费，**支持批量**，最推荐 |
| 画图 / 照片 | Windows 自带 | 单张够用 |
| 预览（Preview） | macOS 自带 | 导出时选格式 |
| **ImageMagick** | 命令行 | 批量、脚本化 |
| Squoosh | 网页（Google） | 压缩对比直观 |
| TinyPNG | 网页 | 只压 PNG/JPG |

### 命令行（ImageMagick）

```bash
# 单张转换
magick input.png output.jpg

# 批量：目录下所有 png 转 webp
magick mogrify -format webp *.png

# 控制质量（JPG 85 是常用平衡点）
magick input.png -quality 85 output.jpg

# 缩放到宽 1200
magick input.jpg -resize 1200x output.jpg
```

::: tip 质量参数怎么选
- **JPG**：85 几乎看不出损失，95 以上体积暴涨
- **WebP**：80 通常够用
- **PNG**：无损，改不了「质量」，只能改色深
:::

## 二、音频格式转换

| 需求 | 转成 | 说明 |
|---|---|---|
| 通用播放 | **MP3** 320kbps | 兼容性最好 |
| 保留音质 | **FLAC** 或 WAV | 无损 |
| 苹果设备 | **M4A（AAC）** | 同码率下优于 MP3 |
| 语音/播客 | **Opus** 或 M4A | 低码率下更清晰 |
| 剪辑 | **WAV** | 无损、时间轴精确 |

### 工具

| 工具 | 平台 | 特点 |
|---|---|---|
| **ffmpeg** | 全平台 | 万能，命令行 |
| 格式工厂 | Windows | 图形界面，中文 |
| Audacity | 全平台 | 免费，能编辑 |
| VLC | 全平台 | 播放器也能转码 |
| 在线转换 | 网页 | 注意隐私与文件大小限制 |

### 命令行（ffmpeg）

```bash
# WAV 转 MP3，320kbps
ffmpeg -i input.wav -b:a 320k output.mp3

# 提取视频里的音频
ffmpeg -i video.mp4 -vn -c:a copy audio.m4a

# FLAC 转 MP3（保留元数据）
ffmpeg -i input.flac -b:a 320k -map_metadata 0 output.mp3

# 批量转（Linux/WSL）
for f in *.wav; do ffmpeg -i "$f" "${f%.wav}.mp3"; done
```

::: warn 有损转无损没意义
把 MP3 转成 FLAC，**音质不会变好**，只是体积变大。

**有损 → 有损会二次损失**，尽量从原始文件转。
:::

## 三、视频格式转换

| 需求 | 做什么 |
|---|---|
| 手机/微信能放 | **MP4 + H.264**（兼容性最好） |
| 体积小、画质好 | **MP4 + H.265** 或 **WebM + AV1** |
| 剪辑 | 保持原格式或转成 ProRes/DNxHD |
| 提取字幕/音轨 | MKV 容器更方便 |

### 工具

| 工具 | 特点 |
|---|---|
| **HandBrake** | 免费图形界面，预设多，最推荐 |
| ffmpeg | 万能命令行 |
| 剪映 / 达芬奇 | 剪辑软件自带导出 |
| 格式工厂 | 简单粗暴 |

### 命令行（ffmpeg）

```bash
# 转成兼容性最好的 MP4（H.264 + AAC）
ffmpeg -i input.mkv -c:v libx264 -crf 23 -c:a aac -b:a 192k output.mp4

# 压缩体积（CRF 越大画质越低，23 常用，28 明显变小）
ffmpeg -i input.mp4 -c:v libx264 -crf 28 output_small.mp4

# 只截取 00:01:00 起 30 秒
ffmpeg -ss 00:01:00 -t 30 -i input.mp4 -c copy clip.mp4

# 提取字幕
ffmpeg -i input.mkv -map 0:s:0 subs.srt
```

::: tip CRF 是什么
**恒定质量模式**：数字越小画质越好、体积越大。

| CRF | 用途 |
|---|---|
| 18 | 接近无损 |
| 23 | 默认，画质好 |
| 28 | 明显变小，可接受 |
| 32+ | 只求能看 |
:::

## 四、文档转换

| 需求 | 做法 | 注意 |
|---|---|---|
| Word → PDF | Word 另存为 / LibreOffice | **最稳**，不会跑版 |
| PDF → Word | pdf24 / WPS / Adobe | 复杂排版会乱 |
| 扫描件 PDF → 可编辑文字 | **必须 OCR** | 图片型 PDF 不能直接转 |
| Markdown → PDF/Word | Pandoc | 适合技术文档 |
| Excel → PDF | 设置打印区域再导出 | 否则会分页错乱 |
| PPT → PDF | 另存为 | 动画会丢 |

### 命令（Pandoc）

```bash
# Markdown 转 Word
pandoc doc.md -o doc.docx

# Markdown 转 PDF（需要 LaTeX 或 wkhtmltopdf）
pandoc doc.md -o doc.pdf

# Word 转 Markdown
pandoc doc.docx -o doc.md
```

::: danger 截图拼的 PDF 转不了
截图 → 拼成 PDF → 转 Word，**出来还是一张图**。

文字要先被「识别」——那是 OCR 的活，不是格式转换。
:::

## 五、压缩包转换

```bash
# zip 转 7z（7-Zip 自带命令行）
7z a output.7z input.zip

# Linux：解压各类格式
unzip a.zip
7z x a.rar
tar -xzf a.tar.gz
```

**Windows 上装一个 7-Zip 就够解开几乎所有格式。**

## 六、电子书转换

| 工具 | 特点 |
|---|---|
| **Calibre** | 电子书界瑞士军刀，格式最全 |
| Pandoc | 文本类转换 |

```bash
# EPUB 转 MOBI（Kindle）
ebook-convert book.epub book.mobi

# EPUB 转 PDF
ebook-convert book.epub book.pdf --paper-size a4
```

## 七、字体转换

| 格式 | 用途 |
|---|---|
| `.ttf` / `.otf` | 桌面安装 |
| `.woff` / `.woff2` | 网页（体积小，woff2 最优） |

工具：**fonttools** / Transfonter（网页）。

```bash
# ttf 转 woff2
fonttools ttLib.woff2 compress font.ttf
```

## 八、转换时的三个原则

::: tip 一、尽量从原始文件转
MP3 → WAV → MP3，转两次两次损失。**永远拿源头文件转。**
:::

::: tip 二、目标格式由「用在哪」决定
发给别人：**兼容优先**（JPG/MP4/PDF）。
自己存档：**质量优先**（PNG/FLAC/原始素材）。
:::

::: tip 三、体积和质量是取舍，不是白给
想变小必须丢东西：降分辨率、降码率、降色深。
**「无损压缩还能小一半」这种事基本不存在**（除非换更先进的编码）。
:::

## 九、常用工具一张表

| 类型 | 免费首选 | 命令行 |
|---|---|---|
| 图片 | XnConvert | ImageMagick |
| 音频 | Audacity / 格式工厂 | ffmpeg |
| 视频 | HandBrake | ffmpeg |
| 文档 | LibreOffice / pdf24 | Pandoc |
| 电子书 | Calibre | ebook-convert |
| 压缩 | 7-Zip | 7z |
| 在线通用 | CloudConvert | — |

::: warn 在线工具注意隐私
上传到别人服务器 = 文件离手了。

**合同、证件、账号截图别用在线转换。**
:::

## 相关

- [文件后缀大全](ref02-ext.html)
- [PDF 与电子书](63-pdf.html)
- [Office 实用技巧](49-office.html)
- [文件管理](57-files.html)
