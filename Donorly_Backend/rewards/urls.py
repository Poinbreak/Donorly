from django.urls import path
from .views import RewardHistoryView

urlpatterns = [
    path('history/', RewardHistoryView.as_view(), name='reward-history'),
]
