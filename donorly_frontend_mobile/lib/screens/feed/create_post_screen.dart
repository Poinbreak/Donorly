import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:go_router/go_router.dart';
import '../../services/feed_service.dart';

class CreatePostScreen extends StatefulWidget {
  const CreatePostScreen({super.key});

  @override
  State<CreatePostScreen> createState() => _CreatePostScreenState();
}

class _CreatePostScreenState extends State<CreatePostScreen> {
  final _contentController = TextEditingController();

  void _submit() async {
    if (_contentController.text.trim().isEmpty) {
       ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Post content cannot be empty')));
       return;
    }

    final service = context.read<FeedService>();
    final success = await service.createPost(_contentController.text.trim());

    if (success && mounted) {
       context.pop();
    } else if (mounted) {
       ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(service.errorMessage ?? 'Failed to create post')));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
         title: const Text('Create Post'),
         actions: [
            TextButton(
               onPressed: _submit,
               child: const Text('POST', style: TextStyle(fontWeight: FontWeight.bold, color: Colors.white)),
            )
         ],
      ),
      body: Padding(
         padding: const EdgeInsets.all(16.0),
         child: Column(
            children: [
               TextField(
                  controller: _contentController,
                  maxLines: 5,
                  decoration: const InputDecoration(
                     hintText: 'Share your donation experience, or ask for help...',
                     border: InputBorder.none,
                  ),
               ),
               // Ignore image uploading for simplicity in MVP, but space reserved.
            ]
         )
      )
    );
  }
}
