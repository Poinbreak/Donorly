# Database Schema Documentation

This document outlines the data models, their attributes, and relationships within the Donorly application.

## 1. **Users App (`users`)**

### Model: `User`
Extends Django's `AbstractUser` to include additional profile information specific to blood donation context.

**Attributes:**
- `phone_number` (CharField): Primary contact number. Unique. Used as the `USERNAME_FIELD`.
- `blood_group` (CharField): User's blood group (e.g., A+, O-). Choices defined in `BLOOD_GROUP_CHOICES`.
- `gender` (CharField): User's gender (Male, Female, Other).
- `date_of_birth` (DateField): User's date of birth.
- `address` (TextField): Full address.
- `city` (CharField): City of residence.
- `state` (CharField): State of residence.
- `pincode` (CharField): Postal code.
- `availability_status` (CharField): Current availability for donation. Defaults to 'UNAVAILABLE'.
  - Choices: `AVAILABLE`, `COOLDOWN`, `UNAVAILABLE`
- `hemoglobin_points` (IntegerField): Gamification points earned through donations. Default: 0.
- `is_mobile_verified` (BooleanField): Status of mobile number verification via OTP. Default: False.
- Plus standard fields from `AbstractUser` (`username`, `email`, `password`, `first_name`, `last_name`, etc.).

**Relationships:**
- **Reverse Relationships**:
    - `donations`: One-to-Many with `Donation` model.
    - `posts`: One-to-Many with `Post` model.
    - `likes`: One-to-Many with `Like` model.
    - `comments`: One-to-Many with `Comment` model.
    - `rewards`: One-to-Many with `RewardTransaction` model.

### Model: `OTPVerification`
Stores OTPs for phone number verification.

**Attributes:**
- `phone_number` (CharField): The phone number associated with the OTP.
- `otp` (CharField): The 6-digit One-Time Password.
- `created_at` (DateTimeField): Timestamp when the OTP was generated.
- `is_verified` (BooleanField): Status of the verification attempt. Default: False.

---

## 2. **Donations App (`donations`)**

### Model: `Donation`
Represents a blood donation request or record.

**Attributes:**
- `donor` (ForeignKey): Link to the `User` who is creating the donation request/record.
- `recipient_name` (CharField): Name of the person receiving the blood.
- `blood_group` (CharField): Blood group required/donated.
- `hospital_name` (CharField): Name of the hospital or location.
- `status` (CharField): Current status of the donation.
  - Choices: `REQUESTED`, `COMPLETED`, `CANCELLED`. Default: `REQUESTED`.
- `donation_date` (DateField): Date of the donation.
- `proof_image` (ImageField): Optional image upload for verification (e.g., certificate).
- `created_at` (DateTimeField): Timestamp when the record was created.

**Relationships:**
- **Foreign Key**: `donor` -> `User` model (On Delete: Cascade).

---

## 3. **Feed App (`feed`)**

### Model: `Post`
Represents a community feed post shared by a user.

**Attributes:**
- `author` (ForeignKey): Link to the `User` who created the post.
- `content` (TextField): Text content of the post.
- `image` (ImageField): Optional image attachment for the post.
- `created_at` (DateTimeField): Timestamp when the post was created.

**Relationships:**
- **Foreign Key**: `author` -> `User` model (On Delete: Cascade).
- **Reverse Relationships**:
    - `likes`: One-to-Many with `Like` model.
    - `comments`: One-to-Many with `Comment` model.

### Model: `Like`
Represents a 'like' on a post by a user.

**Attributes:**
- `user` (ForeignKey): Link to the `User` who liked the post.
- `post` (ForeignKey): Link to the `Post` being liked.
- `created_at` (DateTimeField): Timestamp when the like occurred.

**Relationships:**
- **Foreign Key**: `user` -> `User` model.
- **Foreign Key**: `post` -> `Post` model.
- **Constraints**: `unique_together = ('user', 'post')` ensures a user can like a post only once.

### Model: `Comment`
Represents a comment on a post.

**Attributes:**
- `user` (ForeignKey): Link to the `User` who commented.
- `post` (ForeignKey): Link to the `Post` being commented on.
- `text` (TextField): Content of the comment.
- `created_at` (DateTimeField): Timestamp when the comment was created.

**Relationships:**
- **Foreign Key**: `user` -> `User` model.
- **Foreign Key**: `post` -> `Post` model.

---

## 4. **Rewards App (`rewards`)**

### Model: `RewardTransaction`
Tracks the history of points earned or redeemed by a user.

**Attributes:**
- `user` (ForeignKey): Link to the `User` associated with the transaction.
- `points` (IntegerField): Amount of points involved.
- `transaction_type` (CharField): Type of transaction.
  - Choices: `EARNED`, `REDEEMED`.
- `description` (CharField): Brief description or reason for the transaction.
- `created_at` (DateTimeField): Timestamp when the transaction occurred.

**Relationships:**
- **Foreign Key**: `user` -> `User` model.

**Business Logic:**
- Overrides `save()` method to automatically update the `User.hemoglobin_points` total when a transaction record is created.
