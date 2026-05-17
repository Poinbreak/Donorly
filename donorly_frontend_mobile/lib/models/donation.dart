class Donation {
  final int id;
  final String donor; // Username of donor
  final String recipientName;
  final String bloodGroup;
  final String hospitalName;
  final String status;
  final String donationDate;
  final String? proofImage;
  final String createdAt;

  Donation({
    required this.id,
    required this.donor,
    required this.recipientName,
    required this.bloodGroup,
    required this.hospitalName,
    required this.status,
    required this.donationDate,
    this.proofImage,
    required this.createdAt,
  });

  factory Donation.fromJson(Map<String, dynamic> json) {
    return Donation(
      id: json['id'],
      donor: json['donor'] ?? '',
      recipientName: json['recipient_name'] ?? '',
      bloodGroup: json['blood_group'] ?? '',
      hospitalName: json['hospital_name'] ?? '',
      status: json['status'] ?? 'REQUESTED',
      donationDate: json['donation_date'] ?? '',
      proofImage: json['proof_image'],
      createdAt: json['created_at'] ?? '',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'donor': donor,
      'recipient_name': recipientName,
      'blood_group': bloodGroup,
      'hospital_name': hospitalName,
      'status': status,
      'donation_date': donationDate,
      // 'proof_image': proofImage, // Typically handle images via FormData if creating/updating
      'created_at': createdAt,
    };
  }
}
