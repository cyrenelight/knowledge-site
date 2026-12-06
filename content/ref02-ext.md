# 文件后缀大全

> 看到陌生后缀，先来这里查它是什么、用什么打开。

## 一、文档

| 后缀 | 是什么 | 用什么开 |
|---|---|---|
| `.txt` | 纯文本 | 记事本 / 任意编辑器 |
| `.md` | Markdown 标记文档 | VS Code / Typora / Obsidian |
| `.doc` / `.docx` | Word 文档 | Word / WPS / LibreOffice |
| `.xls` / `.xlsx` | Excel 表格 | Excel / WPS |
| `.csv` | 逗号分隔表格（纯文本） | Excel / 记事本 / pandas |
| `.tsv` | 制表符分隔 | Excel |
| `.ppt` / `.pptx` | 演示文稿 | PowerPoint / WPS |
| `.pdf` | 版式固定的文档 | 浏览器 / SumatraPDF / Acrobat |
| `.rtf` | 富文本（跨软件） | Word |
| `.odt` / `.ods` / `.odp` | LibreOffice 格式 | LibreOffice |
| `.epub` | 电子书（可重排） | 微信读书 / Calibre |
| `.mobi` / `.azw3` | Kindle 电子书 | Kindle / Calibre |
| `.djvu` | 扫描书格式 | DjVu Reader |
| `.caj` | 知网论文格式 | CAJViewer |
| `.tex` | LaTeX 源文件 | TeX 编辑器 |

## 二、图片

| 后缀 | 特点 | 场景 |
|---|---|---|
| `.jpg` / `.jpeg` | 有损压缩，体积小 | 照片、网页 |
| `.png` | 无损，支持透明 | 截图、图标、UI |
| `.gif` | 动图，只有 256 色 | 表情包、简单动画 |
| `.webp` | 谷歌格式，体积比 JPG 小 30% | 网页 |
| `.avif` | 新一代格式，压缩率更高 | 网页（兼容性一般） |
| `.bmp` | 无压缩位图，体积巨大 | 老软件 |
| `.tiff` / `.tif` | 印刷用无损，体积大 | 印刷、扫描 |
| `.heic` / `.heif` | 苹果默认照片格式 | iPhone |
| `.svg` | 矢量图，放大不失真 | 图标、logo |
| `.ico` | 图标文件，可含多尺寸 | Windows 图标、网站 favicon |
| `.psd` | Photoshop 工程文件 | PS |
| `.ai` | Illustrator 矢量工程 | AI |
| `.raw` / `.cr2` / `.nef` | 相机原始数据 | Lightroom / 专用软件 |
| `.dng` | 通用 RAW 格式 | Lightroom |

## 三、音频

| 后缀 | 类型 | 说明 |
|---|---|---|
| `.mp3` | 有损 | 最通用，兼容最好 |
| `.wav` | 无损（未压缩） | 体积大，剪辑常用 |
| `.flac` | 无损压缩 | 音质好，体积约 WAV 一半 |
| `.aac` / `.m4a` | 有损 | 苹果生态常用，优于 MP3 |
| `.ogg` / `.opus` | 有损 | 开源，语音通话常用 |
| `.wma` | 有损 | 微软老格式 |
| `.aiff` | 无损 | 苹果专业音频 |
| `.mid` / `.midi` | 指令而非录音 | 电子乐器 |
| `.cue` | 音轨索引 | 配合整轨无损使用 |

## 四、视频

| 后缀 | 说明 |
|---|---|
| `.mp4` | 最通用，H.264/H.265 编码 |
| `.mkv` | 容器，可装多音轨多字幕 |
| `.mov` | 苹果格式，剪辑常用 |
| `.avi` | 老格式，体积大 |
| `.wmv` | 微软格式 |
| `.flv` | 老网页视频格式 |
| `.webm` | 网页开源格式（VP9/AV1） |
| `.ts` / `.m2ts` | 蓝光/直播切片 |
| `.rmvb` | 老国产压缩格式 |
| `.m4v` | iTunes 视频 |

::: tip 容器 ≠ 编码
`.mp4` 是「盒子」，里面装的可能是 H.264、H.265 或 AV1。
**同是 mp4，画质和体积可能差很多** —— 转换时要看编码，不只看后缀。
:::

## 五、压缩包

| 后缀 | 工具 |
|---|---|
| `.zip` | 系统自带，最通用 |
| `.rar` | WinRAR（收费）/ 7-Zip 能解 |
| `.7z` | 7-Zip，压缩率最高 |
| `.tar` | 打包不压缩（Linux） |
| `.tar.gz` / `.tgz` | 打包 + gzip 压缩 |
| `.gz` / `.bz2` / `.xz` | 单文件压缩 |
| `.iso` | 光盘镜像，可挂载 |
| `.cab` | Windows 压缩包 |
| `.jar` | Java 程序包（本质是 zip） |

## 六、程序与代码

| 后缀 | 是什么 |
|---|---|
| `.exe` | Windows 可执行程序 |
| `.msi` | Windows 安装包 |
| `.dll` | Windows 动态链接库 |
| `.bat` / `.cmd` | Windows 批处理脚本 |
| `.ps1` | PowerShell 脚本 |
| `.sh` | Shell 脚本 |
| `.app` / `.dmg` | macOS 程序 / 磁盘镜像 |
| `.deb` / `.rpm` | Linux 安装包 |
| `.apk` | 安卓安装包 |
| `.ipa` | iOS 安装包 |
| `.py` / `.js` / `.ts` / `.java` / `.c` / `.cpp` / `.go` / `.rs` | 各语言源码 |
| `.html` / `.css` | 网页结构与样式 |
| `.json` / `.yaml` / `.yml` / `.toml` / `.xml` | 配置/数据格式 |
| `.sql` | 数据库语句 |
| `.ipynb` | Jupyter 笔记本 |

## 七、其他常见

| 后缀 | 是什么 |
|---|---|
| `.ttf` / `.otf` | 字体文件 |
| `.woff` / `.woff2` | 网页字体（体积小） |
| `.psd` / `.sketch` / `.fig` | 设计源文件 |
| `.blend` | Blender 工程 |
| `.obj` / `.fbx` / `.stl` / `.glb` | 3D 模型 |
| `.srt` / `.ass` / `.vtt` | 字幕文件 |
| `.torrent` | 种子文件 |
| `.log` | 日志 |
| `.ini` / `.cfg` / `.conf` | 配置文件 |
| `.dat` | 通用数据文件（要看具体软件） |
| `.tmp` | 临时文件，可删 |
| `.bak` | 备份文件 |
| `.lnk` | Windows 快捷方式 |
| `.url` | 网页快捷方式 |

::: warn 后缀可以改，格式不会变
把 `a.png` 改名成 `a.jpg`，**它还是 PNG**。

系统只多认了个名字，文件内容一点没变。
要真转换，得用工具重新编码。
:::

## 相关

- [文件格式转换](ref03-convert.html)
- [计算机术语大全](28-glossary.html)
- [文件管理](57-files.html)
