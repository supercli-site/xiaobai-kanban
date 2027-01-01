---
title: 可以直接装的 Skills
description: 给 Agent 加本事的 skill 清单。每个写明解决什么问题、什么时候用、怎么装，安装命令都实测过。
---

# 可以直接装的 Skills

> **Skill 就是给 Agent 看的一份「做事说明书」。** 装上以后，碰到对应的活，它会照着说明书做，不用你每次从头教。
>
> 这一页只收**公开、能装**的。下面的 `npx skills add` 命令，2026-12-30 都在一个空文件夹里实际装过一遍。

---

## 先看你想做什么

| 你想做什么 | 用哪个 | 跳到 |
|---|---|---|
| 让 AI 写的东西不像机器人写的 | writing-standard-skills | [写东西](#写东西) |
| 把页面做好看 | ui-design | [做图和设计](#做图和设计) |
| 设计一个 Logo | logo-brand-designer | [做图和设计](#做图和设计) |
| 做一套微信表情 | charmoji | [做图和设计](#做图和设计) |
| 开工前想清楚该不该做 | requirement-review | [写代码和协作](#写代码和协作) |
| 不懂 Git，要跟别人一起做项目 | gitflow | [写代码和协作](#写代码和协作) |
| 让 Agent 写代码先计划、后验证 | Superpowers | [写代码和协作](#写代码和协作) |
| 做 Word、PDF、PPT、Excel | Anthropic 官方 skills | [办公和邮件](#办公和邮件) |
| 让 Agent 帮忙看邮件 | wicket | [办公和邮件](#办公和邮件) |
| 清掉项目里没用的东西 | deadcode-reaper-skill | [整理和清理](#整理和清理) |

> 分类名跟[工具箱](./tools/index.md)是同一套。这里没有的，去那边同名的分类里找。

---

## 装之前，先看三句

1. **电脑要先有 [Node.js](https://nodejs.org)。** 没有就对 Agent 说「帮我装 Node.js」。
2. **不用自己敲命令。** 把命令复制给 Agent，说「帮我装这个 skill，装完告诉我怎么用」。
3. **只装信得过的。** Skill 会影响 Agent 怎么做事。来路不明的，先让 Agent 读一遍，说说它会干什么。

别一口气全装。碰到哪件事，装哪个。

---

## 写东西

写文章、写汇报、回消息。

### 写东西：writing-standard-skills

- **解决什么**：AI 写的东西一股套话味，发出去像机器人。
- **什么时候用**：写文章、写周报、回消息、写界面上的提示文字之前。
- **怎么装**：

```bash
npx skills add webkubor/writing-standard-skills
```

- **装完这么说**：「用 how-to-write 帮我改这段话，改成我平时说话的样子。」
- 作者：站长自己做的。仓库：[webkubor/writing-standard-skills](https://github.com/webkubor/writing-standard-skills)，[工具介绍页](./tools/writing-standard-skills.md)

---

## 做图和设计

做页面、Logo、表情包。

### 把页面做好看：ui-design

- **解决什么**：Agent 做的页面能用，但一看就是「AI 做的」。
- **什么时候用**：做网页、做 App 界面，或者觉得现在的页面丑、又说不出哪里丑。
- **怎么装**：

```bash
npx skills add webkubor/dev-skills --skill ui-design
```

- **装完这么说**：「用 ui-design 看看这个页面，先说哪三处最该改，再动手。」
- 作者：站长自己做的。仓库：[webkubor/dev-skills](https://github.com/webkubor/dev-skills)，[工具介绍页](./tools/dev-skills.md)

### 设计 Logo：logo-brand-designer

- **解决什么**：让 AI 画 Logo，出来总是差不多的渐变方块，缩小了还看不清。
- **什么时候用**：给项目、小店、公众号做标识。
- **怎么装**：

```bash
npx skills add webkubor/logo-brand-designer
```

- **装完这么说**：「给我的项目设计 Logo，先给我看几种黑白轮廓，选好了再上色。」
- 这个站的图标就是用它做的：[看完整过程](./brand-design.md)
- 作者：站长自己做的。仓库：[webkubor/logo-brand-designer](https://github.com/webkubor/logo-brand-designer)，[工具介绍页](./tools/logo-brand-designer.md)

### 做一套微信表情：charmoji

- **解决什么**：微信表情投稿规格多，尺寸、透明背景、含义词，错一样就白做。
- **什么时候用**：有一张角色正面图，想做成整套表情。
- **怎么装**：

```bash
npx skills add webkubor/charmoji-sticker-skill
```

- **先知道**：出图要另外装 [museav-cli](./tools/museav-cli.md) 并登录 MUSE AV，可能产生费用。第一次用先问清楚再出图。
- 作者：站长自己做的。仓库：[webkubor/charmoji-sticker-skill](https://github.com/webkubor/charmoji-sticker-skill)，[工具介绍页](./tools/charmoji-sticker-skill.md)

---

## 写代码和协作

从想清楚做什么，到跟别人一起改代码。

### 先想清楚该不该做：requirement-review

- **解决什么**：想法一冒出来就开工，做完才发现没人要。
- **什么时候用**：开工之前，尤其是要花好几天的活。
- **怎么装**：

```bash
npx skills add webkubor/dev-skills --skill requirement-review
```

- **装完这么说**：「我想做一个给宠物店用的预约页，先帮我看看值不值得做。」
- 作者：站长自己做的。仓库：[webkubor/dev-skills](https://github.com/webkubor/dev-skills)，[工具介绍页](./tools/dev-skills.md)

### 不懂 Git 也能跟人协作：gitflow

- **解决什么**：几个人一起改一个项目，分支、冲突、合并这些词一个都看不懂。
- **什么时候用**：要跟别人一起做项目，或者 Agent 说「有冲突」的时候。
- **怎么装**：

```bash
npx skills add webkubor/dev-skills --skill gitflow
```

- **装完这么说**：「帮我开个分支做新首页，做完提交给大家看。」
- 作者：站长自己做的。仓库：[webkubor/dev-skills](https://github.com/webkubor/dev-skills)，[工具介绍页](./tools/dev-skills.md)

### 写代码更有章法：Superpowers

- **解决什么**：Agent 一上来就写，写完不测。它会让 Agent 先商量、再计划、再动手、最后验证。
- **什么时候用**：要做一个正经项目，不是改一行字。
- **怎么装**：在 Claude Code 里输入下面这句，别的 Agent 看仓库说明。

```text
/plugin install superpowers@claude-plugins-official
```

- **先知道**：网上流传的 `npx superpowers install` 别用，那个名字下是个不相干的空包。
- 作者：社区开源（obra）。仓库：[obra/superpowers](https://github.com/obra/superpowers)

---

## 办公和邮件

Word、PPT、表格、邮件。

### 处理 Word、PDF、PPT、Excel：Anthropic 官方 skills

- **解决什么**：让 Agent 直接做出能打开的 Word、PDF、PPT 和表格。
- **什么时候用**：写报告、做幻灯片、合并 PDF、整理表格。
- **怎么装**（以 PPT 为例，把 `pptx` 换成 `docx`、`pdf`、`xlsx` 就是另外几个）：

```bash
npx skills add anthropics/skills --skill pptx
```

- 作者：Anthropic 官方。仓库：[anthropics/skills](https://github.com/anthropics/skills)

### 让 Agent 帮你看邮件：wicket

- **解决什么**：想让 Agent 帮忙整理邮件，又不放心把整个邮箱交给它。
- **什么时候用**：客服邮件、账单、验证码太多，想让它先读一遍、起草回复。
- **怎么装**：先[下载 Wicket](https://wicket.webkubor.online/#install)（Mac，Apple 芯片）并加好邮箱，再运行：

```bash
curl -fsSL https://wicket.webkubor.online/install-agent.sh | bash
```

- **装完这么说**：「申请 1 小时的读信权限，只看这个月的账单邮件，列一张表给我。」
- **先知道**：弹窗里会写它要看哪个邮箱、看多久，看清楚再点批准。邮件内容会发给你用的那个模型。这条安装命令没在这次实测里，照的是官方说明。
- 作者：站长自己做的。仓库：[webkubor/wicket](https://github.com/webkubor/wicket)，[工具介绍页](./tools/wicket.md)

---

## 整理和清理

东西堆多了，清一清。

### 清理没用的东西：deadcode-reaper-skill

- **解决什么**：项目做久了，废弃的代码、临时文件越堆越多，Agent 还老去读它们。
- **什么时候用**：项目做了一两个月，或者 Agent 开始翻出早就不用的旧东西。
- **怎么装**：

```bash
npx skills add webkubor/deadcode-reaper-skill
```

- **装完这么说**：「先只检查，不要删。把能清的列给我看。」
- **先知道**：它真的会删文件。先看清单，备份好了再同意。
- **最近改了什么**（2026-12-26）：怎么清理 worktree 变了。worktree 是同一个项目另开的一个工作文件夹，几个 Agent 同时干活时常用，用完容易忘了收。
  - 它现在默认只把这些文件夹列出来，不删。
  - 想让它帮着删，要自己接一个清理程序，由那个程序判断哪些能删。怎么接，让 Agent 读仓库里的 `SKILL.md`。
  - 接上以后，检查时只预演，告诉你会删哪些；你让它正式清理，才真的删。
- 作者：站长自己做的。仓库：[webkubor/deadcode-reaper-skill](https://github.com/webkubor/deadcode-reaper-skill)，[工具介绍页](./tools/deadcode-reaper-skill.md)

---

## 装完没反应？

直接复制给 Agent：

```text
我刚装了一个 skill，名字叫（写上名字）。帮我查三件事：装到哪个文件夹了、你能不能读到它、我该怎么说你才会用它。
读不到就告诉我是哪一步没成，先别重装。
```

很多 Agent 只在**新开对话**时读 skill。装完先关掉旧对话，开个新的试试。

---

## 下一步

- 命令看不懂：[认识 CLI](./about-cli.md)
- 装太多了想精简：[规矩加太多，反而卡住自己](./practice-too-many-rules.md)
- 更多工具：[开源工具箱](./tools/index.md)
