"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Fuel, AlertCircle } from 'lucide-react';

const CardsEftsTable = () => {
  const cardsData = [
    {
      id: 1,
      description: "2",
      amount: 500.00,
      type: "card",
    },
    {
      id: 2,
      description: "556",
      amount: 555.00,
      type: "card",
    },
    {
      id: 3,
      description: "557",
      amount: 555.00,
      type: "card",
    },
    {
      id: 4,
      description: "558",
      amount: 555.00,
      type: "card",
    },
    {
      id: 5,
      description: "555",
      amount: 222.00,
      type: "card",
    }
  ];

  const fuelData = [
    {
      id: 1,
      description: "55114",
      amount: 50000.00,
      type: "fuel",
    },
    {
      id: 2,
      description: "55116",
      amount: 7570.00,
      type: "fuel",
    }
  ];

  const cardsTotal = cardsData.reduce((sum, item) => sum + item.amount, 0);
  const fuelTotal = fuelData.reduce((sum, item) => sum + item.amount, 0);

  const getAmountColor = (amount:any) => {
    if (amount === 0) return "text-gray-500";
    if (amount < 0) return "text-red-600";
    return "text-green-600";
  };

  const getRowBgColor = (type:any) => {
    switch(type) {
      case 'fuel': return 'bg-blue-50 hover:bg-blue-100';
      case 'card': return 'bg-purple-50 hover:bg-purple-100';
      default: return 'bg-white hover:bg-gray-50';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <div className="min-h-screen w-full p-4 md:p-6">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="w-full"
      >
        {/* Header */}
        <motion.div 
          variants={rowVariants}
          className="mb-8 text-center"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Cards/EFTS & Fuel Master Report</h1>
          <p className="text-gray-600">Transaction summary</p>
        </motion.div>

        {/* Cards/EFTS Table Card */}
        <motion.div
          variants={rowVariants}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden w-full mb-8"
        >
          {/* Table Header */}
          <div className="bg-gradient-to-r from-purple-800 to-purple-700 px-4 md:px-6 py-4">
            <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
              <div className="col-span-1"></div>
              <div className="col-span-7">
                <h3 className="text-white font-semibold text-lg flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Cards/EFTS
                </h3>
              </div>
              <div className="col-span-4 text-right">
                <h3 className="text-white font-semibold text-lg">Amount</h3>
              </div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-100">
            {cardsData.map((item) => (
              <motion.div
                key={item.id}
                variants={rowVariants}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className={`px-4 md:px-6 py-4 transition-all duration-200 ${getRowBgColor(item.type)}`}
              >
                <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
                  <div className="col-span-1 flex justify-center">
                    <div className="p-2 rounded-full bg-purple-100 text-purple-600">
                      <CreditCard className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="col-span-7">
                    <p className="font-medium text-gray-900 text-base md:text-lg">
                      {item.description}
                    </p>
                  </div>
                  <div className="col-span-4 text-right">
                    <p className={`font-bold text-base md:text-lg ${getAmountColor(item.amount)}`}>
                      {item.amount.toFixed(2)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Total Row */}
          <motion.div
            variants={rowVariants}
            className="bg-gradient-to-r from-purple-100 to-purple-50 border-t-2 border-purple-200"
          >
            <div className="px-4 md:px-6 py-5">
              <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
                <div className="col-span-1 flex justify-center">
                  <div className="p-2 rounded-full bg-purple-200 text-purple-700">
                    <AlertCircle className="w-4 h-4" />
                  </div>
                </div>
                <div className="col-span-7">
                  <p className="font-bold text-xl text-gray-900">Short/Over</p>
                </div>
                <div className="col-span-4 text-right">
                  <motion.p
                    whileHover={{ scale: 1.05 }}
                    className={`font-bold text-xl md:text-2xl ${getAmountColor(cardsTotal)}`}
                  >
                    {cardsTotal.toFixed(2)}
                  </motion.p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Fuel Master Table Card */}
        <motion.div
          variants={rowVariants}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden w-full"
        >
          {/* Table Header */}
          <div className="bg-gradient-to-r from-blue-800 to-blue-700 px-4 md:px-6 py-4">
            <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
              <div className="col-span-1"></div>
              <div className="col-span-7">
                <h3 className="text-white font-semibold text-lg flex items-center">
                  <Fuel className="w-5 h-5 mr-2" />
                  Fuel Master
                </h3>
              </div>
              <div className="col-span-4 text-right">
                <h3 className="text-white font-semibold text-lg">Amount</h3>
              </div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-100">
            {fuelData.map((item) => (
              <motion.div
                key={item.id}
                variants={rowVariants}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className={`px-4 md:px-6 py-4 transition-all duration-200 ${getRowBgColor(item.type)}`}
              >
                <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
                  <div className="col-span-1 flex justify-center">
                    <div className="p-2 rounded-full bg-blue-100 text-blue-600">
                      <Fuel className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="col-span-7">
                    <p className="font-medium text-gray-900 text-base md:text-lg">
                      {item.description}
                    </p>
                  </div>
                  <div className="col-span-4 text-right">
                    <p className={`font-bold text-base md:text-lg ${getAmountColor(item.amount)}`}>
                      {item.amount.toFixed(2)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Total Row */}
          <motion.div
            variants={rowVariants}
            className="bg-gradient-to-r from-blue-100 to-blue-50 border-t-2 border-blue-200"
          >
            <div className="px-4 md:px-6 py-5">
              <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
                <div className="col-span-1 flex justify-center">
                  <div className="p-2 rounded-full bg-blue-200 text-blue-700">
                    <AlertCircle className="w-4 h-4" />
                  </div>
                </div>
                <div className="col-span-7">
                  <p className="font-bold text-xl text-gray-900">TOTAL</p>
                </div>
                <div className="col-span-4 text-right">
                  <motion.p
                    whileHover={{ scale: 1.05 }}
                    className={`font-bold text-xl md:text-2xl ${getAmountColor(fuelTotal)}`}
                  >
                    {fuelTotal.toFixed(2)}
                  </motion.p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Summary Cards */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-8 w-full"
        >
          <motion.div
            variants={rowVariants}
            whileHover={{ y: -4 }}
            className="bg-white rounded-xl shadow-lg p-4 md:p-6 border border-purple-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-600 font-semibold">Cards/EFTS Total</p>
                <p className="text-xl md:text-2xl font-bold text-purple-700">R {cardsTotal.toFixed(2)}</p>
              </div>
              <CreditCard className="w-6 h-6 md:w-8 md:h-8 text-purple-500" />
            </div>
          </motion.div>

          <motion.div
            variants={rowVariants}
            whileHover={{ y: -4 }}
            className="bg-white rounded-xl shadow-lg p-4 md:p-6 border border-blue-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 font-semibold">Fuel Master Total</p>
                <p className="text-xl md:text-2xl font-bold text-blue-700">R {fuelTotal.toFixed(2)}</p>
              </div>
              <Fuel className="w-6 h-6 md:w-8 md:h-8 text-blue-500" />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CardsEftsTable;