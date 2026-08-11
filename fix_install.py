import requests
import time

API_TOKEN = '0b4d0ca16f261259d2972741be468cd13dde0696'
USERNAME = 'Ayushdutta123'
API_BASE = f'https://www.pythonanywhere.com/api/v0/user/{USERNAME}/'
HEADERS = {'Authorization': f'Token {API_TOKEN}'}

def run_cmd():
    print("Starting console...")
    response = requests.post(f"{API_BASE}consoles/", headers=HEADERS, data={'executable': 'bash'})
    console_id = response.json()['id']
    
    print("Installing dependencies... waiting 120 seconds for it to finish.")
    requests.post(f"{API_BASE}consoles/{console_id}/send_input/", headers=HEADERS, data={'input': "pip3.10 install --user django pillow\n"})
    time.sleep(120)
    
    print("Reloading webapp...")
    requests.post(f"{API_BASE}webapps/{USERNAME.lower()}.pythonanywhere.com/reload/", headers=HEADERS)
    
    requests.delete(f"{API_BASE}consoles/{console_id}/", headers=HEADERS)
    print("Done.")

if __name__ == '__main__':
    run_cmd()
