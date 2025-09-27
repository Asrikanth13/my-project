import React, { useState } from 'react';
import { Save, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { DonationFormData } from '../types';

interface DonationFormProps {
  onSubmit: (data: DonationFormData) => Promise<void>;
}

const FOOD_TYPES = [
  'Fresh Vegetables',
  'Fresh Fruits',
  'Bread & Bakery',
  'Dairy Products',
  'Meat & Poultry',
  'Canned Goods',
  'Dry Goods',
  'Prepared Meals',
  'Other',
];

export const DonationForm: React.FC<DonationFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<DonationFormData>({
    foodType: '',
    quantity: 0,
    recipient: '',
    donationDate: new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState<Partial<DonationFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: Partial<DonationFormData> = {};

    if (!formData.foodType.trim()) {
      newErrors.foodType = 'Food type is required';
    }

    if (!formData.quantity || formData.quantity <= 0) {
      newErrors.quantity = 'Quantity must be greater than 0';
    }

    if (!formData.recipient.trim()) {
      newErrors.recipient = 'Recipient is required';
    }

    if (!formData.donationDate) {
      newErrors.donationDate = 'Donation date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await onSubmit(formData);
      setSubmitStatus('success');
      // Reset form after successful submission
      setFormData({
        foodType: '',
        quantity: 0,
        recipient: '',
        donationDate: new Date().toISOString().split('T')[0],
      });
    } catch (error) {
      setSubmitStatus('error');
      console.error('Error submitting donation:', error);
    } finally {
      setIsSubmitting(false);
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }
  };

  const handleInputChange = (field: keyof DonationFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">New Food Donation</h2>
          <p className="text-gray-600">Record a new food donation to help track our impact on reducing food waste.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Food Type */}
          <div>
            <label htmlFor="foodType" className="block text-sm font-medium text-gray-700 mb-2">
              Food Type
            </label>
            <select
              id="foodType"
              value={formData.foodType}
              onChange={(e) => handleInputChange('foodType', e.target.value)}
              className={`
                w-full px-4 py-3 rounded-lg border transition-colors
                ${errors.foodType
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                  : 'border-gray-300 focus:border-green-500 focus:ring-green-200'
                }
                focus:ring-2 focus:ring-opacity-20 focus:outline-none
              `}
            >
              <option value="">Select food type...</option>
              {FOOD_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.foodType && (
              <p className="mt-1 text-sm text-red-600 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.foodType}
              </p>
            )}
          </div>

          {/* Quantity */}
          <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
              Quantity (kg)
            </label>
            <input
              type="number"
              id="quantity"
              min="0"
              step="0.1"
              value={formData.quantity || ''}
              onChange={(e) => handleInputChange('quantity', parseFloat(e.target.value) || 0)}
              placeholder="Enter quantity in kilograms"
              className={`
                w-full px-4 py-3 rounded-lg border transition-colors
                ${errors.quantity
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                  : 'border-gray-300 focus:border-green-500 focus:ring-green-200'
                }
                focus:ring-2 focus:ring-opacity-20 focus:outline-none
              `}
            />
            {errors.quantity && (
              <p className="mt-1 text-sm text-red-600 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.quantity}
              </p>
            )}
          </div>

          {/* Recipient */}
          <div>
            <label htmlFor="recipient" className="block text-sm font-medium text-gray-700 mb-2">
              Recipient Organization
            </label>
            <input
              type="text"
              id="recipient"
              value={formData.recipient}
              onChange={(e) => handleInputChange('recipient', e.target.value)}
              placeholder="Enter recipient organization name"
              className={`
                w-full px-4 py-3 rounded-lg border transition-colors
                ${errors.recipient
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                  : 'border-gray-300 focus:border-green-500 focus:ring-green-200'
                }
                focus:ring-2 focus:ring-opacity-20 focus:outline-none
              `}
            />
            {errors.recipient && (
              <p className="mt-1 text-sm text-red-600 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.recipient}
              </p>
            )}
          </div>

          {/* Donation Date */}
          <div>
            <label htmlFor="donationDate" className="block text-sm font-medium text-gray-700 mb-2">
              Donation Date
            </label>
            <input
              type="date"
              id="donationDate"
              value={formData.donationDate}
              onChange={(e) => handleInputChange('donationDate', e.target.value)}
              className={`
                w-full px-4 py-3 rounded-lg border transition-colors
                ${errors.donationDate
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                  : 'border-gray-300 focus:border-green-500 focus:ring-green-200'
                }
                focus:ring-2 focus:ring-opacity-20 focus:outline-none
              `}
            />
            {errors.donationDate && (
              <p className="mt-1 text-sm text-red-600 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {errors.donationDate}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            {submitStatus === 'success' && (
              <div className="flex items-center text-green-600">
                <CheckCircle className="h-5 w-5 mr-2" />
                <span className="text-sm font-medium">Donation recorded successfully!</span>
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="flex items-center text-red-600">
                <AlertCircle className="h-5 w-5 mr-2" />
                <span className="text-sm font-medium">Failed to record donation. Please try again.</span>
              </div>
            )}

            {submitStatus === 'idle' && <div />}

            <button
              type="submit"
              disabled={isSubmitting}
              className={`
                flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors
                ${isSubmitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700 focus:ring-2 focus:ring-green-200'
                }
                text-white focus:outline-none
              `}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Recording...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Record Donation</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};