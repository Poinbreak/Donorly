import 'package:dio/dio.dart';
import 'package:flutter/foundation.dart';
import '../models/post.dart';
import 'api_service.dart';

class FeedService extends ChangeNotifier {
  final ApiService apiService;
  List<Post> posts = [];
  bool isLoading = false;
  String? errorMessage;

  FeedService(this.apiService);

  Future<void> fetchPosts() async {
    _setLoading(true);
    try {
      final response = await apiService.dio.get('/api/feed/posts/');
      if (response.statusCode == 200) {
        final List<dynamic> data = response.data;
        posts = data.map((json) => Post.fromJson(json)).toList();
      }
    } on DioException catch (e) {
      _setError(e.response?.data?.toString() ?? e.message ?? "Failed to load posts");
    } finally {
      _setLoading(false);
    }
  }

  Future<bool> createPost(String content) async {
    _setLoading(true);
    try {
      final response = await apiService.dio.post('/api/feed/posts/', data: {
        'content': content,
      });

      if (response.statusCode == 201) {
        posts.insert(0, Post.fromJson(response.data));
        notifyListeners();
        return true;
      }
      return false;
    } on DioException catch (e) {
      _setError(e.response?.data?.toString() ?? e.message ?? "Failed to create post");
      return false;
    } finally {
      _setLoading(false);
    }
  }

  Future<void> toggleLike(int postId) async {
    final index = posts.indexWhere((p) => p.id == postId);
    if (index == -1) return;

    final post = posts[index];
    final wasLiked = post.isLiked;
    
    // Optimistic update
    posts[index] = post.copyWith(
      isLiked: !wasLiked,
      likesCount: post.likesCount + (wasLiked ? -1 : 1),
    );
    notifyListeners();

    try {
      if (!wasLiked) {
        await apiService.dio.post('/api/feed/posts/$postId/like/');
      } else {
        await apiService.dio.delete('/api/feed/posts/$postId/like/');
      }
    } on DioException catch (_) {
      // Revert optimistic update
      posts[index] = post.copyWith(
        isLiked: wasLiked,
        likesCount: post.likesCount,
      );
      notifyListeners();
    }
  }

  Future<bool> addComment(int postId, String text) async {
    try {
      final response = await apiService.dio.post('/api/feed/posts/$postId/comment/', data: {
        'text': text,
      });
      if (response.statusCode == 201) {
        // Find existing post, wait actually creating a comment just returns the comment, we should probably refetch the post or append it.
        // Let's just refetch to get updated comments count/list properly for simplicity.
        await fetchPosts();
        return true;
      }
      return false;
    } on DioException catch (e) {
      _setError(e.response?.data?.toString() ?? e.message ?? "Failed to add comment");
      return false;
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
