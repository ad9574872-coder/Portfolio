import os
import requests

sys_stdout = open(1, 'w', encoding='utf-8', closefd=False)

USERNAME = 'Ayushdutta123'
API_TOKEN = '0b4d0ca16f261259d2972741be468cd13dde0696'
API_BASE = f'https://www.pythonanywhere.com/api/v0/user/{USERNAME}/'
HEADERS = {'Authorization': f'Token {API_TOKEN}'}
DOMAIN = f'{USERNAME.lower()}.pythonanywhere.com'

print("🚀 Uploading files one by one...", file=sys_stdout)
for root, dirs, files in os.walk('.'):
    if '__pycache__' in root or '.git' in root or 'venv' in root or 'env' in root:
        continue
    for file in files:
        if file.endswith('.pyc') or file.endswith('.zip') or file.endswith('.pyc') or file == 'db.sqlite3':
            continue
        local_path = os.path.join(root, file)
        remote_path = f"/home/{USERNAME}/portfolio/" + os.path.relpath(local_path, '.').replace('\\', '/')
        
        with open(local_path, 'rb') as f:
            res = requests.post(f"{API_BASE}files/path{remote_path}", headers=HEADERS, files={'content': f})
        print(f"Uploaded {remote_path} - {res.status_code}", file=sys_stdout)

print("Reloading...", file=sys_stdout)
res = requests.post(f"{API_BASE}webapps/{DOMAIN}/reload/", headers=HEADERS)
print(f"Reload status: {res.status_code}", file=sys_stdout)
