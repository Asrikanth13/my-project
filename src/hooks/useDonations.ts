import { useState, useEffect } from 'react';
import { Donation } from '../types';
import { donationApi } from '../utils/api';

export const useDonations = () => {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // For demo purposes, we'll use mock data if API fails
      try {
        const data = await donationApi.getDonations();
        setDonations(data);
      } catch (apiError) {
        console.warn('API not available, using mock data:', apiError);
        // Mock data for demonstration
        const mockDonations: Donation[] = [
          {
            id: 1,
            foodType: 'Fresh Vegetables',
            quantity: 25.5,
            recipient: 'Local Food Bank',
            donationDate: new Date(Date.now() - 86400000).toISOString(), // Yesterday
          },
          {
            id: 2,
            foodType: 'Bread',
            quantity: 12.0,
            recipient: 'Community Center',
            donationDate: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
          },
          {
            id: 3,
            foodType: 'Dairy Products',
            quantity: 8.7,
            recipient: 'Homeless Shelter',
            donationDate: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
          },
          {
            id: 4,
            foodType: 'Fruits',
            quantity: 18.2,
            recipient: 'Local Food Bank',
            donationDate: new Date(Date.now() - 345600000).toISOString(), // 4 days ago
          },
          {
            id: 5,
            foodType: 'Canned Goods',
            quantity: 30.0,
            recipient: 'Senior Center',
            donationDate: new Date(Date.now() - 432000000).toISOString(), // 5 days ago
          },
        ];
        setDonations(mockDonations);
      }
    } catch (error) {
      setError('Failed to fetch donations');
      console.error('Error fetching donations:', error);
    } finally {
      setLoading(false);
    }
  };

  const addDonation = async (donation: Omit<Donation, 'id'>) => {
    try {
      // Try API first
      try {
        const newDonation = await donationApi.createDonation(donation);
        setDonations(prev => [newDonation, ...prev]);
        return newDonation;
      } catch (apiError) {
        console.warn('API not available, adding to local state:', apiError);
        // Fallback to local state for demo
        const newDonation: Donation = {
          ...donation,
          id: Date.now(), // Simple ID generation for demo
        };
        setDonations(prev => [newDonation, ...prev]);
        return newDonation;
      }
    } catch (error) {
      console.error('Error adding donation:', error);
      throw new Error('Failed to add donation');
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  return {
    donations,
    loading,
    error,
    refetch: fetchDonations,
    addDonation,
  };
};