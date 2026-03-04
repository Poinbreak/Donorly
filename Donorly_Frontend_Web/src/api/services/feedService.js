import axiosInstance from '../axiosConfig';

// Feed API service
export const feedService = {
    // Get all posts
    getPosts: async () => {
        if (localStorage.getItem('authToken') === 'm0ck_t0k3n_f0r_t3st1ng') {
            let mockPosts = JSON.parse(localStorage.getItem('mock_posts'));
            if (!mockPosts) {
                mockPosts = [
                    {
                        id: 1,
                        author: 'Deepak',
                        content: 'Just donated blood at City Hospital! Feeling great. #SavingLives',
                        created_at: new Date().toISOString(),
                        likes_count: 5,
                        is_liked: false,
                        comments: []
                    },
                    {
                        id: 2,
                        author: 'Priya',
                        content: 'Urgently looking for A+ blood donors at LifeCare Hospital.',
                        created_at: new Date().toISOString(),
                        likes_count: 12,
                        is_liked: true,
                        comments: [{ id: 101, user: 'Rahul', text: 'I can help!' }]
                    }
                ];
                localStorage.setItem('mock_posts', JSON.stringify(mockPosts));
            }
            return mockPosts;
        }
        const response = await axiosInstance.get('/feed/posts/');
        return response.data;
    },

    // Create a new post
    createPost: async (content, image = null) => {
        if (localStorage.getItem('authToken') === 'm0ck_t0k3n_f0r_t3st1ng') {
            const mockPosts = JSON.parse(localStorage.getItem('mock_posts')) || [];
            const newPost = {
                id: Date.now(),
                author: 'Test User',
                content,
                image: image ? URL.createObjectURL(image) : null,
                created_at: new Date().toISOString(),
                likes_count: 0,
                is_liked: false,
                comments: []
            };
            mockPosts.unshift(newPost);
            localStorage.setItem('mock_posts', JSON.stringify(mockPosts));
            return newPost;
        }

        const formData = new FormData();
        formData.append('content', content);
        if (image) {
            formData.append('image', image);
        }

        const response = await axiosInstance.post('/feed/posts/', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    // Like a post
    likePost: async (postId) => {
        if (localStorage.getItem('authToken') === 'm0ck_t0k3n_f0r_t3st1ng') {
            const mockPosts = JSON.parse(localStorage.getItem('mock_posts')) || [];
            const postIndex = mockPosts.findIndex(p => p.id === postId);
            if (postIndex !== -1 && !mockPosts[postIndex].is_liked) {
                mockPosts[postIndex].is_liked = true;
                mockPosts[postIndex].likes_count += 1;
                localStorage.setItem('mock_posts', JSON.stringify(mockPosts));
            }
            return { message: 'Liked' };
        }
        const response = await axiosInstance.post(`/feed/posts/${postId}/like/`);
        return response.data;
    },

    // Unlike a post
    unlikePost: async (postId) => {
        if (localStorage.getItem('authToken') === 'm0ck_t0k3n_f0r_t3st1ng') {
            const mockPosts = JSON.parse(localStorage.getItem('mock_posts')) || [];
            const postIndex = mockPosts.findIndex(p => p.id === postId);
            if (postIndex !== -1 && mockPosts[postIndex].is_liked) {
                mockPosts[postIndex].is_liked = false;
                mockPosts[postIndex].likes_count -= 1;
                localStorage.setItem('mock_posts', JSON.stringify(mockPosts));
            }
            return { message: 'Unliked' };
        }
        const response = await axiosInstance.delete(`/feed/posts/${postId}/like/`);
        return response.data;
    },

    // Add comment to post
    addComment: async (postId, text) => {
        if (localStorage.getItem('authToken') === 'm0ck_t0k3n_f0r_t3st1ng') {
            const mockPosts = JSON.parse(localStorage.getItem('mock_posts')) || [];
            const postIndex = mockPosts.findIndex(p => p.id === postId);
            if (postIndex !== -1) {
                const newComment = {
                    id: Date.now(),
                    user: 'Test User',
                    text,
                    created_at: new Date().toISOString()
                };
                mockPosts[postIndex].comments.push(newComment);
                localStorage.setItem('mock_posts', JSON.stringify(mockPosts));
                return newComment;
            }
        }
        const response = await axiosInstance.post(`/feed/posts/${postId}/comment/`, {
            text,
        });
        return response.data;
    },


    // Delete a post
    deletePost: async (postId) => {
        const response = await axiosInstance.delete(`/feed/posts/${postId}/`);
        return response.data;
    },
};
