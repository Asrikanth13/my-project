import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DonationForm } from '../components/DonationForm';
import { useDonations } from '../hooks/useDonations';
import { DonationFormData } from '../types';

export const Donate: React.FC = () => {
  const navigate = useNavigate();
  const { addDonation } = useDonations();

  const handleSubmit = async (formData: DonationFormData) => {
    await addDonation({
      ...formData,
      donationDate: new Date(formData.donationDate).toISOString(),
    });
    
    // Navigate to dashboard after successful submission
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Record New Donation</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Help us track the impact of food donations on reducing waste and supporting communities.
          Every donation makes a difference!
        </p>
      </div>

      <DonationForm onSubmit={handleSubmit} />

      {/* Impact Information */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-green-800 mb-3">Your Impact</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-green-700">1 kg = ~2 meals served</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-green-700">1 kg = 2.5 kg CO₂ saved</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-green-700">Supports local communities</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-green-700">Reduces landfill waste</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};