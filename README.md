# 历史情境学习工作流

history-learning-workflow 将有来源的历史材料，转为学习者能够观察、表达初判、自主核查材料、保留或修订理解的学习任务和网页样板。适合教师、课程设计者和内容创作者。

你提供历史材料及来源、面向的学习者、希望理解的问题、输出形式；AI协助设计和实现，人审核来源、逻辑、视觉和最终采用结果。

这是通用 Agent Skill，附有普通浏览器JS/CSS场景组件。它依赖目标助手的文件/编码能力；不自带史料库、AI接口或图片生成服务。没有现成美术时可以先制作功能性图示；精美手绘需要额外的素材与生成工具。

## 安装和调用

Codex：阅读 docs/INSTALL_CODEX.md。将 skills/history-learning-workflow 整个文件夹放入项目的 .agents/skills/ 后，用 $history-learning-workflow 显式调用。

WorkBuddy：阅读 docs/INSTALL_WORKBUDDY.md。下载仓库Release中的独立Skill ZIP，在“专家·技能·连接器→技能→添加技能→上传技能”导入后，使用输入框技能选择器选择，或在任务中明确点名。已在WorkBuddy 5.11.3完成ZIP导入与实际技能调用，并对新网页执行30项父代理浏览器检查；其他兼容范围见docs/VALIDATION.md。

第一次调用示例：

> 请使用 history-learning-workflow。材料在 examples/once-avoid/materials.json，学习者为大学生。围绕“同一避让行动，叙述、舍人评价和相如自述分别支持什么判断？”制作一个最小可运行网页，输出到新的 output/。让学习者主动初判或暂缓、自选材料核查、保留或修订或暂不判断，再回看本人记录。保留来源和材料边界，保存实际输入、原始产物及检查日志。

可复制 examples/once-avoid/request.txt 作为完整请求。安装后无需访问作者的本机文件，也无需先打开旧案例。

## 包含内容

- skills/history-learning-workflow：Skill入口、任务与证据模板、检查/美术/布局规范、可复用分层场景和全景组件。
- examples/once-avoid：同题材最小材料示例和请求，附文献链接；不含完整比赛作品或项目美术。
- scripts/install_codex_project.py：只安装到你指定的项目；拒绝覆盖已有同名Skill。
- scripts/package_skill.py：仅打包可安装Skill，ZIP根目录直接包含SKILL.md。
- docs：平台安装、方法说明及真实验证范围。

## 版本与许可

当前为1.1.0-rc.1公开发布候选。工作流本体沿用已审核1.0.0；新增界面元数据、仓库安装说明、示例和打包工具。

## 版本与许可

当前版本：1.1.0-rc.1（发布候选版）。

作者：Wwbcd。

本项目采用 MIT 许可证，允许使用、修改、再分发和商用，
使用者须保留版权与许可声明。详见 [LICENSE](LICENSE)。

示例史料保留原始来源；第三方内容遵循其自身的许可与归属。
当前没有授予开源许可，不能把此准备目录表述为已开源或已上线。发布前请完成PUBLICATION_STATUS.md中的三项信息。

## 反馈

发布后，可在仓库Issue中描述环境、输入、复现步骤和预期行为。请保留来源、原始产物与修订差异，避免把模型生成的候选当作史实结论。
