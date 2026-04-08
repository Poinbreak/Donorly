import 'package:dio/dio.dart';
import 'package:flutter/foundation.dart';
import '../models/reward.dart';
import 'api_service.dart';

class RewardService extends ChangeNotifier {
  final ApiService apiService;
  List<Reward> rewards = [];
  bool isLoading = false;
  String? errorMessage;

  RewardService(this.apiService);

  Future<void> fetchHistory() async {
    _setLoading(true);
    try {
      final response = await apiService.dio.get('/rewards/history/');
      if (response.statusCode == 200) {
        final List<dynamic> data = response.data;
        rewards = data.map((json) => Reward.fromJson(json)).toList();
      }
    } on DioException catch (e) {
      _setError(e.response?.data?.toString() ?? e.message ?? "Failed to load reward history");
    } finally {
      _setLoading(false);
    }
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
