"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Fuel, ShoppingCart, Car, Phone, AlertCircle } from 'lucide-react';

const DailySalesTable = () => {
  const data = [
    {
      id: 1,
      category: "Wet Sales",
      items: [
        {
          id: 11,
          description: "ULP 93",
          litres: "500,00",
          amount: "11 500,00",
          icon: <Fuel className="w-4 h-4" />
        },
        {
          id: 12,
          description: "ULP 95",
          litres: "500,00",
          amount: "11 500,00",
          icon: <Fuel className="w-4 h-4" />
        },
        {
          id: 13,
          description: "DIESEL 50 PPM",
          litres: "500,00",
          amount: "11 575,00",
          icon: <Fuel className="w-4 h-4" />
        },
        {
          id: 14,
          description: "DIESEL",
          litres: "500,00",
          amount: "11 575,00",
          icon: <Fuel className="w-4 h-4" />
        },
        {
          id: 15,
          description: "TOTAL WET SALES",
          litres: "2 000,00",
          amount: "46 150,00",
          icon: <AlertCircle className="w-4 h-4" />,
          isTotal: true
        }
      ]
    },
    {
      id: 2,
      category: "Dry Sales",
      items: [
        {
          id: 21,
          description: "SHOP (EXL VAT)",
          amount: "10 000,00",
          icon: <ShoppingCart className="w-4 h-4" />
        },
        {
          id: 22,
          description: "OIL (EXL VAT)",
          amount: "100,00",
          icon: <ShoppingCart className="w-4 h-4" />
        },
        {
          id: 23,
          description: "TAKEAWAY (EXCL VAT)",
          amount: "1 000,00",
          icon: <ShoppingCart className="w-4 h-4" />
        },
        {
          id: 24,
          description: "CAR WASH (ECL VAT)",
          amount: "1 000,00",
          icon: <Car className="w-4 h-4" />
        },
        {
          id: 25,
          description: "V V + TELKOM (EXCL VAT)",
          amount: "1 000,00",
          icon: <Phone className="w-4 h-4" />
        },
        {
          id: 26,
          description: "AIRTIME (EXCL VAT)",
          amount: "1 000,00",
          icon: <Phone className="w-4 h-4" />
        },
        {
          id: 27,
          description: "VAT",
          amount: "5 000,00",
          icon: <AlertCircle className="w-4 h-4" />
        }
      ]
    }
  ];

  const wetSalesTotal = 46150.00;
  const drySalesTotal = 10000 + 100 + 1000 + 1000 + 1000 + 1000 + 5000;
  const grandTotal = wetSalesTotal + drySalesTotal;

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Daily Sales Report</h1>
          <p className="text-gray-600">Fuel and merchandise sales summary</p>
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
              <div className="col-span-5">
                <h3 className="text-white font-semibold text-lg">Description</h3>
              </div>
              <div className="col-span-3 text-center">
                <h3 className="text-white font-semibold text-lg">Litres</h3>
              </div>
              <div className="col-span-3 text-right">
                <h3 className="text-white font-semibold text-lg">Amount</h3>
              </div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-100">
            {data.map((category) => (
              <React.Fragment key={category.id}>
                {/* Category Header */}
                <div className="bg-slate-100 px-4 md:px-6 py-3">
                  <h3 className="font-bold text-lg text-slate-800">{category.category}</h3>
                </div>
                
                {/* Category Items */}
                {category.items.map((item:any) => (
                  <motion.div
                    key={item.id}
                    variants={rowVariants}
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className={`px-4 md:px-6 py-4 transition-all duration-200 ${item.isTotal ? 'bg-blue-50 hover:bg-blue-100' : 'bg-white hover:bg-gray-50'}`}
                  >
                    <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
                      <div className="col-span-1 flex justify-center">
                        <div className={`p-2 rounded-full ${item.isTotal ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                          {item.icon}
                        </div>
                      </div>
                      <div className="col-span-5">
                        <p className={`font-medium ${item.isTotal ? 'text-blue-900 text-lg' : 'text-gray-900'}`}>
                          {item.description}
                        </p>
                      </div>
                      <div className="col-span-3 text-center">
                        <p className={`${item.isTotal ? 'font-bold text-blue-900' : 'text-gray-700'}`}>
                          {item.litres || '—'}
                        </p>
                      </div>
                      <div className="col-span-3 text-right">
                        <p className={`font-semibold ${item.isTotal ? 'text-blue-900 text-lg' : 'text-gray-900'}`}>
                          {item.amount}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </React.Fragment>
            ))}
          </div>

          {/* Grand Total Row */}
          <motion.div
            variants={rowVariants}
            className="bg-gradient-to-r from-slate-800 to-slate-700 border-t-2 border-slate-200"
          >
            <div className="px-4 md:px-6 py-5">
              <div className="grid grid-cols-12 gap-2 md:gap-4 items-center">
                <div className="col-span-1 flex justify-center">
                  <div className="p-2 rounded-full bg-slate-600 text-white">
                    <AlertCircle className="w-4 h-4" />
                  </div>
                </div>
                <div className="col-span-5">
                  <p className="font-bold text-xl text-white">GRAND TOTAL</p>
                </div>
                <div className="col-span-3 text-center">
                  <p className="text-white font-semibold">—</p>
                </div>
                <div className="col-span-3 text-right">
                  <motion.p
                    whileHover={{ scale: 1.05 }}
                    className="font-bold text-xl md:text-2xl text-white"
                  >
                    {grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 }).replace(/,/g, ' ')}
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

export default DailySalesTable;