import requests

login_url = ('https://vtop.vit.ac.in/vtop/login')
secure_url=('https://vtop.vit.ac.in/vtop/content')

payload = {
    'username' : 'SUKRUTA0506',
    'password' : 'UCBerkeley12^'
}

r = requests.post(login_url,data=payload)
print(r.text)