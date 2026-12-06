# 文件上传

> 头像、图片、附件——**上传看着简单，坑不少。**

::: tip 前置知识
先看 [Express 中间件](139-express-middleware.html)。
:::

## 一、两种上传方式

| 方式 | 说明 |
|---|---|
| **表单上传** | `multipart/form-data`，适合大文件 |
| **Base64** | 转成字符串塞 JSON，**只适合小图** |

::: warn Base64 会变大
编码后体积约 **+33%**，而且占内存。

**超过 100KB 就别用 Base64。**
:::

## 二、后端：multer

```bash
npm install multer
```

```js
const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname)
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`)
  }
})

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },   // 5MB
  fileFilter: (req, file, cb) => {
    const ok = ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)
    cb(ok ? null : new Error('只允许图片'), ok)
  }
})

app.post('/api/upload', upload.single('file'), (req, res) => {
  res.json({ code: 0, data: { url: `/uploads/${req.file.filename}` } })
})
```

## 三、前端

```vue
<input type="file" @change="onFile" accept="image/*">

<script setup>
async function onFile(e) {
  const file = e.target.files[0]
  const fd = new FormData()
  fd.append('file', file)

  const res = await axios.post('/api/upload', fd, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e) => {
      progress.value = Math.round(e.loaded / e.total * 100)
    }
  })
}
</script>
```

::: tip 别手动设 Content-Type
浏览器会自己加上 `boundary`。

**手动设会导致后端解析失败。**
:::

## 四、安全（最重要）

### ① 校验类型（不能只看扩展名）

```js
const ALLOWED = ['image/jpeg', 'image/png']
if (!ALLOWED.includes(file.mimetype)) reject()
```

::: danger 只改扩展名能绕过
`evil.exe` 改名成 `evil.jpg`，扩展名校验会通过。

**要检查 MIME，甚至读文件头。**
:::

### ② 重命名文件

**永远不要用用户上传的原始文件名**：

- 可能含 `../`（路径穿越）
- 可能含特殊字符
- 可能重名覆盖

```js
const name = `${Date.now()}-${crypto.randomUUID()}${ext}`
```

### ③ 限制大小

```js
limits: { fileSize: 5 * 1024 * 1024 }
```

### ④ 别放在可执行目录

```
❌ 传到 public/ 且允许 .php/.jsp
✅ 传到独立目录，用静态服务只读提供
```

## 五、大文件：分片上传

**问题**：100MB 的文件，传一半断了要重来。

**解决**：切成 1MB 的片，逐片传。

```
1. 前端算文件哈希（唯一标识）
2. 请求"这个文件传过吗"
3. 传过的片跳过
4. 逐片上传
5. 全传完，通知后端合并
```

**这就是"断点续传"的原理。**

## 六、图片处理

上传后常用处理：

| 需求 | 库 |
|---|---|
| 压缩 | sharp |
| 生成缩略图 | sharp |
| 加水印 | sharp / jimp |
| 转 WebP | sharp |

```js
const sharp = require('sharp')

await sharp(req.file.path)
  .resize(800)
  .webp({ quality: 80 })
  .toFile(`uploads/${name}.webp`)
```

## 七、存哪

| 方案 | 适合 |
|---|---|
| 本地磁盘 | 小项目、单机 |
| 对象存储（OSS/COS/S3） | 生产环境 |
| CDN + 对象存储 | 大量图片 |

::: tip 本地存储的三个问题
① 多台服务器不共享
② 备份麻烦
③ 磁盘会满

**上线基本都要用对象存储。**
:::

## 八、常见报错

| 报错 | 原因 |
|---|---|
| `Unexpected field` | 字段名和 `upload.single('file')` 不一致 |
| `File too large` | 超了 limits |
| `413 Payload Too Large` | nginx 的 `client_max_body_size` 太小 |
| 上传成功但读不到 | 静态目录没配 |

## 下一步

接口怎么给别人看：[接口文档与测试](142-api-doc.html)。

