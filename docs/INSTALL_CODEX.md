# 在Codex中安装

适用本地Codex环境。2026-12-05核对的OpenAI官方文档列出项目 .agents/skills 和用户 ~/.agents/skills 作为发现位置；旧安装工具也可能默认安装到 ~/.codex/skills，以具体版本的安装结果为准。推荐首次使用项目范围，避免重复安装同名Skill。

官方文档：https://learn.chatgpt.com/zh-Hans/docs/build-skills

## 从仓库安装

仓库发布后，把真实GitHub仓库URL交给Codex的内置skill-installer：

> 使用 $skill-installer，从这个仓库安装 skills/history-learning-workflow：<真实仓库URL>。请说明安装位置，然后确认能发现该Skill。

也可以先git clone仓库，再把 skills/history-learning-workflow 整个文件夹复制到你正在使用项目的 .agents/skills/history-learning-workflow。保持SKILL.md、references、assets和agents同级。

跨平台安装脚本：在仓库根目录运行 python scripts/install_codex_project.py --project <目标项目绝对路径>。脚本只创建项目范围副本，不会修改全局配置或覆盖同名Skill。

Codex会检测Skill变化；若未出现在列表中，重新打开会话或重启客户端。CLI/IDE可通过 /skills 或输入 $ 选择Skill；其他界面按其技能选择器操作。

显式调用：

> $history-learning-workflow 请依据我提供的材料和来源，为大学生制作一个可审核的最小历史情境学习网页。材料路径：……；学习问题：……；输出目录：……。

## 检查是否真正用到

确认助手实际读取了安装位置的SKILL.md及所需references，产物在新输出目录。只回答“我会使用”或打开旧网页不算一次真实调用。

如果只是要运行生成后的网页，浏览器即可；PyYAML只用于开发时的格式校验，不是普通用户依赖。

## 正式目录分发

OpenAI当前文档建议可复用的公开分发进一步封装成插件。这是可选的下一层安装体验；本仓库先交付可从Git仓库安装的标准Skill，不把“仓库已发布”和“已上架官方插件目录”混为一谈。插件元数据需按届时官方文档单独制作和验证。
