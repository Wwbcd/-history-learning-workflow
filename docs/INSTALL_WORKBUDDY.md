# 在WorkBuddy中安装

2026-12-05在本机WorkBuddy 5.11.3实际查看：专家·技能·连接器→技能→添加技能→上传技能会打开“导入技能”窗口；提示文件夹或ZIP需包含SKILL.md，Markdown需含YAML技能名称与描述。当前仅凭这个UI不宣称支持任意Git仓库URL一键安装。

## 从代码仓库获取

1. 在仓库Release下载 history-learning-workflow-1.1.0-rc.1.zip；或clone仓库后运行 python scripts/package_skill.py，使用dist中生成的ZIP。
2. WorkBuddy中打开上述“导入技能”窗口，选择ZIP或Skill文件夹。包内应包括SKILL.md、references、assets、agents。
3. 阅读导入预览，确认名称为history-learning-workflow后安装。发现已有同名技能时先核对版本，避免覆盖来源不明的版本。
4. 新建任务，在输入框的技能选择器中选择这个Skill；当前界面提示通过“/”调用技能与指令。若选择器显示中文名，选择“历史情境学习工作流”；也可明确要求调用history-learning-workflow并读取其入口文件。
5. 提供材料和输出目录，先运行examples/once-avoid/request.txt中的同题材最小任务。

WorkBuddy使用自己的模型和工具，同一Skill不会保证不同模型输出完全相同。检查它是否实际读了SKILL.md、生成了新网页、保留了材料边界与学习者原话，而不是只检查技能名称出现在列表里。

## 模式与素材

文件读写或执行命令按WorkBuddy自身权限确认；不要把“可导入”写成“已端到端验证”。本仓库不包含付费生成服务、用户密钥或比赛美术。要生成参考级画面，请另行提供有权使用的图片或目标平台可用的生图工具。

实际导入/调用结果由本次测试的证据文件记录，发布前将结论同步到docs/VALIDATION.md。
