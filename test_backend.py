import requests
import json

base_url = "http://127.0.0.1:8000/api/auth/"

# 1. Register
print("--- Testing Register ---")
register_url = base_url + "register/"
register_data = {
    "phone_number": "9988776655",
    "username": "test_script_user",
    "email": "test_script@example.com",
    "password": "password123",
    "blood_group": "O+"
}

try:
    response = requests.post(register_url, json=register_data)
    print(f"Status Code: {response.status_code}")
    print("Response Body:")
    print(response.text)
except Exception as e:
    print(f"Error connecting to backend register: {e}")

# 2. Login
print("\n--- Testing Login ---")
login_url = base_url + "login/"
login_data = {
    "phone_number": "9988776655",
    "password": "password123"
}

try:
    response = requests.post(login_url, json=login_data)
    print(f"Status Code: {response.status_code}")
    print("Response Body:")
    print(response.text)
except Exception as e:
    print(f"Error connecting to backend login: {e}")
