"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, CreditCard, Users, AlertCircle } from 'lucide-react';

const ShortsOverTable = () => {
  const data = [
    {
      id: 1,
      description: "CUSTOMER TO PAY",
      amount: 0,
      type: "receivable",
      icon: <Users className="w-4 h-4" />
    },
    {
      id: 2,
      description: "CARD DECLINED",
      amount: -1230.63,
      type: "declined",
      icon: <CreditCard className="w-4 h-4" />
    },
    {
      id: 3,
      description: "SHIFT SHORT JOCK",
      amount: -27.70,
      type: "shortage",
      icon: <TrendingDown className="w-4 h-4" />
    },
    {
      id: 4,
      description: "SHIFT SHORT ADAM",
      amount: -27.70,
      type: "shortage",
      icon: <TrendingDown className="w-4 h-4" />
    }
  ];

  const total = data.reduce((sum, item) => sum + item.amount, 0);

  const getAmountColor = (amount:any) => {
    if (amount === 0) return "text-gray-500";
    if (amount < 0) return "text-red-600";
    return "text-green-600";
  };

  const getRowBgColor = (type:any) => {
    switch(type) {
      case 'declined': return 'bg-red-50 hover:bg-red-100';
      case 'shortage': return 'bg-orange-50 hover:bg-orange-100';
      case 'receivable': return 'bg-blue-50 hover:bg-blue-100';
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shorts/Over Report</h1>
          <p className="text-gray-600">Daily cash reconciliation summary</p>
        </motion.div>

        {/* Main Table Card */}
        <motion.div
          variants={rowVariants}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden w-full"
        >
          {/* Table Header */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-4 md:px-6 py-4">
            <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
              <div className="col-span-1"></div>
              <div className="col-span-7">
                <h3 className="text-white font-semibold text-lg">Description</h3>
              </div>
              <div className="col-span-4 text-right">
                <h3 className="text-white font-semibold text-lg">Amount</h3>
              </div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-100">
            {data.map((item, index) => (
              <motion.div
                key={item.id}
                variants={rowVariants}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className={`px-4 md:px-6 py-4 transition-all duration-200 ${getRowBgColor(item.type)}`}
              >
                <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
                  <div className="col-span-1 flex justify-center">
                    <div className={`p-2 rounded-full ${
                      item.type === 'declined' ? 'bg-red-100 text-red-600' :
                      item.type === 'shortage' ? 'bg-orange-100 text-orange-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {item.icon}
                    </div>
                  </div>
                  <div className="col-span-7">
                    <p className="font-medium text-gray-900 text-base md:text-lg">
                      {item.description}
                    </p>
                  </div>
                  <div className="col-span-4 text-right">
                    <p className={`font-bold text-base md:text-lg ${getAmountColor(item.amount)}`}>
                      {item.amount === 0 ? '—' : 
                       item.amount < 0 ? `(${Math.abs(item.amount).toFixed(2)})` : 
                       item.amount.toFixed(2)
                      }
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Total Row */}
          <motion.div
            variants={rowVariants}
            className="bg-gradient-to-r from-slate-100 to-slate-50 border-t-2 border-slate-200"
          >
            <div className="px-4 md:px-6 py-5">
              <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
                <div className="col-span-1 flex justify-center">
                  <div className="p-2 rounded-full bg-slate-200 text-slate-700">
                    <AlertCircle className="w-4 h-4" />
                  </div>
                </div>
                <div className="col-span-7">
                  <p className="font-bold text-xl text-gray-900">TOTAL</p>
                </div>
                <div className="col-span-4 text-right">
                  <motion.p
                    whileHover={{ scale: 1.05 }}
                    className={`font-bold text-xl md:text-2xl ${total < 0 ? 'text-red-700' : 'text-green-700'}`}
                  >
                    {total < 0 ? `(${Math.abs(total).toFixed(2)})` : total.toFixed(2)}
                  </motion.p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>


      </motion.div>
    </div>
  );
};

export default ShortsOverTable;