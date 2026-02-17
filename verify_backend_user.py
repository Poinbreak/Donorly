import os
import django
import sys

# Add the project directory to sys.path so we can import modules
project_path = os.path.join(os.getcwd(), 'Donorly_Backend')
sys.path.append(project_path)

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Donorly_Backend.settings')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()
target_phone = '9988776655'

try:
    user = User.objects.get(phone_number=target_phone)
    if not user.is_mobile_verified:
        user.is_mobile_verified = True
        user.save()
        print(f"SUCCESS: User {target_phone} has been manually verified.")
    else:
        print(f"INFO: User {target_phone} was already verified.")
except User.DoesNotExist:
    print(f"ERROR: User with phone number {target_phone} not found. Please run the registration script first.")
