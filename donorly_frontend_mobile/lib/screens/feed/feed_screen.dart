import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:go_router/go_router.dart';
import '../../services/feed_service.dart';

class FeedScreen extends StatefulWidget {
  const FeedScreen({super.key});

  @override
  State<FeedScreen> createState() => _FeedScreenState();
}

class _FeedScreenState extends State<FeedScreen> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<FeedService>().fetchPosts();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Community Feed'),
        actions: [
          IconButton(
             icon: const Icon(Icons.refresh),
             onPressed: () => context.read<FeedService>().fetchPosts(),
          ),
          IconButton(
            icon: const Icon(Icons.create),
            onPressed: () => context.push('/create-post'),
          )
        ],
      ),
      body: Consumer<FeedService>(
        builder: (context, service, _) {
          if (service.isLoading && service.posts.isEmpty) {
            return const Center(child: CircularProgressIndicator());
          }

          if (service.errorMessage != null && service.posts.isEmpty) {
            return Center(child: Text(service.errorMessage!));
          }

          if (service.posts.isEmpty) {
            return const Center(child: Text('No posts yet! Be the first to post.'));
          }

          return RefreshIndicator(
            onRefresh: () => service.fetchPosts(),
            child: ListView.separated(
              itemCount: service.posts.length,
              separatorBuilder: (context, index) => const Divider(height: 1),
              itemBuilder: (context, index) {
                final post = service.posts[index];
                return Padding(
                  padding: const EdgeInsets.all(12.0),
                  child: Column(
                     crossAxisAlignment: CrossAxisAlignment.start,
                     children: [
                        Row(
                           children: [
                              CircleAvatar(child: Text(post.author.isNotEmpty ? post.author[0].toUpperCase() : '?')),
                              const SizedBox(width: 8),
                              Expanded(
                                 child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                       Text(post.author, style: const TextStyle(fontWeight: FontWeight.bold)),
                                       Text(post.createdAt, style: const TextStyle(fontSize: 12, color: Colors.grey)),
                                    ],
                                 )
                              )
                           ]
                        ),
                        const SizedBox(height: 12),
                        Text(post.content),
                        if (post.image != null) ...[
                           const SizedBox(height: 8),
                           Image.network(post.image!), // Usually better with cached_network_image
                        ],
                        const SizedBox(height: 8),
                        Row(
                           children: [
                              IconButton(
                                 icon: Icon(post.isLiked ? Icons.favorite : Icons.favorite_border, color: post.isLiked ? Colors.red : null),
                                 onPressed: () => service.toggleLike(post.id),
                              ),
                              Text('${post.likesCount}'),
                              const SizedBox(width: 16),
                              IconButton(
                                 icon: const Icon(Icons.comment_outlined),
                                 onPressed: () {
                                    // simple dialog for comments
                                    _showCommentsDialog(context, post.id, service);
                                 },
                              ),
                              Text('${post.comments.length}'),
                           ]
                        )
                     ],
                  ),
                );
              },
            ),
          );
        },
      ),
    );
  }

  void _showCommentsDialog(BuildContext context, int postId, FeedService service) {
     final post = service.posts.firstWhere((p) => p.id == postId);
     final controller = TextEditingController();

     showModalBottomSheet(
        context: context,
        isScrollControlled: true,
        builder: (bottomSheetContext) {
           return Padding(
             padding: EdgeInsets.only(
               bottom: MediaQuery.of(bottomSheetContext).viewInsets.bottom,
               left: 16, right: 16, top: 16,
             ),
             child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                   const Text('Comments', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 18)),
                   const Divider(),
                   if (post.comments.isEmpty)
                      const Padding(
                        padding: EdgeInsets.all(16.0),
                        child: Text('No comments yet.'),
                      )
                   else
                      ListView.builder(
                         shrinkWrap: true,
                         itemCount: post.comments.length,
                         itemBuilder: (c, i) => ListTile(
                            title: Text(post.comments[i].user, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                            subtitle: Text(post.comments[i].text),
                         )
                      ),
                   Row(
                      children: [
                         Expanded(child: TextField(controller: controller, decoration: const InputDecoration(hintText: 'Add a comment...'))),
                         IconButton(
                            icon: const Icon(Icons.send),
                            onPressed: () async {
                               if (controller.text.trim().isNotEmpty) {
                                  final text = controller.text.trim();
                                  controller.clear();
                                  await service.addComment(postId, text);
                                  // close bottom sheet since comments changed
                                  if (bottomSheetContext.mounted && Navigator.of(bottomSheetContext).canPop()) {
                                     Navigator.of(bottomSheetContext).pop();
                                  }
                               }
                            }
                         )
                      ]
                   ),
                   const SizedBox(height: 16),
                ]
             )
           );
        }
     );
  }
}
