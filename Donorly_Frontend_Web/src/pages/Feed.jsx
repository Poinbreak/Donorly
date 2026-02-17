import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { feedService } from '@/api/services/feedService';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const Feed = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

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

    const handleLike = async (postId) => {
        try {
            await feedService.likePost(postId);
            loadPosts();
        } catch (err) {
            console.error('Failed to like post', err);
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading feed...</div>;
    if (error) return <div className="min-h-screen flex items-center justify-center text-destructive">{error}</div>;

    return (
        <div className="min-h-screen bg-background">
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
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleLike(post.id)}
                                        >
                                            Like ({post.likes_count || 0})
                                        </Button>
                                        <Button variant="ghost" size="sm">
                                            Comments ({post.comments?.length || 0})
                                        </Button>
                                    </div>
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
