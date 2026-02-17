from rest_framework import serializers
from .models import RewardTransaction

class RewardTransactionSerializer(serializers.ModelSerializer):
    user = serializers.ReadOnlyField(source='user.username')

    class Meta:
        model = RewardTransaction
        fields = '__all__'
