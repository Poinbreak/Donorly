import axiosInstance from '../axiosConfig';

// Reward API service
export const rewardService = {
    // Get reward transaction history
    getRewardHistory: async () => {
        const response = await axiosInstance.get('/rewards/history/');
        return response.data;
    },
};
