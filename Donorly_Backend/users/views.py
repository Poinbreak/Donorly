from rest_framework import views, status, generics, permissions
from rest_framework.response import Response
from django.contrib.auth import authenticate, login
from .models import User, OTPVerification
from .serializers import UserSerializer, RegisterSerializer, OTPVerifySerializer, LoginSerializer
import random

class RegisterView(views.APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            
            # Generate OTP
            otp_code = str(random.randint(100000, 999999))
            OTPVerification.objects.create(phone_number=user.phone_number, otp=otp_code)
            
            # Identify: In real world, send SMS here.
            print(f"DEBUG: OTP for {user.phone_number} is {otp_code}")

            return Response({
                "message": "User registered successfully. Please verify OTP.",
                "user": UserSerializer(user).data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class VerifyOTPView(views.APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = OTPVerifySerializer(data=request.data)
        if serializer.is_valid():
            phone = serializer.validated_data['phone_number']
            otp = serializer.validated_data['otp']
            
            try:
                verification = OTPVerification.objects.filter(phone_number=phone).last()
                if verification:
                    print(f"DEBUG: OTP verification attempt for {phone} - entered={otp}, expected={verification.otp}")
                else:
                    print(f"DEBUG: OTP verification attempt for {phone} - no OTP record found")

                if verification and verification.otp == otp and not verification.is_verified:
                    verification.is_verified = True
                    verification.save()
                    
                    user = User.objects.get(phone_number=phone)
                    user.is_mobile_verified = True
                    user.save()
                    
                    return Response({"message": "Phone number verified successfully."}, status=status.HTTP_200_OK)
                return Response({"error": "Invalid or expired OTP"}, status=status.HTTP_400_BAD_REQUEST)
            except User.DoesNotExist:
                 return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

from rest_framework.authtoken.models import Token

class LoginView(views.APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            phone = serializer.validated_data['phone_number']
            password = serializer.validated_data['password']
            
            user = authenticate(request, username=phone, password=password)
            
            if user:
                # Bypass mobile verification for testing purposes
                # if not user.is_mobile_verified:
                #     return Response({"error": "Mobile not verified."}, status=status.HTTP_403_FORBIDDEN)
                
                # Create or get token
                token, _ = Token.objects.get_or_create(user=user)
                
                login(request, user)
                return Response({
                    "message": "Login successful",
                    "user": UserSerializer(user).data,
                    "token": token.key
                }, status=status.HTTP_200_OK)
            return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user
