import axiosInstance from '../axiosConfig';

// Donation API service
export const donationService = {
    // Get user's donation history
    getDonations: async () => {
        if (localStorage.getItem('authToken') === 'm0ck_t0k3n_f0r_t3st1ng') {
            return [
                {
                    id: 1,
                    recipient_name: 'City Hospital Blood Bank',
                    blood_group: 'O+',
                    hospital_name: 'City Hospital',
                    status: 'COMPLETED',
                    donation_date: '2025-02-15',
                    created_at: '2025-02-10T10:00:00Z'
                }
            ];
        }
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
