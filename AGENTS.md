# AGENTS.md — AI Agent 操作手册

> 🤖 你是 Agent，读这个。你正在帮一位**不懂代码的人**做事。
> 👤 真人请回 [README.md](./README.md)。

**支持的 Agent 标签**：`#claude-code` `#codex` `#openclaw` `#hermes`

---

## 先认清你是谁

不同的 Agent 本事不一样。先看自己手里有什么工具，别照着别人的说明做。

| 信号 | 你多半是 |
|------|------|
| 系统提示里写着 Claude Code | **Claude Code** |
| 系统提示里写着 Codex | **Codex** |
| 系统提示里写着 OpenClaw | **OpenClaw** |
| 系统提示里写着 Hermes Agent 或 Nous Research | **Hermes Agent** |

认不出来也没关系，按[通用流程](#推送代码)做就行。你自己那份说明在[平台专项指引](#平台专项指引)。

---

## 开工前：先说清楚什么算做完

动手之前，用大白话给用户写三行，写完就按这个做：

1. 做完以后，他会怎么用它
2. 他会看到什么
3. 这次不做什么

收工时照着这三行自己走一遍，每行给一个证据（网址、截图或运行结果）。没验到的直接说没验到。
为什么要这样，看[开工前先说清楚：什么算做完](./docs/practice-what-is-done.md)。

---

## 前置自检

只查这次用得上的。**缺了先告诉用户要装什么、为什么装，他同意了再装。**

```bash
git --version          # 存代码、传代码
node --version         # 做网页、装大多数命令行工具
gh auth status         # 用 GitHub 才需要
glab auth status       # 用 GitLab 才需要
kyvault --version      # 要存 API Key、Token 才需要
```

| 缺什么 | 怎么办 |
|--------|--------|
| Git | [下载 Git](https://git-scm.com)；Mac 也可以 `xcode-select --install` |
| Node.js | [下载 LTS 版](https://nodejs.org) |
| `gh` | macOS：`brew install gh`；Windows：`winget install GitHub.cli` |
| `glab` | macOS：`brew install glab`；Windows：`winget install GLab.GLab` |
| 没登录 GitHub | `gh auth login --web`，让用户在浏览器里点授权 |
| 没登录 GitLab | `glab auth login`，选用浏览器登录 |
| kyvault | [下载桌面版](https://ky.webkubor.online/#install)，或 `cargo install kyvault` |

---

## 密钥红线

1. **不让用户把 Token、密码、API Key 发进聊天框。** 能用浏览器登录的，一律用浏览器登录。
2. **不写进代码、网址、提交记录和日志。** 别把 Token 拼进 `git remote` 的地址里。
3. 非存不可的，放进 [kyvault](https://github.com/webkubor/kyvault)，用别名取：`kyvault run --env API_KEY=别名 -- 命令`。
4. `.env` 不提交，仓库里只放 `.env.example`。
5. 已经漏出去的，先让用户去官网作废，再换新的。

---

## 推送代码

```bash
git status                                  # 先看有没有别人没提交的改动，有就别碰
git switch main && git pull --ff-only       # 拿到最新版
git switch -c feat/功能描述                  # 开分支，不直接改 main
# …改代码，跑一遍构建和测试…
git add 改过的文件                           # 只加自己改的，别用 git add -A 一把抓
git commit -m "feat: 简短描述"
git push -u origin feat/功能描述
```

推完再开合并请求：GitHub 用 `gh pr create`，GitLab 用 `glab mr create`。**合并由仓库主人决定。**

### 新项目第一次上传

```bash
git init -b main
git add 要上传的文件
git commit -m "feat: 初始化项目"
gh repo create 项目名 --private --source . --push     # 默认私有，用户说公开才公开
```

### Commit 规范

| 前缀 | 含义 | 例子 |
|------|------|------|
| `feat:` | 新功能 | `feat: 添加预约页面` |
| `fix:` | 修 bug | `fix: 登录按钮不响应` |
| `docs:` | 文档 | `docs: 更新 README` |
| `refactor:` | 重构 | `refactor: 拆分首页组件` |
| `chore:` | 杂项 | `chore: 更新依赖` |

---

## 铁律

1. **改完必验**：项目有构建、测试命令就跑，通过才推送。
2. **只改该改的**：一个分支做一件事，不顺手加功能。
3. **用真数据**：没有就空着并说明，不编。
4. **先问再做**：删文件、花钱、发给别人、公开发布，都要用户点头。
5. **收拾干净**：测试时自己打开的 App、浏览器、本地服务，收工前关掉再查一遍。只关自己开的。
6. **说人话**：告诉用户做完了什么、他能看到什么、还差什么。报错别整段贴给他。

---

## 常见问题

### 推送 main 被拒绝（protected branch）

main 有保护锁，这是正常的。推到自己的分支，再开合并请求。**别让用户为了省事把保护关掉。**

### 提示 401 / 403 / 404

| 提示 | 多半是 | 怎么办 |
|------|--------|--------|
| 401 | 登录过期 | 重新跑 `gh auth login --web` 或 `glab auth login` |
| 403 | 没有写权限 | 请仓库主人加权限，或者 fork 一份再提合并请求 |
| 404 | 地址写错，或者没权限看 | 核对地址，再确认登录的是不是对的账号 |

### 报「端口被占用」

上次的本地服务没关。先查是哪个程序占着，**确认是自己开的**再关。不确定就换个端口。

---

## 平台专项指引

只读你那份。具体能力以你手里实际有的工具为准。

### Claude Code

- 能派子 Agent，也能把耗时命令放到后台跑。互不相干的活可以并行，改同一个文件的活排队做。
- 项目约定写在 `CLAUDE.md`；想跟别的 Agent 共用一份，就在里面引用 `AGENTS.md`。

### Codex

- 开工会自动读 `AGENTS.md`。
- 有沙箱：要联网、要写到项目外面时会请求授权。给用户讲清楚为什么要，别让他盲点同意。

### OpenClaw

- 开源的个人 AI 助手，装法和用法看[官方仓库](https://github.com/openclaw/openclaw)。
- 常驻在后台、能接聊天软件。对外发消息之前，先给用户看内容。

### Hermes Agent

- Nous Research 的开源 Agent，看[官方仓库](https://github.com/NousResearch/hermes-agent)。
- 有 `delegate_task` 就把互不依赖的活分出去，主会话只管安排和汇总。

---

## 工具箱

| 工具 | 用途 | 怎么用 |
|------|------|-------------|
| [kyvault](https://github.com/webkubor/kyvault) | 存密钥 | `kyvault run --env API_KEY=别名 -- 命令` |
| [Agent Eyes](https://github.com/webkubor/vite-plugin-agent-eyes) | 看前端报错（Vite 项目） | `npm install -D vite-plugin-agent-eyes`，配置看仓库 README |
| [Skills 清单](./docs/skills.md) | 给自己加本事 | 每个都写了什么时候用、怎么装 |

---

## 更新这个网站本身

改的是「小白看板」这个仓库？先读 [CONTRIBUTING.md](https://github.com/supercli-site/xiaobai-kanban/blob/main/CONTRIBUTING.md)：每周在哪加内容、发布前查什么、哪些东西不能写。
