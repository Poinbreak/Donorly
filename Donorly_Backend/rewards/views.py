from rest_framework import generics, permissions
from .models import RewardTransaction
from .serializers import RewardTransactionSerializer

class RewardHistoryView(generics.ListAPIView):
    serializer_class = RewardTransactionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return RewardTransaction.objects.filter(user=self.request.user).order_by('-created_at')
