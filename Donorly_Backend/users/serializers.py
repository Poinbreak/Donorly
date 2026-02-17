from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import OTPVerification

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'phone_number', 'email', 'blood_group', 'availability_status', 'hemoglobin_points', 'is_mobile_verified', 'gender', 'date_of_birth', 'address', 'city', 'state', 'pincode']
        read_only_fields = ['id', 'hemoglobin_points', 'is_mobile_verified']

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['phone_number', 'username', 'email', 'password', 'blood_group']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email'),
            phone_number=validated_data['phone_number'],
            password=validated_data['password'],
            blood_group=validated_data.get('blood_group'),
            is_active=True # We will handle mobile verification separately, but let them login for now or lock strictly?
                           # Requirement says OTP for first time verification.
                           # Let's keep is_active=True but is_mobile_verified=False.
        )
        return user

class OTPVerifySerializer(serializers.Serializer):
    phone_number = serializers.CharField()
    otp = serializers.CharField(max_length=6)

class LoginSerializer(serializers.Serializer):
    phone_number = serializers.CharField()
    password = serializers.CharField(write_only=True)
