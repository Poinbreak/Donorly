import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:go_router/go_router.dart';
import '../../services/donation_service.dart';

class DonationsScreen extends StatefulWidget {
  const DonationsScreen({super.key});

  @override
  State<DonationsScreen> createState() => _DonationsScreenState();
}

class _DonationsScreenState extends State<DonationsScreen> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<DonationService>().fetchDonations();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('My Donations'),
        actions: [
          IconButton(
            icon: const Icon(Icons.add),
            onPressed: () => context.push('/create-donation'),
          )
        ],
      ),
      body: Consumer<DonationService>(
        builder: (context, service, _) {
          if (service.isLoading && service.donations.isEmpty) {
            return const Center(child: CircularProgressIndicator());
          }

          if (service.errorMessage != null && service.donations.isEmpty) {
            return Center(child: Text(service.errorMessage!));
          }

          if (service.donations.isEmpty) {
            return const Center(child: Text('No donations recorded yet.'));
          }

          return ListView.builder(
            itemCount: service.donations.length,
            itemBuilder: (context, index) {
              final donation = service.donations[index];
              return Card(
                margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                child: ListTile(
                  title: Text('${donation.bloodGroup} for ${donation.recipientName}'),
                  subtitle: Text('${donation.hospitalName}\nDate: ${donation.donationDate}'),
                  trailing: Chip(label: Text(donation.status)),
                  isThreeLine: true,
                ),
              );
            },
          );
        },
      ),
    );
  }
}
