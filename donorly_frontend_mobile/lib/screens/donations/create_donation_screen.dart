import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:go_router/go_router.dart';
import '../../services/donation_service.dart';

class CreateDonationScreen extends StatefulWidget {
  const CreateDonationScreen({super.key});

  @override
  State<CreateDonationScreen> createState() => _CreateDonationScreenState();
}

class _CreateDonationScreenState extends State<CreateDonationScreen> {
  final _recipientController = TextEditingController();
  final _hospitalController = TextEditingController();
  String _selectedBloodGroup = 'A+';
  final List<String> _bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  DateTime? _selectedDate;

  void _submit() async {
    if (_recipientController.text.isEmpty || _hospitalController.text.isEmpty || _selectedDate == null) {
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Please fill all fields')));
      return;
    }

    final dateStr = "${_selectedDate!.year}-${_selectedDate!.month.toString().padLeft(2, '0')}-${_selectedDate!.day.toString().padLeft(2, '0')}";

    final service = context.read<DonationService>();
    final success = await service.createDonation(
      recipientName: _recipientController.text,
      bloodGroup: _selectedBloodGroup,
      hospitalName: _hospitalController.text,
      donationDate: dateStr,
    );

    if (success && mounted) {
      context.pop();
    } else if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(service.errorMessage ?? 'Failed to create donation')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Request Blood Donation')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            TextField(controller: _recipientController, decoration: const InputDecoration(labelText: 'Recipient Name')),
            const SizedBox(height: 16),
            TextField(controller: _hospitalController, decoration: const InputDecoration(labelText: 'Hospital Name')),
            const SizedBox(height: 16),
            DropdownButtonFormField<String>(
              initialValue: _selectedBloodGroup,
              decoration: const InputDecoration(labelText: 'Blood Group Needed'),
              items: _bloodGroups.map((bg) => DropdownMenuItem(value: bg, child: Text(bg))).toList(),
              onChanged: (value) {
                if (value != null) setState(() => _selectedBloodGroup = value);
              },
            ),
            const SizedBox(height: 16),
            ListTile(
              title: Text(_selectedDate == null ? 'Select Date' : 'Date: ${_selectedDate.toString().split(' ')[0]}'),
              trailing: const Icon(Icons.calendar_today),
              onTap: () async {
                final date = await showDatePicker(
                  context: context,
                  initialDate: DateTime.now(),
                  firstDate: DateTime(2000),
                  lastDate: DateTime(2100),
                );
                if (date != null) setState(() => _selectedDate = date);
              },
            ),
            const SizedBox(height: 24),
            Consumer<DonationService>(
              builder: (context, service, _) {
                return service.isLoading ? const CircularProgressIndicator() : ElevatedButton(onPressed: _submit, child: const Text('Submit Request'));
              },
            ),
          ],
        ),
      ),
    );
  }
}
