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
    
    time.sleep(10)
    print("Running manage.py check...")
    requests.post(f"{API_BASE}consoles/{console_id}/send_input/", headers=HEADERS, data={'input': "python3.10 /home/Ayushdutta123/portfolio/manage.py check\n"})
    time.sleep(10)
    
    output = requests.get(f"{API_BASE}consoles/{console_id}/get_latest_output/", headers=HEADERS).json()['output']
    print("OUTPUT:\n", output)
    
    requests.delete(f"{API_BASE}consoles/{console_id}/", headers=HEADERS)

if __name__ == '__main__':
    run_cmd()
