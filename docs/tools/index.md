---
title: 开源工具箱 · webkubor 全部项目
description: webkubor 公开仓库索引：免费图床、密钥管理、终端诊断、Mac 邮箱、短视频、浏览器自动化等，按使用场景组织，含中文名与关键词，方便搜索。
head:
  - - meta
    - name: keywords
      content: 开源工具,免费图床,GitHub 图床,图片托管,密钥管理,终端诊断,AI 编程工具,免费工具,webkubor,工具箱
---

# 🧰 开源工具箱

> 收录 webkubor 和旗下几个组织的公开仓库。先按问题找工具，再到仓库查看完整说明和具体使用条件。
>
> 每个仓库都有单独的介绍页；站内可搜索「免费图床」「密钥管理」「前端报错定位」等词。

---

## 看 Skill 的真实作品

[品牌设计 Skill 实战](/docs/brand-design)：这个站的标识如何从品牌色、概念到四款候选，再到深浅 SVG 和小尺寸检查。可直接看成果，也可 [安装开源 Skill](https://github.com/webkubor/logo-brand-designer)。

## 先选方向：出图、DSH、本地网关

| 你想做什么 | 推荐阅读顺序 |
|---|---|
| 第一次做 AI 配图 / 封面 | [MUSE 出第一张图](https://docs.museav.top/start/first-image) → [MUSE AV 网页](https://museav.top)；要终端批量处理再看 [museav-cli](./museav-cli.md) |
| 用 DSH 管理模型 | [DSH 模型管理插件](./dsh-llm-hub.md)，需要素材与主题再看 [素材库](./dsh-museav-assets.md)、[Bloom 主题](./dsh-bloom-theme.md) |
| 找该装哪个命令行工具 | [SuperCLI 工具目录](https://supercli.site) —— 按用途和厂商搜，带 Stars 快照排名 |
| 用本地网关统一接模型 | [magpie 三阶段上手教程](/docs/magpie) → [上下文精简插件 fovea](./fovea.md) |
| 先了解作者做过什么 | [webkubor 博客文章](https://webkubor.online/articles) → [关于我们与客服](/docs/about) |

想让人根据你的设备和目标推荐工具？[到关于我们页扫码咨询](/docs/about#卡住了-直接问)，备注「来自小白看板 + 你的用途」。**基础答疑免费；选择工具不要求先加客服。**

> 💡 **为什么工具目录也放客服入口？** 同叫“出图”，做一张封面和让 Agent 批量出图，合适的入口不同；DSH 插件也要按你已有的环境选。先自助看对应说明，遇到不确定的组合再带着问题咨询。

## 🔍 按你要解决的问题找

| 你遇到的问题 | 工具 | 一句话 |
|---|---|---|
| 图片想放网上，但不想买服务器 | [**免费图床 free-imgbed**](./free-imgbed.md) | 一个 GitHub 仓库就是一台图床，jsDelivr 自动做全球 CDN |
| 密码 / API Key 写在文件里不安全 | [**密钥库 kyvault**](./kyvault.md) | 加密存密钥，环境变量注入，Agent 碰不到明文 |
| 命令明明装了却报找不到 | [**PATH 诊断 path-guard**](./path-guard.md) | 查出实际跑的是哪个二进制、哪个旧版在挡路 |
| 想知道这个月 Claude 花了多少 | [**用量状态栏 claude-usage-statusline**](./claude-usage-statusline.md) | 终端实时显示 token 用量与花费 |
| AI 写的前端报错了，但页面一片空白 | [**前端自愈遥测 vite-plugin-agent-eyes**](./vite-plugin-agent-eyes.md) | 把错误时的 DOM 快照和截图攒给 Agent 读 |
| 想给自己的开源项目做体检 | [**体检报告 scorecard**](./scorecard.md) | 输出带证据的成熟度报告和整改清单 |
| 代码越写越臃肿，上下文不够用 | [**死代码清理 deadcode-reaper-skill**](./deadcode-reaper-skill.md) | 自动找出并清掉没人用的代码 |
| 不懂 Git，又要跟别人一起做项目 | [**开发协作 dev-skills**](./dev-skills.md) | 说中文就能开分支、解冲突、发版，做页面的技能也在里面 |
| 验证码要在好几个邮箱里翻 | [**Mac 邮箱 wicket**](./wicket.md) | 多账号一起搜，验证码一点就复制 |
| AI 编程套餐太多，不知道哪个划算 | [**套餐比价 TokenPlan**](./awesome-coding-plan.md) | 各家套餐和 API 价格放一起比 |
| 想做 AI 对话界面但流式输出总乱 | [**流式接收包 ai-sse-kit**](./ai-sse-kit.md) | SSE 分帧、协议适配、可取消的消息 patch |
| 记不住命令行工具叫什么 | [**CLI 工具目录 supercli**](./supercli.md) | 按用途搜 CLI，带社区 Stars 排名 |
| 要让 Agent 自己动手操作网页 | [**轻量浏览器 lite-browser**](./lite-browser.md) | 给 Agent 一个单独的浏览器，跟你自己的分开 |
| 做视频 / 做图 / 做音乐 | [短视频工作台 muse·tv](./muse-tv.md)、[配图生成](./museav-cli.md)、[简谱编辑器](./jianpu-editor.md) | 按你要做的东西挑一个 |
| 写作 / 表情包 / 聊天图 / 壁纸 | [写作规范](./writing-standard-skills.md)、[表情包](./charmoji-sticker-skill.md)、[聊天图](./chat-mood-gen.md)、[壁纸](./wallpaper-generator.md) | 内容创作顺手工具 |

---

## 🗂️ 全部分类

> 按用途分，名字跟 [Skills 清单](../skills.md)是同一套。每个工具只放一处。

### 写东西

可以直接装的 Skill：[Skills 清单 · 写东西](../skills.md#写东西)

| 工具 | 是什么 |
|---|---|
| [**writing-standard-skills** 写作规范](./writing-standard-skills.md) | 让 AI 写出来的中文更像人写的 |
| [**typora-Bloom-theme** Typora Bloom 主题集](./typora-Bloom-theme.md) | 24 套明暗 Markdown 写作主题 |

### 做图和设计

可以直接装的 Skill：[Skills 清单 · 做图和设计](../skills.md#做图和设计)

| 工具 | 是什么 |
|---|---|
| [**museav-cli** 终端出图](./museav-cli.md) | 命令行生成配图与封面；网页端 [museav.top](https://museav.top)，手册 [docs.museav.top](https://docs.museav.top) |
| [**logo-brand-designer** Logo 设计器](./logo-brand-designer.md) | 生成规范化 SVG 标识与设计 token |
| [**charmoji-sticker-skill** 表情包](./charmoji-sticker-skill.md) | 把 IP 形象做成微信表情包 |
| [**chat-mood-gen** 聊天效果图](./chat-mood-gen.md) | 生成微信聊天截图式配图 |
| [**wallpaper-generator** 壁纸编辑器](./wallpaper-generator.md) | 做桌面 / 手机壁纸，可加水印 |
| [**free-imgbed** 免费图床](./free-imgbed.md) | GitHub 仓库当图床，jsDelivr 做全球 CDN，CI 卡住体积红线 |

### 做视频和音乐

| 工具 | 是什么 |
|---|---|
| [**muse-tv** 短剧与短视频工作台](./muse-tv.md) | Mac 桌面 App，前身是 reel-kit |
| [**jianpu-editor** 简谱编辑器](./jianpu-editor.md) | 在网页上写简谱，能回放、能导出 |

### 写代码和协作

可以直接装的 Skill：[Skills 清单 · 写代码和协作](../skills.md#写代码和协作)

| 工具 | 是什么 |
|---|---|
| [**dev-skills** 开发协作](./dev-skills.md) | 中文开分支、解冲突、提 PR、发版，加上需求和 UI 技能 |
| [**vite-plugin-agent-eyes** 前端自愈遥测](./vite-plugin-agent-eyes.md) | 错误日志 + DOM 快照 + 截图，交给 Agent 自己看 |
| [**vite-plugin-refresh-guard** 刷新检测](./vite-plugin-refresh-guard.md) | 部署后用户没更新？强制检测版本 |
| [**ai-sse-kit** 流式接收](./ai-sse-kit.md) | SSE 分帧与消息 patch，前端直接用 |
| [**ai-orb** AI 状态球](./ai-orb.md) | 会表态的状态指示组件，纯 SVG 零依赖 |
| [**scorecard** 项目体检](./scorecard.md) | 开源项目成熟度体检报告 |

### 办公和邮件

可以直接装的 Skill：[Skills 清单 · 办公和邮件](../skills.md#办公和邮件)

| 工具 | 是什么 |
|---|---|
| [**wicket** Mac 邮箱](./wicket.md) | 你和 Agent 共用的邮箱，权限由你批 |
| [**im-notify-kit** 飞书企微通知](./im-notify-kit.md) | 构建完成后推到飞书 / 企业微信 |

### 整理和清理

可以直接装的 Skill：[Skills 清单 · 整理和清理](../skills.md#整理和清理)

| 工具 | 是什么 |
|---|---|
| [**deadcode-reaper-skill** 死代码清理](./deadcode-reaper-skill.md) | 找出并移除没人引用的代码 |
| [**skillhub** 本机 skill 清单](./skillhub.md) | 看装了哪些 skill、从哪来、有没有在用 |

### 省钱和看用量

| 工具 | 是什么 |
|---|---|
| [**awesome-coding-plan** 套餐比价](./awesome-coding-plan.md) | AI 编程套餐与 API 价格对比 |
| [**claude-usage-statusline** 用量状态栏](./claude-usage-statusline.md) | 终端实时显示 Claude Code 的用量与花费 |
| [**dsh-llm-hub** 模型管理](./dsh-llm-hub.md) | 模型接入、额度查询与余额监控 |
| [**harnessweight** Agent 用量称重](./harnessweight.md) | 看每个 Agent 各花了多少 token |
| [**fovea** magpie 上下文精简](./fovea.md) | 近的对话留全，远的精简，少花额度 |

### 密钥和装软件

| 工具 | 是什么 |
|---|---|
| [**kyvault** 密钥库](./kyvault.md) | AES-256-GCM 加密存密钥，环境变量注入子进程 |
| [**path-guard** PATH 诊断](./path-guard.md) | 查清实际执行的二进制与版本冲突 |
| [**supercli** CLI 目录](./supercli.md) | 按用途搜命令行工具；站点 [supercli.site](https://supercli.site) |

### 给 Agent 添帮手

| 工具 | 是什么 |
|---|---|
| [**lite-browser** 浏览器自动化](./lite-browser.md) | 给 Agent 的单独浏览器，有桌面预览版 |
| [**mlx-vlm-kit** 本地视觉模型](./mlx-vlm-kit.md) | 在 Apple Silicon 上离线跑视觉理解 |
| [**dsh-museav-assets** 素材库插件](./dsh-museav-assets.md) | 把素材库接进 DSH 工作台 |
| [**dsh-bloom-theme** 终端主题](./dsh-bloom-theme.md) | DSH 终端配色主题 |

### 站长的网站

| 工具 | 是什么 |
|---|---|
| [**webkubor** 个人工具总站](./webkubor.md) | 我所有项目的入口页 |
| [**xiaobai-kanban** 小白看板](./xiaobai-kanban.md) | 就是你正在看的这个站 |

### ⚠️ 已下线或并入别处

| 工具 | 现在怎么办 |
|---|---|
| ui-craft、pr-contributor-skill、release-sync-skill | 并进了 [dev-skills](./dev-skills.md) |
| reel-kit | 变成了 [muse-tv](./muse-tv.md) |
| dsh-env-inspector | 改用 [path-guard](./path-guard.md) |
| voxflow | [仓库](https://github.com/xianling-music/voxflow)已归档，还能看，不再更新 |
| facet、meridian、plugins、device-passport、suno-publisher、decision-flow | 公开仓库已下线，介绍页一并撤掉 |

---

## 为什么做这些

不是为了凑数。每一个都对应一个真实卡住的时刻：

- 教程里写「把图片放到图床」，结果读者卡在「图床怎么建」→ 于是有了 `free-imgbed`
- 教程里写「配置 API Key」，结果读者把密钥写进了 `.env` 被 AI 读走 → 于是有了 `kyvault`
- 教程里说「装好了」，结果读者跑出来是旧版本 → 于是有了 `path-guard`

想了解教程、答疑与服务方式 → [关于我们](/docs/about)。各项目的使用条件以其仓库说明为准。

---

## 相关

- 📚 [回到小白看板目录](/catalog)
- 🧭 [小白入门教程](/docs/what-is-agent)
- 💬 [卡住了？联系我们](/docs/about#卡住了-直接问)
