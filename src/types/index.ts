export interface Donation {
  id: number;
  foodType: string;
  quantity: number;
  recipient: string;
  donationDate: string;
  createdAt?: string;
}

export interface DonationFormData {
  foodType: string;
  quantity: number;
  recipient: string;
  donationDate: string;
}

export interface KPIData {
  totalDonated: number;
  peopleServed: number;
  wasteReduced: number;
}

export interface ChartData {
  donationsOverTime: Array<{
    date: string;
    quantity: number;
  }>;
  donationsByRecipient: Array<{
    name: string;
    value: number;
  }>;
  donationsByFoodType: Array<{
    name: string;
    value: number;
    fill: string;
  }>;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}