import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { feedService } from '@/api/services/feedService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const Feed = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [activeCommentPostId, setActiveCommentPostId] = useState(null);
    const [commentText, setCommentText] = useState('');

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = async () => {
        try {
            const data = await feedService.getPosts();
            setPosts(data);
        } catch (err) {
            setError('Failed to load posts');
        } finally {
            setLoading(false);
        }
    };

    const handleLike = async (post) => {
        try {
            if (post.is_liked) {
                await feedService.unlikePost(post.id);
            } else {
                await feedService.likePost(post.id);
            }
            loadPosts();
        } catch (err) {
            console.error('Failed to update like status', err);
        }
    };

    const toggleComments = (postId) => {
        if (activeCommentPostId === postId) {
            setActiveCommentPostId(null);
            setCommentText('');
        } else {
            setActiveCommentPostId(postId);
            setCommentText('');
        }
    };

    const handleCommentSubmit = async (e, postId) => {
        e.preventDefault();
        if (!commentText.trim()) return;

        try {
            await feedService.addComment(postId, commentText);
            setCommentText('');
            loadPosts();
        } catch (err) {
            console.error('Failed to add comment', err);
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading feed...</div>;
    if (error) return <div className="min-h-screen flex items-center justify-center text-destructive">{error}</div>;

    return (
        <div className="min-h-screen bg-background animate-fade-in">
            <div className="container mx-auto px-4 py-8 max-w-3xl">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-foreground">Community Feed</h1>
                    <Link to="/create-post">
                        <Button>Create Post</Button>
                    </Link>
                </div>

                {posts.length === 0 ? (
                    <Card>
                        <CardContent className="pt-6">
                            <p className="text-center text-muted-foreground">No posts yet. Be the first to share!</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-6">
                        {posts.map((post) => (
                            <Card key={post.id}>
                                <CardContent className="pt-6">
                                    <div className="flex items-start gap-4 mb-4">
                                        <Avatar>
                                            <AvatarFallback className="bg-primary text-primary-foreground">
                                                {post.author?.[0]?.toUpperCase() || 'U'}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-foreground">{post.author}</h3>
                                            <p className="text-sm text-muted-foreground">
                                                {new Date(post.created_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <p className="text-foreground mb-3">{post.content}</p>
                                        {post.image && (
                                            <img src={post.image} alt="Post" className="w-full rounded-lg" />
                                        )}
                                    </div>

                                    <div className="flex gap-4 pt-4 border-t border-border">
                                        <Button
                                            variant={post.is_liked ? "default" : "ghost"}
                                            size="sm"
                                            onClick={() => handleLike(post)}
                                        >
                                            {post.is_liked ? 'Liked' : 'Like'} ({post.likes_count || 0})
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => toggleComments(post.id)}
                                        >
                                            Comments ({post.comments?.length || 0})
                                        </Button>
                                    </div>

                                    {activeCommentPostId === post.id && (
                                        <div className="mt-4 space-y-4 pt-4 border-t border-border">
                                            {post.comments?.length > 0 && (
                                                <div className="space-y-3 max-h-60 overflow-y-auto">
                                                    {post.comments.map((comment) => (
                                                        <div key={comment.id} className="bg-muted p-3 rounded-lg">
                                                            <div className="flex justify-between items-start mb-1">
                                                                <span className="font-semibold text-sm">{comment.user}</span>
                                                                <span className="text-xs text-muted-foreground">
                                                                    {new Date(comment.created_at).toLocaleDateString()}
                                                                </span>
                                                            </div>
                                                            <p className="text-sm">{comment.text}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            <form onSubmit={(e) => handleCommentSubmit(e, post.id)} className="flex gap-2">
                                                <Input
                                                    value={commentText}
                                                    onChange={(e) => setCommentText(e.target.value)}
                                                    placeholder="Write a comment..."
                                                    className="flex-1"
                                                />
                                                <Button type="submit" size="sm">Post</Button>
                                            </form>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Feed;
