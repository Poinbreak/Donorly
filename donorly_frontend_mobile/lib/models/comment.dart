class Comment {
  final int id;
  final String user;
  final int post;
  final String text;
  final String createdAt;

  Comment({
    required this.id,
    required this.user,
    required this.post,
    required this.text,
    required this.createdAt,
  });

  factory Comment.fromJson(Map<String, dynamic> json) {
    return Comment(
      id: json['id'],
      user: json['user'] ?? '',
      post: json['post'] ?? 0,
      text: json['text'] ?? '',
      createdAt: json['created_at'] ?? '',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'user': user,
      'post': post,
      'text': text,
      'created_at': createdAt,
    };
  }
}
