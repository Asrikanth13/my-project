import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Donation, KPIData } from '../types';

export const exportToCSV = (donations: Donation[], kpis: KPIData) => {
  const headers = ['Food Type', 'Quantity (kg)', 'Recipient', 'Donation Date'];
  const csvContent = [
    // KPI Summary
    ['=== SUMMARY ==='],
    [`Total Food Donated: ${kpis.totalDonated} kg`],
    [`People Served: ${kpis.peopleServed} meals`],
    [`Waste Reduced: ${kpis.wasteReduced} kg CO₂`],
    [''],
    ['=== DONATIONS ==='],
    headers,
    ...donations.map(donation => [
      donation.foodType,
      donation.quantity.toString(),
      donation.recipient,
      new Date(donation.donationDate).toLocaleDateString(),
    ]),
  ];

  const csv = csvContent.map(row => row.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, `food-donations-${new Date().toISOString().split('T')[0]}.csv`);
};

export const exportToPDF = async (kpis: KPIData, donations: Donation[]) => {
  const pdf = new jsPDF();
  
  // Title
  pdf.setFontSize(20);
  pdf.text('Food Waste Analytics Report', 20, 30);
  
  // Date
  pdf.setFontSize(12);
  pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 45);
  
  // KPIs
  pdf.setFontSize(16);
  pdf.text('Key Performance Indicators', 20, 65);
  
  pdf.setFontSize(12);
  pdf.text(`Total Food Donated: ${kpis.totalDonated} kg`, 25, 80);
  pdf.text(`People Served: ${kpis.peopleServed} meals`, 25, 95);
  pdf.text(`Waste Reduced: ${kpis.wasteReduced} kg CO₂ equivalent`, 25, 110);
  
  // Recent Donations
  pdf.setFontSize(16);
  pdf.text('Recent Donations', 20, 135);
  
  pdf.setFontSize(10);
  let yPosition = 150;
  const recentDonations = donations.slice(-10).reverse();
  
  recentDonations.forEach((donation, index) => {
    if (yPosition > 270) {
      pdf.addPage();
      yPosition = 20;
    }
    
    const date = new Date(donation.donationDate).toLocaleDateString();
    pdf.text(`${donation.foodType} - ${donation.quantity}kg - ${donation.recipient} - ${date}`, 25, yPosition);
    yPosition += 15;
  });
  
  // Try to capture charts if available
  try {
    const chartElements = document.querySelectorAll('.chart-container');
    if (chartElements.length > 0) {
      pdf.addPage();
      pdf.setFontSize(16);
      pdf.text('Charts', 20, 30);
      
      for (let i = 0; i < Math.min(chartElements.length, 2); i++) {
        const canvas = await html2canvas(chartElements[i] as HTMLElement, {
          scale: 1,
          useCORS: true,
        });
        
        const imgData = canvas.toDataURL('image/png');
        const imgWidth = 170;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        pdf.addImage(imgData, 'PNG', 20, 50 + (i * 120), imgWidth, Math.min(imgHeight, 100));
      }
    }
  } catch (error) {
    console.warn('Could not include charts in PDF:', error);
  }
  
  pdf.save(`food-donations-report-${new Date().toISOString().split('T')[0]}.pdf`);
};