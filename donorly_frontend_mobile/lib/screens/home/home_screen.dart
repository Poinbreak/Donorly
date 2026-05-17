import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:go_router/go_router.dart';
import '../../services/auth_service.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final authService = context.watch<AuthService>();
    final user = authService.currentUser;

    return Scaffold(
      appBar: AppBar(
        title: const Text('Donorly Dashboard'),
        actions: [
          IconButton(
            icon: const Icon(Icons.logout),
            onPressed: () {
              authService.logout();
            },
          )
        ],
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            Card(
              color: Colors.red.shade50,
              child: Padding(
                padding: const EdgeInsets.all(16.0),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Welcome, ${user?.firstName ?? user?.username ?? "User"}!', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                        const SizedBox(height: 8),
                        Text('Blood Group: ${user?.bloodGroup ?? "Unknown"}'),
                        Text('Status: ${user?.availabilityStatus ?? "UNAVAILABLE"}'),
                      ],
                    ),
                    Column(
                      children: [
                        const Text('HP Points', style: TextStyle(fontWeight: FontWeight.bold)),
                        Text('${user?.hemoglobinPoints ?? 0}', style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Colors.red)),
                      ],
                    )
                  ],
                ),
              ),
            ),
            const SizedBox(height: 24),
            Expanded(
              child: GridView.count(
                crossAxisCount: 2,
                crossAxisSpacing: 16,
                mainAxisSpacing: 16,
                children: [
                  _buildActionCard(
                    context,
                    icon: Icons.bloodtype,
                    title: 'My Donations',
                    onTap: () => context.push('/donations'),
                  ),
                  _buildActionCard(
                    context,
                    icon: Icons.add_circle,
                    title: 'Request Blood',
                    onTap: () => context.push('/create-donation'),
                  ),
                  _buildActionCard(
                    context,
                    icon: Icons.forum,
                    title: 'Community Feed',
                    onTap: () => context.push('/feed'),
                  ),
                  _buildActionCard(
                    context,
                    icon: Icons.person,
                    title: 'My Profile',
                    onTap: () => context.push('/profile'),
                  ),
                  _buildActionCard(
                    context,
                    icon: Icons.star,
                    title: 'HP Rewards',
                    onTap: () => context.push('/rewards'),
                  ),
                ],
              ),
            )
          ],
        ),
      ),
    );
  }

  Widget _buildActionCard(BuildContext context, {required IconData icon, required String title, required VoidCallback onTap}) {
    return InkWell(
      onTap: onTap,
      child: Card(
        elevation: 4,
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, size: 48, color: Colors.red),
            const SizedBox(height: 8),
            Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
          ],
        ),
      ),
    );
  }
}

