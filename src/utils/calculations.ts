import { Donation, KPIData, ChartData } from '../types';
import { format, parseISO, subDays, eachDayOfInterval } from 'date-fns';

// Constants for calculations
const MEALS_PER_KG = 2; // 1 kg = 2 meals (0.5 kg per meal)
const CO2_REDUCTION_PER_KG = 2.5; // 1 kg = 2.5 kg CO₂ avoided

export const calculateKPIs = (donations: Donation[]): KPIData => {
  const totalDonated = donations.reduce((sum, donation) => sum + donation.quantity, 0);
  const peopleServed = Math.floor(totalDonated * MEALS_PER_KG);
  const wasteReduced = totalDonated * CO2_REDUCTION_PER_KG;

  return {
    totalDonated: Math.round(totalDonated * 100) / 100,
    peopleServed,
    wasteReduced: Math.round(wasteReduced * 100) / 100,
  };
};

export const processChartData = (donations: Donation[]): ChartData => {
  // Donations over time (last 30 days)
  const endDate = new Date();
  const startDate = subDays(endDate, 29);
  const dateRange = eachDayOfInterval({ start: startDate, end: endDate });

  const donationsOverTime = dateRange.map(date => {
    const dayDonations = donations.filter(donation => 
      format(parseISO(donation.donationDate), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    );
    const quantity = dayDonations.reduce((sum, donation) => sum + donation.quantity, 0);
    
    return {
      date: format(date, 'MMM dd'),
      quantity: Math.round(quantity * 100) / 100,
    };
  });

  // Donations by recipient
  const recipientData = donations.reduce((acc, donation) => {
    acc[donation.recipient] = (acc[donation.recipient] || 0) + donation.quantity;
    return acc;
  }, {} as Record<string, number>);

  const donationsByRecipient = Object.entries(recipientData)
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10); // Top 10 recipients

  // Donations by food type
  const foodTypeData = donations.reduce((acc, donation) => {
    acc[donation.foodType] = (acc[donation.foodType] || 0) + donation.quantity;
    return acc;
  }, {} as Record<string, number>);

  const colors = [
    '#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6',
    '#06B6D4', '#F97316', '#84CC16', '#EC4899', '#6366F1'
  ];

  const donationsByFoodType = Object.entries(foodTypeData)
    .map(([name, value], index) => ({
      name,
      value: Math.round(value * 100) / 100,
      fill: colors[index % colors.length],
    }))
    .sort((a, b) => b.value - a.value);

  return {
    donationsOverTime,
    donationsByRecipient,
    donationsByFoodType,
  };
};