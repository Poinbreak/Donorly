import 'package:dio/dio.dart';
import 'package:flutter/foundation.dart';
import '../models/user.dart';
import 'api_service.dart';

class AuthService extends ChangeNotifier {
  final ApiService apiService;
  User? currentUser;
  bool isLoading = false;
  String? errorMessage;

  AuthService(this.apiService);

  Future<bool> register({
    required String phoneNumber,
    required String username,
    required String email,
    required String password,
    required String bloodGroup,
  }) async {
    _setLoading(true);
    try {
      final response = await apiService.dio.post('/api/auth/register/', data: {
        'phone_number': phoneNumber,
        'username': username,
        'email': email,
        'password': password,
        'blood_group': bloodGroup,
      });

      if (response.statusCode == 201) {
        currentUser = User.fromJson(response.data['user']);
        notifyListeners();
        return true;
      }
      return false;
    } on DioException catch (e) {
      _setError(e.response?.data?.toString() ?? e.message ?? "Registration failed");
      return false;
    } finally {
      _setLoading(false);
    }
  }

  Future<bool> verifyOtp(String phoneNumber, String otp) async {
    _setLoading(true);
    try {
      final response = await apiService.dio.post('/api/auth/verify-otp/', data: {
        'phone_number': phoneNumber,
        'otp': otp,
      });

      if (response.statusCode == 200) {
        return true;
      }
      return false;
    } on DioException catch (e) {
      _setError(e.response?.data?.toString() ?? e.message ?? "OTP verification failed");
      return false;
    } finally {
      _setLoading(false);
    }
  }

  Future<bool> login(String phoneNumber, String password) async {
    _setLoading(true);
    try {
      final response = await apiService.dio.post('/api/auth/login/', data: {
        'phone_number': phoneNumber,
        'password': password,
      });

      if (response.statusCode == 200) {
        final token = response.data['token'];
        apiService.setToken(token);
        currentUser = User.fromJson(response.data['user']);
        notifyListeners();
        return true;
      }
      return false;
    } on DioException catch (e) {
      _setError(e.response?.data?.toString() ?? e.message ?? "Login failed");
      return false;
    } finally {
      _setLoading(false);
    }
  }

  Future<bool> updateProfile({required String availabilityStatus}) async {
    _setLoading(true);
    try {
      final response = await apiService.dio.patch('/api/auth/profile/', data: {
        'availability_status': availabilityStatus,
      });

      if (response.statusCode == 200) {
        currentUser = User.fromJson(response.data);
        notifyListeners();
        return true;
      }
      return false;
    } on DioException catch (e) {
      _setError(e.response?.data?.toString() ?? e.message ?? "Failed to update profile");
      return false;
    } finally {
      _setLoading(false);
    }
  }

  void logout() {
    apiService.clearToken();
    currentUser = null;
    notifyListeners();
  }

  void _setLoading(bool value) {
    isLoading = value;
    errorMessage = null;
    notifyListeners();
  }

  void _setError(String message) {
    errorMessage = message;
    notifyListeners();
  }
}
