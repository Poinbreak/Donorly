class Reward {
  final int id;
  final String user;
  final int points;
  final String transactionType;
  final String description;
  final String createdAt;

  Reward({
    required this.id,
    required this.user,
    required this.points,
    required this.transactionType,
    required this.description,
    required this.createdAt,
  });

  factory Reward.fromJson(Map<String, dynamic> json) {
    return Reward(
      id: json['id'],
      user: json['user'] ?? '',
      points: json['points'] ?? 0,
      transactionType: json['transaction_type'] ?? 'EARNED',
      description: json['description'] ?? '',
      createdAt: json['created_at'] ?? '',
    );
  }
}
