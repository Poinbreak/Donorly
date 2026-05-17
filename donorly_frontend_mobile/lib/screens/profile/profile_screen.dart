import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../services/auth_service.dart';

class ProfileScreen extends StatefulWidget {
  const ProfileScreen({super.key});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  String _status = 'UNAVAILABLE';
  final List<String> _statuses = ['AVAILABLE', 'COOLDOWN', 'UNAVAILABLE'];

  @override
  void initState() {
    super.initState();
    final user = context.read<AuthService>().currentUser;
    if (user != null) {
      _status = user.availabilityStatus;
    }
  }

  void _updateStatus(String newStatus) async {
    final service = context.read<AuthService>();
    final success = await service.updateProfile(availabilityStatus: newStatus);

    if (success && mounted) {
      setState(() => _status = newStatus);
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Status updated successfully')));
    } else if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(service.errorMessage ?? 'Failed to update status')));
    }
  }

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AuthService>();
    final user = auth.currentUser;

    if (user == null) return const Scaffold(body: Center(child: Text('Not logged in')));

    return Scaffold(
      appBar: AppBar(title: const Text('My Profile')),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            ListTile(
               leading: const CircleAvatar(child: Icon(Icons.person)),
               title: Text('${user.firstName} ${user.lastName}'.trim().isEmpty ? user.username : '${user.firstName} ${user.lastName}'),
               subtitle: Text(user.phoneNumber),
            ),
            const Divider(),
            const Text('Donation Availability', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
            const SizedBox(height: 16),
            DropdownButtonFormField<String>(
              initialValue: _status,
              decoration: const InputDecoration(border: OutlineInputBorder(), labelText: 'Current Status'),
              items: _statuses.map((s) => DropdownMenuItem(value: s, child: Text(s))).toList(),
              onChanged: (val) {
                if (val != null && val != _status) {
                  _updateStatus(val);
                }
              },
            ),
            const SizedBox(height: 24),
            // Display other profile info
            Text('Blood Group: ${user.bloodGroup}', style: const TextStyle(fontSize: 16)),
            const SizedBox(height: 8),
            Text('HP Points: ${user.hemoglobinPoints}', style: const TextStyle(fontSize: 16)),
          ],
        ),
      ),
    );
  }
}
