# Git Hooks 与 CI/CD

> 让机器去检查，**别靠人自觉。**

## 一、先说两个概念

| 缩写 | 全称 | 干什么 |
|---|---|---|
| **CI** | 持续集成 | 每次提交自动构建 + 测试 |
| **CD** | 持续交付/部署 | 自动发布 |

**一句话：推代码 → 机器自动跑一遍检查 → 通过了自动上线。**

## 二、Git Hooks：提交前就把关

**在 git 操作前后自动执行的脚本**，放在 `.git/hooks/`。

最常用的两个：

| Hook | 时机 |
|---|---|
| `pre-commit` | 提交前（格式、lint） |
| `commit-msg` | 检查提交信息格式 |

::: tip 为什么要这个
**问题在本地暴露，比在 CI 上暴露快十倍。**

不用等推送、不用等流水线。
:::

## 三、用 husky + lint-staged

```bash
npm install -D husky lint-staged
npx husky init
```

`package.json`：

```json
"lint-staged": {
  "*.{js,ts,vue}": ["eslint --fix", "prettier --write"],
  "*.{css,scss,md}": ["prettier --write"]
}
```

`.husky/pre-commit`：

```bash
npx lint-staged
```

**现在提交前会自动格式化 + 检查。**

::: warn 别养成 --no-verify 的习惯
`git commit --no-verify` 能绕过。

**偶尔应急可以，常绕过等于没有。**
:::

## 四、检查提交信息

`.husky/commit-msg`：

```bash
npx --no -- commitlint --edit $1
```

`commitlint.config.js`：

```js
module.exports = {
  extends: ['@commitlint/config-conventional']
}
```

**不符合 `feat: xxx` 就被拒。**

## 五、GitHub Actions 入门

`.github/workflows/ci.yml`：

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build
```

**每次 push，自动跑一遍。**

::: tip npm ci 和 npm install
- `npm ci`：按 lock 文件装，**更快更确定**
- `npm install`：可能更新 lock

**CI 里用 `npm ci`。**
:::

## 六、自动部署

```yaml
  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci && npm run build

      - name: Deploy
        uses: easingthemes/ssh-deploy@main
        with:
          SSH_PRIVATE_KEY: ${{ secrets.SSH_KEY }}
          SOURCE: "dist/"
          TARGET: "/var/www/html/"
          REMOTE_HOST: ${{ secrets.HOST }}
          REMOTE_USER: ${{ secrets.USER }}
```

**密钥放 Secrets，不写在代码里。**

## 七、标准流水线长什么样

```
1. checkout 代码
2. 装运行时
3. 装依赖（npm ci）
4. 代码检查（lint）
5. 测试（test）
6. 构建（build）
7. 部署（deploy）
```

**失败的步骤会标红，点进去看日志。**

## 八、其他平台

| 平台 | 配置文件 |
|---|---|
| GitHub Actions | `.github/workflows/*.yml` |
| GitLab CI | `.gitlab-ci.yml` |
| Jenkins | `Jenkinsfile` |
| 阿里云效 | 网页配置 |

**概念都差不多：触发条件 + 步骤 + 环境变量。**

## 九、好处与代价

| 好处 | 说明 |
|---|---|
| 早发现问题 | 提交就报错 |
| 少手动操作 | 不用手动传文件 |
| 可追溯 | 每次部署有记录 |
| 降低出错 | 流程固定 |

**代价**：要花时间配，配错了还会挡住正常提交。

## 十、小项目要不要上

| 规模 | 建议 |
|---|---|
| 个人练手 | 至少配 lint + pre-commit |
| 团队项目 | **必须** |
| 上线项目 | **必须 + 能回滚** |

## 十一、常见问题

| 现象 | 原因 |
|---|---|
| hook 不生效 | 没 `npx husky init` / 文件没执行权限 |
| CI 卡在装依赖 | 没配 cache / 网络慢 |
| 构建成功但部署失败 | Secrets 没配 |
| 部署后白屏 | base 配错（见工程化） |

## 相关

- [Git 第 5 课：团队协作](git05-workflow.html)
- [前端工程化](71-build.html)
- [部署实战](79-deploy.html)

