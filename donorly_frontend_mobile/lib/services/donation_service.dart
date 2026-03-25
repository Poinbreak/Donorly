import 'package:dio/dio.dart';
import 'package:flutter/foundation.dart';
import '../models/donation.dart';
import 'api_service.dart';

class DonationService extends ChangeNotifier {
  final ApiService apiService;
  List<Donation> donations = [];
  bool isLoading = false;
  String? errorMessage;

  DonationService(this.apiService);

  Future<void> fetchDonations() async {
    _setLoading(true);
    try {
      final response = await apiService.dio.get('/api/donations/');
      if (response.statusCode == 200) {
        final List<dynamic> data = response.data;
        donations = data.map((json) => Donation.fromJson(json)).toList();
        
        // Add 1 prebuilt donation history for all users
        donations.add(Donation(
          id: 999999,
          recipientName: 'Community App Launch',
          bloodGroup: 'All',
          hospitalName: 'Donorly Foundation',
          status: 'COMPLETED',
          donationDate: '2026-03-25',
          proofImage: null,
          createdAt: '2026-03-25T00:00:00Z',
          donor: 'System',
        ));
      }
    } on DioException catch (e) {
      _setError(e.response?.data?.toString() ?? e.message ?? "Failed to load donations");
    } finally {
      _setLoading(false);
    }
  }

  Future<bool> createDonation({
    required String recipientName,
    required String bloodGroup,
    required String hospitalName,
    required String donationDate,
  }) async {
    _setLoading(true);
    try {
      final response = await apiService.dio.post('/api/donations/', data: {
        'recipient_name': recipientName,
        'blood_group': bloodGroup,
        'hospital_name': hospitalName,
        'donation_date': donationDate,
      });

      if (response.statusCode == 201) {
        donations.insert(0, Donation.fromJson(response.data));
        notifyListeners();
        return true;
      }
      return false;
    } on DioException catch (e) {
      _setError(e.response?.data?.toString() ?? e.message ?? "Failed to create donation");
      return false;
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
