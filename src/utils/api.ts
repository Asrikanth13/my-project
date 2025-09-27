import axios from 'axios';
import { Donation, DonationFormData, ApiResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const donationApi = {
  // Create a new donation
  createDonation: async (donationData: DonationFormData): Promise<Donation> => {
    const response = await api.post<ApiResponse<Donation>>('/donations', donationData);
    return response.data.data;
  },

  // Get all donations
  getDonations: async (): Promise<Donation[]> => {
    const response = await api.get<ApiResponse<Donation[]>>('/donations');
    return response.data.data;
  },

  // Get donations with pagination and filters
  getDonationsWithFilters: async (params?: {
    page?: number;
    size?: number;
    startDate?: string;
    endDate?: string;
  }): Promise<Donation[]> => {
    const response = await api.get<ApiResponse<Donation[]>>('/donations', { params });
    return response.data.data;
  },
};

export default api;