"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Banknote, CreditCard, AlertCircle, Receipt } from 'lucide-react';

const BankedTable = () => {
  const moneyBankedData = [
    {
      id: 1,
      description: "Fuel",
      amount: 20000.00,
      type: "banked",
    },
    {
      id: 2,
      description: "Shop",
      amount: 25000.00,
      type: "banked",
    },
    {
      id: 3,
      description: "CONS NOT BANK",
      amount: 9.00,
      type: "banked",
    },
    {
      id: 4,
      description: "Car wash",
      amount: 1000.00,
      type: "banked",
    },
    {
      id: 5,
      description: "Airtime",
      amount: 1000.00,
      type: "banked",
    }
  ];

  const payOutsData = [
    {
      id: 1,
      description: "sasko",
      allocation: "",
      vat: 20.00,
      amount: 500.00,
      type: "payout",
    },
    {
      id: 2,
      description: "CITY OF TSWANE",
      allocation: "",
      vat: 1.00,
      amount: 2.00,
      type: "payout",
    },
    {
      id: 3,
      description: "SUNBAKE",
      allocation: "",
      vat: 1.00,
      amount: 2222.00,
      type: "payout",
    },
    {
      id: 4,
      description: "ALBANY",
      allocation: "",
      vat: 1.00,
      amount: 2.00,
      type: "payout",
    },
    {
      id: 5,
      description: "LIFESTYLE HERBALS",
      allocation: "",
      vat: 1.00,
      amount: 2.00,
      type: "payout",
    },
    {
      id: 6,
      description: "TRAILARENT",
      allocation: "",
      vat: 1.00,
      amount: 2.00,
      type: "payout",
    },
    {
      id: 7,
      description: "QUEUE FOR YOU",
      allocation: "",
      vat: 1.00,
      amount: 2.00,
      type: "payout",
    },
    {
      id: 8,
      description: "BLUE RIBBON",
      allocation: "",
      vat: 1.00,
      amount: 2.00,
      type: "payout",
    }
  ];

  const moneyBankedTotal = moneyBankedData.reduce((sum, item) => sum + item.amount, 0);
  const payOutsVatTotal = payOutsData.reduce((sum, item) => sum + item.vat, 0);
  const payOutsAmountTotal = payOutsData.reduce((sum, item) => sum + item.amount, 0);

  const getAmountColor = (amount:any) => {
    if (amount === 0) return "text-gray-500";
    return "text-green-600";
  };

  const getRowBgColor = (type:any) => {
    switch(type) {
      case 'payout': return 'bg-amber-50 hover:bg-amber-100';
      case 'banked': return 'bg-emerald-50 hover:bg-emerald-100';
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

  const formatNumber = (num:any) => {
    return new Intl.NumberFormat('en-ZA', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(num);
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Banked Report</h1>
          <p className="text-gray-600">Money banked and payouts summary</p>
        </motion.div>

        {/* Money Banked Table Card */}
        <motion.div
          variants={rowVariants}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden w-full mb-8"
        >
          {/* Table Header */}
          <div className="bg-gradient-to-r from-emerald-800 to-emerald-700 px-4 md:px-6 py-4">
            <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
              <div className="col-span-1"></div>
              <div className="col-span-7">
                <h3 className="text-white font-semibold text-lg flex items-center">
                  <Banknote className="w-5 h-5 mr-2" />
                  Money Banked
                </h3>
              </div>
              <div className="col-span-4 text-right">
                <h3 className="text-white font-semibold text-lg">Amount</h3>
              </div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-100">
            {moneyBankedData.map((item) => (
              <motion.div
                key={item.id}
                variants={rowVariants}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className={`px-4 md:px-6 py-4 transition-all duration-200 ${getRowBgColor(item.type)}`}
              >
                <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
                  <div className="col-span-1 flex justify-center">
                    <div className="p-2 rounded-full bg-emerald-100 text-emerald-600">
                      <Banknote className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="col-span-7">
                    <p className="font-medium text-gray-900 text-base md:text-lg">
                      {item.description}
                    </p>
                  </div>
                  <div className="col-span-4 text-right">
                    <p className={`font-bold text-base md:text-lg ${getAmountColor(item.amount)}`}>
                      {formatNumber(item.amount)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Total Row */}
          <motion.div
            variants={rowVariants}
            className="bg-gradient-to-r from-emerald-100 to-emerald-50 border-t-2 border-emerald-200"
          >
            <div className="px-4 md:px-6 py-5">
              <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
                <div className="col-span-1 flex justify-center">
                  <div className="p-2 rounded-full bg-emerald-200 text-emerald-700">
                    <AlertCircle className="w-4 h-4" />
                  </div>
                </div>
                <div className="col-span-7">
                  <p className="font-bold text-xl text-gray-900">Total</p>
                </div>
                <div className="col-span-4 text-right">
                  <motion.p
                    whileHover={{ scale: 1.05 }}
                    className={`font-bold text-xl md:text-2xl ${getAmountColor(moneyBankedTotal)}`}
                  >
                    {formatNumber(moneyBankedTotal)}
                  </motion.p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Pay Outs Table Card */}
        <motion.div
          variants={rowVariants}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden w-full mb-8"
        >
          {/* Table Header */}
          <div className="bg-gradient-to-r from-amber-800 to-amber-700 px-4 md:px-6 py-4">
            <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
              <div className="col-span-1"></div>
              <div className="col-span-4">
                <h3 className="text-white font-semibold text-lg">DESCRIPTION</h3>
              </div>
              <div className="col-span-2 text-center">
                <h3 className="text-white font-semibold text-lg">ALLOCATION</h3>
              </div>
              <div className="col-span-2 text-center">
                <h3 className="text-white font-semibold text-lg">Vat</h3>
              </div>
              <div className="col-span-3 text-right">
                <h3 className="text-white font-semibold text-lg">AMOUNT</h3>
              </div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-100">
            {payOutsData.map((item) => (
              <motion.div
                key={item.id}
                variants={rowVariants}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className={`px-4 md:px-6 py-4 transition-all duration-200 ${getRowBgColor(item.type)}`}
              >
                <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
                  <div className="col-span-1 flex justify-center">
                    <div className="p-2 rounded-full bg-amber-100 text-amber-600">
                      <Receipt className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="col-span-4">
                    <p className="font-medium text-gray-900 text-base md:text-lg">
                      {item.description}
                    </p>
                  </div>
                  <div className="col-span-2 text-center">
                    <p className="text-gray-600 text-base md:text-lg">
                      {item.allocation || "—"}
                    </p>
                  </div>
                  <div className="col-span-2 text-center">
                    <p className="font-medium text-base md:text-lg">
                      {formatNumber(item.vat)}
                    </p>
                  </div>
                  <div className="col-span-3 text-right">
                    <p className={`font-bold text-base md:text-lg ${getAmountColor(item.amount)}`}>
                      {formatNumber(item.amount)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Total Row */}
          <motion.div
            variants={rowVariants}
            className="bg-gradient-to-r from-amber-100 to-amber-50 border-t-2 border-amber-200"
          >
            <div className="px-4 md:px-6 py-5">
              <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
                <div className="col-span-1 flex justify-center">
                  <div className="p-2 rounded-full bg-amber-200 text-amber-700">
                    <AlertCircle className="w-4 h-4" />
                  </div>
                </div>
                <div className="col-span-4">
                  <p className="font-bold text-xl text-gray-900">TOTAL</p>
                </div>
                <div className="col-span-2 text-center">
                  <p className="text-gray-600 text-xl">—</p>
                </div>
                <div className="col-span-2 text-center">
                  <motion.p
                    whileHover={{ scale: 1.05 }}
                    className="font-bold text-xl md:text-2xl text-gray-900"
                  >
                    {formatNumber(payOutsVatTotal)}
                  </motion.p>
                </div>
                <div className="col-span-3 text-right">
                  <motion.p
                    whileHover={{ scale: 1.05 }}
                    className={`font-bold text-xl md:text-2xl ${getAmountColor(payOutsAmountTotal)}`}
                  >
                    {formatNumber(payOutsAmountTotal)}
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
            className="bg-white rounded-xl shadow-lg p-4 md:p-6 border border-emerald-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-600 font-semibold">Money Banked Total</p>
                <p className="text-xl md:text-2xl font-bold text-emerald-700">R {formatNumber(moneyBankedTotal)}</p>
              </div>
              <Banknote className="w-6 h-6 md:w-8 md:h-8 text-emerald-500" />
            </div>
          </motion.div>

          <motion.div
            variants={rowVariants}
            whileHover={{ y: -4 }}
            className="bg-white rounded-xl shadow-lg p-4 md:p-6 border border-amber-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-600 font-semibold">Pay Outs Total</p>
                <p className="text-xl md:text-2xl font-bold text-amber-700">R {formatNumber(payOutsAmountTotal)}</p>
              </div>
              <Receipt className="w-6 h-6 md:w-8 md:h-8 text-amber-500" />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default BankedTable;