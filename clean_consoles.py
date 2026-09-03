import requests

API_TOKEN = '0b4d0ca16f261259d2972741be468cd13dde0696'
USERNAME = 'Ayushdutta123'
API_BASE = f'https://www.pythonanywhere.com/api/v0/user/{USERNAME}/'
HEADERS = {'Authorization': f'Token {API_TOKEN}'}

consoles = requests.get(f"{API_BASE}consoles/", headers=HEADERS).json()
for c in consoles:
    print(f"Deleting console {c['id']}...")
    requests.delete(f"{API_BASE}consoles/{c['id']}/", headers=HEADERS)
    
print("All consoles deleted.")
