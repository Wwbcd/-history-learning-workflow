from pathlib import Path
import argparse,shutil,json
parser=argparse.ArgumentParser(description='Install this skill into a selected Codex project, without overwriting an existing installation.')
parser.add_argument('--project',required=True)
args=parser.parse_args()
source=Path(__file__).resolve().parents[1]/'skills/history-learning-workflow'
project=Path(args.project).expanduser().resolve()
if not project.is_dir():parser.error('Target project directory must already exist')
target=project/'.agents/skills/history-learning-workflow'
if target.exists():parser.error('Skill already exists; refusing to overwrite: '+str(target))
shutil.copytree(source,target)
print(json.dumps({'installed':str(target),'scope':'project','global_configuration_changed':False},ensure_ascii=True))
