import axiosInstance from '../axiosConfig';

// Donation API service
export const donationService = {
    // Get user's donation history
    getDonations: async () => {
        const response = await axiosInstance.get('/donations/');
        return response.data;
    },

    // Create a new donation record
    createDonation: async (donationData) => {
        const formData = new FormData();
        Object.keys(donationData).forEach((key) => {
            if (donationData[key] !== null && donationData[key] !== undefined) {
                formData.append(key, donationData[key]);
            }
        });

        const response = await axiosInstance.post('/donations/', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    // Get donation details
    getDonationDetails: async (donationId) => {
        const response = await axiosInstance.get(`/donations/${donationId}/`);
        return response.data;
    },

    // Update donation status
    updateDonation: async (donationId, data) => {
        const response = await axiosInstance.put(`/donations/${donationId}/`, data);
        return response.data;
    },
};
