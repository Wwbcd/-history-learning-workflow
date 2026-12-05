from pathlib import Path
import ast,hashlib,json,re
import yaml
root=Path(__file__).resolve().parents[1]
skill=root/'skills/history-learning-workflow'
entry=(skill/'SKILL.md').read_text(encoding='utf-8')
front=yaml.safe_load(entry.split('---',2)[1])
assert front['name']=='history-learning-workflow' and isinstance(front['description'],str)
ui=yaml.safe_load((skill/'agents/openai.yaml').read_text(encoding='utf-8'))['interface']
assert '$history-learning-workflow' in ui['default_prompt']
assert 25<=len(ui['short_description'])<=64
links=[];machine=[]
for file in skill.rglob('*'):
    if not file.is_file():continue
    text=file.read_text(encoding='utf-8')
    if re.search(r'[A-Za-z]:[\\/]|/Users/|file://|127\.0\.0\.1',text):machine.append(str(file.relative_to(skill)))
    if file.suffix=='.md':
        for target in re.findall(r'\[[^\]]*\]\(([^)]+)\)',text):
            if target.startswith(('https:','http:','#')):continue
            resolved=(file.parent/target.split('#')[0]).resolve()
            assert resolved.is_relative_to(skill.resolve()) and resolved.is_file(),(file,target)
            links.append(target)
assert not machine,machine
for file in (root/'scripts').glob('*.py'):ast.parse(file.read_text(encoding='utf-8'))
files={f.relative_to(skill).as_posix():hashlib.sha256(f.read_bytes()).hexdigest() for f in sorted(skill.rglob('*')) if f.is_file()}
print(json.dumps({'skill_files':len(files),'relative_links':len(links),'machine_paths':machine,'python_syntax':'passed','sha256':files},ensure_ascii=True,indent=2))
