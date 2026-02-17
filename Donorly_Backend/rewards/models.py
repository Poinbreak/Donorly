from django.db import models
from django.conf import settings

class RewardTransaction(models.Model):
    TRANSACTION_TYPE_CHOICES = [
        ('EARNED', 'Earned'),
        ('REDEEMED', 'Redeemed'),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='rewards')
    points = models.IntegerField()
    transaction_type = models.CharField(max_length=10, choices=TRANSACTION_TYPE_CHOICES)
    description = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.phone_number} - {self.points} ({self.transaction_type})"
    
    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        # Update user's total points
        if self.transaction_type == 'EARNED':
            self.user.hemoglobin_points += self.points
        else:
            self.user.hemoglobin_points -= self.points
        self.user.save()
