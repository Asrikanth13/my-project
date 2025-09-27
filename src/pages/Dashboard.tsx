import React, { useMemo } from 'react';
import { Scale, Users, Leaf, Download, FileText, RefreshCw } from 'lucide-react';
import { KPICard } from '../components/KPICard';
import { Charts } from '../components/Charts';
import { useDonations } from '../hooks/useDonations';
import { calculateKPIs, processChartData } from '../utils/calculations';
import { exportToCSV, exportToPDF } from '../utils/export';

export const Dashboard: React.FC = () => {
  const { donations, loading, error, refetch } = useDonations();

  const kpis = useMemo(() => calculateKPIs(donations), [donations]);
  const chartData = useMemo(() => processChartData(donations), [donations]);

  const handleExportCSV = () => {
    exportToCSV(donations, kpis);
  };

  const handleExportPDF = async () => {
    await exportToPDF(kpis, donations);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="flex items-center space-x-2 text-gray-600">
          <RefreshCw className="h-5 w-5 animate-spin" />
          <span>Loading dashboard data...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center space-x-2 text-red-800">
          <span className="font-medium">Error loading data:</span>
          <span>{error}</span>
        </div>
        <button
          onClick={refetch}
          className="mt-4 px-4 py-2 bg-red-100 text-red-800 rounded-lg hover:bg-red-200 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Food Waste Analytics</h1>
          <p className="text-gray-600 mt-1">Track donations, measure impact, and reduce food waste</p>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={handleExportCSV}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handleExportPDF}
            className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <FileText className="h-4 w-4" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard
          title="Total Food Donated"
          value={`${kpis.totalDonated} kg`}
          subtitle="Across all donations"
          icon={Scale}
          color="green"
        />
        <KPICard
          title="People Served"
          value={kpis.peopleServed.toLocaleString()}
          subtitle="Estimated meals provided"
          icon={Users}
          color="blue"
        />
        <KPICard
          title="Waste Reduced"
          value={`${kpis.wasteReduced} kg`}
          subtitle="CO₂ equivalent avoided"
          icon={Leaf}
          color="orange"
        />
      </div>

      {/* Charts */}
      {donations.length > 0 ? (
        <Charts data={chartData} />
      ) : (
        <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center">
          <div className="max-w-md mx-auto">
            <Scale className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No donations recorded yet</h3>
            <p className="text-gray-600 mb-6">
              Start tracking your food donations to see analytics and measure your impact on reducing food waste.
            </p>
            <a
              href="/donate"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <span>Record Your First Donation</span>
            </a>
          </div>
        </div>
      )}

      {/* Recent Donations Summary */}
      {donations.length > 0 && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Donations</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Food Type
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Recipient
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {donations.slice(0, 5).map((donation) => (
                  <tr key={donation.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {donation.foodType}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                      {donation.quantity} kg
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                      {donation.recipient}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(donation.donationDate).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {donations.length > 5 && (
            <div className="text-center mt-4">
              <p className="text-sm text-gray-500">
                Showing 5 of {donations.length} total donations
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};