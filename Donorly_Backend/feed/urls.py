from django.urls import path
from .views import PostListCreateView, PostDetailView, LikePostView, CommentCreateView

urlpatterns = [
    path('posts/', PostListCreateView.as_view(), name='post-list-create'),
    path('posts/<int:pk>/', PostDetailView.as_view(), name='post-detail'),
    path('posts/<int:pk>/like/', LikePostView.as_view(), name='like-post'),
    path('posts/<int:pk>/comment/', CommentCreateView.as_view(), name='comment-post'),
]
