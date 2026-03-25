import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../services/reward_service.dart';

class RewardsScreen extends StatefulWidget {
  const RewardsScreen({super.key});

  @override
  State<RewardsScreen> createState() => _RewardsScreenState();
}

class _RewardsScreenState extends State<RewardsScreen> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<RewardService>().fetchHistory();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('HP Points History')),
      body: Consumer<RewardService>(
        builder: (context, service, _) {
          if (service.isLoading && service.rewards.isEmpty) {
            return const Center(child: CircularProgressIndicator());
          }

          if (service.rewards.isEmpty) {
            return const Center(child: Text('No rewards records found.'));
          }

          return ListView.builder(
            itemCount: service.rewards.length,
            itemBuilder: (context, index) {
              final rw = service.rewards[index];
              final isEarned = rw.transactionType == 'EARNED';
              return ListTile(
                leading: Icon(
                  isEarned ? Icons.arrow_upward : Icons.arrow_downward,
                  color: isEarned ? Colors.green : Colors.red,
                ),
                title: Text(rw.description),
                subtitle: Text(rw.createdAt),
                trailing: Text(
                  '${isEarned ? '+' : '-'}${rw.points} HP',
                  style: TextStyle(
                    fontWeight: FontWeight.bold,
                    color: isEarned ? Colors.green : Colors.red,
                    fontSize: 16,
                  ),
                ),
              );
            },
          );
        },
      ),
    );
  }
}
