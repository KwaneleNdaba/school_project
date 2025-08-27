"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, PieChart, FileText, Download, ChevronDown } from 'lucide-react';
import dynamic from 'next/dynamic';

const ApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

const BPDataAnalysis = () => {
  const [activeTab, setActiveTab] = useState('sales');
  const [selectedStation, setSelectedStation] = useState('All Stations');
  const [dateRange, setDateRange] = useState('lastWeek');

  // Mock data for charts
  const stationSalesData = [
    { name: 'ENGENE', just: 12000, stop: 8000, first: 9500 },
    { name: 'BP', just: 18000, stop: 12000, first: 14000 },
    { name: 'SASOL', just: 15000, stop: 10000, first: 11000 },
    { name: 'TOTAL', just: 9000, stop: 7000, first: 8500 },
  ];

  const fuelDistributionData = [
    { name: 'ULP 93', value: 35 },
    { name: 'ULP 95', value: 25 },
    { name: 'Diesel 50 PPM', value: 30 },
    { name: 'Other', value: 10 },
  ];

  const reportsData = [
    { date: '2025/08/18', employee: 'John Smith', fullSales: 18000, shopSales: 2800, vat: 2700, moneyBanked: 3000, involves: 10000, cabouts: 20000, creditors: 3000 },
    { date: '2025/08/17', employee: 'Sarah Johnson', fullSales: 16500, shopSales: 2500, vat: 2400, moneyBanked: 2800, involves: 9500, cabouts: 18500, creditors: 2800 },
    { date: '2025/08/16', employee: 'Mike Wilson', fullSales: 19200, shopSales: 3100, vat: 2900, moneyBanked: 3200, involves: 11000, cabouts: 21000, creditors: 3200 },
    { date: '2025/08/15', employee: 'Emma Brown', fullSales: 17400, shopSales: 2700, vat: 2600, moneyBanked: 2900, involves: 10200, cabouts: 19500, creditors: 2900 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  // ApexCharts config for bar chart
  const barOptions = {
    chart: { type: 'bar', toolbar: { show: false } },
    plotOptions: {
      bar: { horizontal: false, columnWidth: '40%', borderRadius: 4 }
    },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 2, colors: ['transparent'] },
    xaxis: {
      categories: stationSalesData.map((s) => s.name),
      labels: { style: { fontSize: '14px' } }
    },
    yaxis: { labels: { style: { fontSize: '14px' } } },
    legend: { position: 'top' },
    colors: [COLORS[0], COLORS[1], COLORS[2]],
    tooltip: { y: { formatter: (val: number) => `R${val.toLocaleString()}` } }
  };

  const barSeries = [
    {
      name: 'Fuel Sales',
      data: stationSalesData.map((s) => s.just)
    },
    {
      name: 'Shop Sales',
      data: stationSalesData.map((s) => s.stop)
    },
    {
      name: 'Total Sales',
      data: stationSalesData.map((s) => s.first)
    }
  ];

  // ApexCharts config for donut chart
  const donutOptions = {
    chart: { type: 'donut' },
    labels: fuelDistributionData.map((f) => f.name),
    legend: { position: 'bottom' },
    colors: COLORS,
    dataLabels: { enabled: true, formatter: (val: number) => `${val.toFixed(0)}%` }
  };

  const donutSeries = fuelDistributionData.map((f) => f.value);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 w-full">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">BP DATA ANALYSIS</h1>
          <p className="text-gray-600">Comprehensive analysis of station performance and fuel distribution</p>
        </motion.div>

        {/* Filters */}
        <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-wrap gap-4 items-center">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Station</label>
            <div className="relative">
              <select 
                value={selectedStation}
                onChange={(e) => setSelectedStation(e.target.value)}
                className="bg-white border border-gray-300 rounded-lg py-2 pl-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All Stations">All Stations</option>
                <option value="ENGENE">Engene</option>
                <option value="BP">Bp</option>
                <option value="SASOL">Sasol</option>
                <option value="TOTAL">Total</option>
              </select>
              <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
            <div className="relative">
              <select 
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="bg-white border border-gray-300 rounded-lg py-2 pl-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="lastWeek">Last Week</option>
                <option value="lastMonth">Last Month</option>
                <option value="lastQuarter">Last Quarter</option>
                <option value="lastYear">Last Year</option>
              </select>
              <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <button className="ml-auto flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors">
            <Download size={18} />
            Export Report
          </button>
        </motion.div>

        {/* Tabs */}
        <motion.div variants={itemVariants} className="flex border-b border-gray-200 mb-6">
          <button
            className={`py-3 px-6 font-medium border-b-2 transition-colors ${activeTab === 'sales' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('sales')}
          >
            Station Sales
          </button>
          <button
            className={`py-3 px-6 font-medium border-b-2 transition-colors ${activeTab === 'fuel' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('fuel')}
          >
            Fuel Distribution
          </button>
          <button
            className={`py-3 px-6 font-medium border-b-2 transition-colors ${activeTab === 'reports' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('reports')}
          >
            Reports Directory
          </button>
        </motion.div>

        {/* Charts at the top, Table below */}
        {activeTab === 'sales' && (
          <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="text-blue-600" size={24} />
              <h2 className="text-xl font-semibold text-gray-900">Station Sales Comparison</h2>
            </div>
            <p className="text-gray-600 mb-6">Revenue comparison across all stations</p>
            <div className="w-full">
              <ApexChart
                options={barOptions as any}
                series={barSeries}
                type="bar"
                height={350}
                width="100%"
              />
            </div>
            <div className="overflow-x-auto mt-8">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Station</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Just Sales</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stop Sales</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">First Sales</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {stationSalesData.map((station, idx) => (
                    <tr key={station.name}>
                      <td className="px-6 py-4 whitespace-nowrap">{station.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">R{station.just.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">R{station.stop.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">R{station.first.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeTab === 'fuel' && (
          <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <PieChart className="text-blue-600" size={24} />
              <h2 className="text-xl font-semibold text-gray-900">Network Fuel Distribution</h2>
            </div>
            <p className="text-gray-600 mb-6">Total fuel sales across all stations</p>
            <div className="w-full flex flex-col md:flex-row gap-8">
              <div className="md:w-1/2">
                <ApexChart
                  options={donutOptions as any}
                  series={donutSeries}
                  type="donut"
                  height={320}
                  width="100%"
                />
              </div>
              <div className="md:w-1/2 flex flex-col justify-center">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fuel Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Distribution (%)</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {fuelDistributionData.map((entry, idx) => (
                      <tr key={entry.name}>
                        <td className="px-6 py-4 whitespace-nowrap flex items-center">
                          <span className="inline-block w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                          {entry.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">{entry.value}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'reports' && (
          <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="flex items-center gap-3 p-6 border-b border-gray-200">
              <FileText className="text-blue-600" size={24} />
              <h2 className="text-xl font-semibold text-gray-900">Reports Directory</h2>
            </div>
            <p className="text-gray-600 px-6 pt-2 pb-4">Complete list of all daily reports</p>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">DATE</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">EMPLOYEE</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">FULL SALES</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SHOP SALES</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">VAT</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">MONEY BANKED</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">INVOLVES</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CABOUTS</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CREDITORS</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {reportsData.map((report, index) => (
                    <tr key={index} className={index === 0 ? 'bg-blue-50' : 'hover:bg-gray-50'}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {report.date}
                          {index === 0 && (
                            <span className="ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                              Latest
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{report.employee}</td>
                      <td className="px-6 py-4 whitespace-nowrap">R{report.fullSales.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">R{report.shopSales.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">R{report.vat.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">R{report.moneyBanked.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">R{report.involves.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">R{report.cabouts.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">R{report.creditors.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default BPDataAnalysis;