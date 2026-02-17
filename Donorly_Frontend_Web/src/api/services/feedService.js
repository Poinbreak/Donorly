import axiosInstance from '../axiosConfig';

// Feed API service
export const feedService = {
    // Get all posts
    getPosts: async () => {
        const response = await axiosInstance.get('/feed/posts/');
        return response.data;
    },

    // Create a new post
    createPost: async (content, image = null) => {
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
        const response = await axiosInstance.post(`/feed/posts/${postId}/like/`);
        return response.data;
    },

    // Unlike a post
    unlikePost: async (postId) => {
        const response = await axiosInstance.delete(`/feed/posts/${postId}/like/`);
        return response.data;
    },

    // Add comment to post
    addComment: async (postId, text) => {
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
