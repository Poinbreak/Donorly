class User {
  final int id;
  final String username;
  final String firstName;
  final String lastName;
  final String phoneNumber;
  final String email;
  final String bloodGroup;
  final String availabilityStatus;
  final int hemoglobinPoints;
  final bool isMobileVerified;
  final String? gender;
  final String? dateOfBirth;
  final String? address;
  final String? city;
  final String? state;
  final String? pincode;

  User({
    required this.id,
    required this.username,
    required this.firstName,
    required this.lastName,
    required this.phoneNumber,
    required this.email,
    required this.bloodGroup,
    required this.availabilityStatus,
    required this.hemoglobinPoints,
    required this.isMobileVerified,
    this.gender,
    this.dateOfBirth,
    this.address,
    this.city,
    this.state,
    this.pincode,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'],
      username: json['username'] ?? '',
      firstName: json['first_name'] ?? '',
      lastName: json['last_name'] ?? '',
      phoneNumber: json['phone_number'] ?? '',
      email: json['email'] ?? '',
      bloodGroup: json['blood_group'] ?? '',
      availabilityStatus: json['availability_status'] ?? 'UNAVAILABLE',
      hemoglobinPoints: json['hemoglobin_points'] ?? 0,
      isMobileVerified: json['is_mobile_verified'] ?? false,
      gender: json['gender'],
      dateOfBirth: json['date_of_birth'],
      address: json['address'],
      city: json['city'],
      state: json['state'],
      pincode: json['pincode'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'username': username,
      'first_name': firstName,
      'last_name': lastName,
      'phone_number': phoneNumber,
      'email': email,
      'blood_group': bloodGroup,
      'availability_status': availabilityStatus,
      'hemoglobin_points': hemoglobinPoints,
      'is_mobile_verified': isMobileVerified,
      'gender': gender,
      'date_of_birth': dateOfBirth,
      'address': address,
      'city': city,
      'state': state,
      'pincode': pincode,
    };
  }
}
