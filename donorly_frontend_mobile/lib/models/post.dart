import 'comment.dart';

class Post {
  final int id;
  final String author;
  final String content;
  final String? image;
  final String createdAt;
  final int likesCount;
  final bool isLiked;
  final List<Comment> comments;

  Post({
    required this.id,
    required this.author,
    required this.content,
    this.image,
    required this.createdAt,
    this.likesCount = 0,
    this.isLiked = false,
    this.comments = const [],
  });

  factory Post.fromJson(Map<String, dynamic> json) {
    var commentsList = <Comment>[];
    if (json['comments'] != null) {
      json['comments'].forEach((v) {
        commentsList.add(Comment.fromJson(v));
      });
    }

    return Post(
      id: json['id'],
      author: json['author'] ?? '',
      content: json['content'] ?? '',
      image: json['image'],
      createdAt: json['created_at'] ?? '',
      likesCount: json['likes_count'] ?? 0,
      isLiked: json['is_liked'] ?? false,
      comments: commentsList,
    );
  }

  Post copyWith({
    int? id,
    String? author,
    String? content,
    String? image,
    String? createdAt,
    int? likesCount,
    bool? isLiked,
    List<Comment>? comments,
  }) {
    return Post(
      id: id ?? this.id,
      author: author ?? this.author,
      content: content ?? this.content,
      image: image ?? this.image,
      createdAt: createdAt ?? this.createdAt,
      likesCount: likesCount ?? this.likesCount,
      isLiked: isLiked ?? this.isLiked,
      comments: comments ?? this.comments,
    );
  }
}
