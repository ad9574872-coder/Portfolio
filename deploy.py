import os
import zipfile
import requests
import time
import sys

sys.stdout.reconfigure(encoding='utf-8')

USERNAME = 'Ayushdutta123'
API_TOKEN = '0b4d0ca16f261259d2972741be468cd13dde0696'
DOMAIN = f'{USERNAME.lower()}.pythonanywhere.com'
API_BASE = f'https://www.pythonanywhere.com/api/v0/user/{USERNAME}/'
HEADERS = {'Authorization': f'Token {API_TOKEN}'}
PYTHON_VERSION = 'python310'

def zip_project(zip_filename):
    print(f"📦 Zipping project...")
    with zipfile.ZipFile(zip_filename, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk('.'):
            if '__pycache__' in root or '.git' in root or 'venv' in root or 'env' in root:
                continue
            for file in files:
                if file.endswith('.pyc') or file == 'db.sqlite3' or file == zip_filename:
                    continue
                file_path = os.path.join(root, file)
                arcname = os.path.relpath(file_path, '.').replace('\\', '/')
                zipf.write(file_path, arcname)
    print("✅ Zipped successfully.")

def upload_file(zip_filename, remote_path):
    print(f"🚀 Uploading files...")
    url = f"{API_BASE}files/path{remote_path}"
    with open(zip_filename, 'rb') as f:
        response = requests.post(url, headers=HEADERS, files={'content': f})
    if response.status_code in [200, 201]:
        print("✅ Upload successful.")
    else:
        print(f"❌ Upload failed: {response.text}")
        exit(1)

def run_console_command(command, wait=30):
    print(f"⚙️  Running command on server: {command}")
    response = requests.post(f"{API_BASE}consoles/", headers=HEADERS, data={'executable': 'bash'})
    if response.status_code != 201:
        print(f"❌ Console error: {response.text}")
        return
    console_id = response.json()['id']
    
    # Wait for console to fully initialize
    time.sleep(15)
    
    requests.post(f"{API_BASE}consoles/{console_id}/send_input/", headers=HEADERS, data={'input': f"{command}\n"})
    
    # Wait for execution
    time.sleep(wait)
    requests.delete(f"{API_BASE}consoles/{console_id}/", headers=HEADERS)

def setup_webapp():
    print(f"🌐 Setting up WebApp for {DOMAIN}...")
    
    # 1. Create web app (will fail silently if already exists)
    requests.post(f"{API_BASE}webapps/", headers=HEADERS, data={
        'domain_name': DOMAIN,
        'python_version': PYTHON_VERSION
    })

    # 2. Configure WSGI file
    wsgi_content = f"""import os
import sys

path = '/home/{USERNAME}/portfolio'
if path not in sys.path:
    sys.path.insert(0, path)

os.environ['DJANGO_SETTINGS_MODULE'] = 'portfolio.settings'

from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()
"""
    wsgi_path = f"/var/www/{DOMAIN.replace('.', '_')}_wsgi.py"
    requests.post(f"{API_BASE}files/path{wsgi_path}", headers=HEADERS, files={'content': wsgi_content})
    print("✅ WSGI file configured.")

    # 3. Configure static files
    requests.post(f"{API_BASE}webapps/{DOMAIN}/static_files/", headers=HEADERS, json={
        'url': '/static/', 'path': f'/home/{USERNAME}/portfolio/static'
    })
    
def reload_webapp():
    print(f"🔄 Reloading {DOMAIN}...")
    response = requests.post(f"{API_BASE}webapps/{DOMAIN}/reload/", headers=HEADERS)
    if response.status_code == 200:
        print(f"🎉 SUCCESS! Your portfolio is LIVE at: https://{DOMAIN}/")
    else:
        print(f"⚠️ Reload failed: {response.text}")

if __name__ == "__main__":
    zip_name = 'portfolio_deploy.zip'
    remote_dir = f'/home/{USERNAME}/portfolio'
    remote_zip_path = f'/home/{USERNAME}/{zip_name}'
    
    try:
        zip_project(zip_name)
        upload_file(zip_name, remote_zip_path)
        
        # Unzip and install dependencies (django, pillow)
        extract_cmd = f"mkdir -p {remote_dir} && unzip -o {remote_zip_path} -d {remote_dir} && rm {remote_zip_path}"
        run_console_command(extract_cmd, wait=15)
        
        install_cmd = "pip3.10 install --user django pillow"
        run_console_command(install_cmd, wait=120)
        
        setup_webapp()
        reload_webapp()
        
    finally:
        if os.path.exists(zip_name):
            os.remove(zip_name)
