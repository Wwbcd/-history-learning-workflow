from pathlib import Path
import zipfile,hashlib,json
root=Path(__file__).resolve().parents[1]
source=root/'skills/history-learning-workflow'
out=root/'dist';out.mkdir(exist_ok=True)
target=out/'history-learning-workflow-1.1.0-rc.1.zip'
if target.exists():raise SystemExit('Package already exists; refusing to replace it: '+str(target))
with zipfile.ZipFile(target,'w',compression=zipfile.ZIP_DEFLATED) as archive:
    for file in sorted(source.rglob('*')):
        if file.is_file():archive.write(file,file.relative_to(source).as_posix())
print(json.dumps({'archive':str(target),'sha256':hashlib.sha256(target.read_bytes()).hexdigest()},ensure_ascii=True))
