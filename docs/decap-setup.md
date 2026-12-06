# 从 Pages CMS 迁移到 Decap CMS

后台地址：<https://aaronhu.qzz.io/admin/>

代码已经就位，还差最后两步需要你在网页上操作：**创建 GitHub OAuth App** 和 **在 Cloudflare Pages 填环境变量**。

---

## 一、创建 GitHub OAuth App

1. 打开 <https://github.com/settings/developers> → **OAuth Apps** → **New OAuth App**
   （如果要用组织账号创建，也可以进 `NopartyStudio` 组织设置里建，效果一样）
2. 按下表填写：

   | 字段 | 值 |
   |---|---|
   | Application name | `Aaronhu Blog Decap`（随便起） |
   | Homepage URL | `https://aaronhu.qzz.io` |
   | Authorization callback URL | `https://aaronhu.qzz.io/api/callback` |

3. 点 **Register application**，记下 **Client ID**。
4. 点 **Generate a new client secret**，记下 **Client secret**（只显示一次）。

> 回调地址必须一字不差，末尾不能多斜杠。

---

## 二、在 Cloudflare Pages 添加环境变量

1. Cloudflare 控制台 → **Workers & Pages** → 你的项目（aaronhu）→ **Settings** → **Variables and Secrets**
2. 添加两个变量（Production 环境，Preview 可选）：

   | 名称 | 值 | 类型 |
   |---|---|---|
   | `GITHUB_CLIENT_ID` | 上一步的 Client ID | Text |
   | `GITHUB_CLIENT_SECRET` | 上一步的 Client secret | **Secret**（加密） |

3. 保存后 **重新部署一次**（Deployments → 最新一次 → Retry deployment，或重新 push 一次）。
   环境变量只在新的部署里生效。

可选：想限制授权范围可以加 `GITHUB_OAUTH_SCOPE`，默认 `public_repo,user` 已经够用（仓库是公开的）。

---

## 三、登录后台

1. 打开 <https://aaronhu.qzz.io/admin/>
2. 点 **Login with GitHub**，弹窗里授权。
3. 成功后就能看到「博客文章」和「页面」两个集合。

如果登录失败，先看浏览器控制台和弹窗里的错误提示。常见原因：

- 回调地址和 OAuth App 里填的不一致
- 环境变量没填，或填完没有重新部署
- GitHub 授权时点了取消

---

## 四、本地写作（不碰线上仓库）

本地调试时 Decap 会连到 `localhost:8081` 的代理，不会提交到 GitHub：

```bash
# 终端 1：启动 Decap 本地代理
npx decap-server

# 终端 2：启动 Eleventy
npm start
```

然后打开 <http://localhost:8080/admin/>。`local_backend: true` 只在 localhost 生效，线上会自动走 GitHub。

---

## 五、和 Pages CMS 的几个区别

- **保存 = 直接 commit 到 `main`**，Cloudflare Pages 会自动重新构建（和以前一样）。
- **新文章的文件名**：默认用标题生成。中文标题会得到中文文件名，URL 也会是 `/blog/中文标题/`。介意的话，创建后在 GitHub 上把文件改成英文名即可（已有文章不受影响）。
- **图片**：上传到 `content/assets/blog/`，文章里写 `/assets/blog/文件名`，构建时会自动优化。
- **后台可编辑的字段**：`title`、`description`、`date`、`tags`、正文，以及「关于我」的正文和导航设置。
- **不要**在 front matter 里手写配置里没有的字段——Decap 保存时会把它丢掉。

---

## 六、文件清单

| 文件 | 作用 |
|---|---|
| `public/admin/index.html` | 后台页面 |
| `public/admin/config.yml` | 集合与字段配置 |
| `public/admin/decap-cms.js` | 本地自托管的 Decap 前端（v3.19.0） |
| `public/admin/dark.css` | 后台深色主题（跟随系统深色模式） |
| `functions/api/auth.js` | 跳转 GitHub 授权 |
| `functions/api/callback.js` | 换取 token 并交还给后台 |

`.pages.yml` 和 Pages CMS 目前仍然保留，确认 Decap 用顺手之后可以删掉。
