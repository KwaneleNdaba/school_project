"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { Building2, FileText, Calendar, DollarSign, Fuel, User, Users, Receipt, MapPin } from 'lucide-react';

const AccountsPage = () => {
    type Creditor = {
        id: number;
        date: string;
        invoiceNumber: string;
        creditor: string;
        totalAmount: number;
        shop: number | null;
        bakery: number | null;
        other: string | null;
        status: string;
    };

    const creditorsData: Creditor[] = [
        {
            id: 1,
            date: "25/9/2024",
            invoiceNumber: "INVISA2656058",
            creditor: "SG CONVENIENCE",
            totalAmount: 4723.29,
            shop: 4723.29,
            bakery: null,
            other: "PAID 03/10/2024",
            status: "paid"
        },
        {
            id: 2,
            date: "25/9/2024",
            invoiceNumber: "INV 001005",
            creditor: "PUFF BAR VAPES",
            totalAmount: 3960.00,
            shop: 3960.00,
            bakery: null,
            other: null,
            status: "unpaid"
        },
        {
            id: 3,
            date: "27/9/2024",
            invoiceNumber: "33462",
            creditor: "NEWBORN DISTRIBUTION",
            totalAmount: 759.00,
            shop: null,
            bakery: null,
            other: null,
            status: "unpaid"
        },
        {
            id: 4,
            date: "27/9/2024",
            invoiceNumber: "203353",
            creditor: "BANCO",
            totalAmount: 7758.44,
            shop: 7758.44,
            bakery: null,
            other: "PAID 03/10/2024",
            status: "paid"
        },
        {
            id: 5,
            date: "2024/03/10",
            invoiceNumber: "SL039",
            creditor: "SOLOOPY",
            totalAmount: 3266.84,
            shop: 3266.84,
            bakery: null,
            other: "PAID 05/09/2024",
            status: "paid"
        },
        {
            id: 6,
            date: "2024/02/10",
            invoiceNumber: "NB3359803798",
            creditor: "ABI",
            totalAmount: 12872.32,
            shop: 12872.32,
            bakery: null,
            other: "PAID 05/09/2024",
            status: "paid"
        },
        {
            id: 7,
            date: "2024/03/10",
            invoiceNumber: "EEE147162",
            creditor: "CON EXPRESS",
            totalAmount: 61806.64,
            shop: 61806.64,
            bakery: null,
            other: "PAID 05/09/2024",
            status: "paid"
        }
    ];

    const fuelMasterData = [
        { id: 1, description: "TFF", amount: 10000.00, type: "company" },
        { id: 2, description: "Johnny", amount: 1169.70, type: "employee" },
        { id: 3, description: "James", amount: 976.00, type: "employee" },
        { id: 4, description: "Lenny", amount: 10000.00, type: "employee" },
        { id: 5, description: "Frikie", amount: 699.00, type: "employee" },
        { id: 6, description: "Mz", amount: 500.04, type: "employee" },
        { id: 7, description: "Jeff", amount: 10000.00, type: "employee" },
        { id: 8, description: "Taxi", amount: 10000.00, type: "transport" },
        { id: 9, description: "Office", amount: 17.50, type: "office" },
        { id: 10, description: "Owner", amount: 22.00, type: "owner" }
    ];

    const fuelTotal = fuelMasterData.reduce((sum, item) => sum + item.amount, 0);

    const getStatusColor = (status: any) => {
        return status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800';
    };

    const getFuelIcon = (type: any) => {
        switch (type) {
            case 'company': return <Building2 className="w-4 h-4" />;
            case 'employee': return <User className="w-4 h-4" />;
            case 'transport': return <MapPin className="w-4 h-4" />;
            case 'office': return <Building2 className="w-4 h-4" />;
            case 'owner': return <Users className="w-4 h-4" />;
            default: return <Fuel className="w-4 h-4" />;
        }
    };

    const getFuelTypeColor = (type: any) => {
        switch (type) {
            case 'company': return 'bg-blue-100 text-blue-600';
            case 'employee': return 'bg-green-100 text-green-600';
            case 'transport': return 'bg-purple-100 text-purple-600';
            case 'office': return 'bg-gray-100 text-gray-600';
            case 'owner': return 'bg-yellow-100 text-yellow-600';
            default: return 'bg-blue-100 text-blue-600';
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
        <div className="min-h-screen w-full  p-6">
            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className=" mx-auto space-y-8"
            >
                {/* Header */}
                <motion.div
                    variants={rowVariants}
                    className="text-center mb-8"
                >
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">Accounts</h1>
                    <p className="text-gray-600">Financial overview and fuel management</p>
                </motion.div>

                {/* Creditors Section */}
                <motion.div variants={rowVariants}>
                    <div className="mb-6 flex items-center gap-3">
                        <div className="p-3 bg-blue-100 rounded-xl">
                            <Receipt className="w-6 h-6 text-blue-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">Creditors</h2>
                    </div>

                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                        {/* Creditors Header */}
                        <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-6 py-4">
                            <div className="grid grid-cols-12 gap-4 items-center text-white font-semibold">
                                <div className="col-span-1">Date</div>
                                <div className="col-span-2">Invoice #</div>
                                <div className="col-span-2">Creditor</div>
                                <div className="col-span-1 text-right">Total</div>
                                <div className="col-span-1 text-right">Shop</div>
                                <div className="col-span-1 text-right">Bakery</div>
                                <div className="col-span-2">Other</div>
                                <div className="col-span-2">Status</div>
                            </div>
                        </div>

                        {/* Creditors Body */}
                        <div className="divide-y divide-gray-100">
                            {creditorsData.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    variants={rowVariants}
                                    whileHover={{ backgroundColor: '#f8fafc' }}
                                    className="px-6 py-4 transition-all duration-200"
                                >
                                    <div className="grid grid-cols-12 gap-4 items-center">
                                        <div className="col-span-1 text-sm text-gray-600">
                                            {item.date}
                                        </div>
                                        <div className="col-span-2 text-sm font-mono text-gray-800">
                                            {item.invoiceNumber}
                                        </div>
                                        <div className="col-span-2 font-medium text-gray-900">
                                            {item.creditor}
                                        </div>
                                        <div className="col-span-1 text-right font-bold text-gray-900">
                                            R {item.totalAmount.toFixed(2)}
                                        </div>
                                        <div className="col-span-1 text-right text-gray-700">
                                            {item.shop ? `R ${item.shop.toFixed(2)}` : '—'}
                                        </div>
                                        <div className="col-span-1 text-right text-gray-700">
                                            {item.bakery ? `R ${item.bakery.toFixed(2)}` : '—'}
                                        </div>
                                        <div className="col-span-2 text-sm text-gray-600">
                                            {item.other || '—'}
                                        </div>
                                        <div className="col-span-2">
                                            <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(item.status)}`}>
                                                {item.status === 'paid' ? 'Paid' : 'Outstanding'}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Fuel Master Section */}
                <motion.div variants={rowVariants}>
                    <div className="mb-6 flex items-center gap-3">
                        <div className="p-3 bg-orange-100 rounded-xl">
                            <Fuel className="w-6 h-6 text-orange-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">Fuel Master</h2>
                    </div>

                    <div className="gap-8">
                        {/* Fuel Table */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                                {/* Fuel Header */}
                                <div className="bg-gradient-to-r from-orange-600 to-orange-500 px-6 py-4">
                                    <div className="grid grid-cols-12 gap-4 items-center text-white font-semibold">
                                        <div className="col-span-1"></div>
                                        <div className="col-span-7">Description</div>
                                        <div className="col-span-4 text-right">Amount</div>
                                    </div>
                                </div>

                                {/* Fuel Body */}
                                <div className="divide-y divide-gray-100">
                                    {fuelMasterData.map((item, index) => (
                                        <motion.div
                                            key={item.id}
                                            variants={rowVariants}
                                            whileHover={{ backgroundColor: '#fefefe' }}
                                            className="px-6 py-4 transition-all duration-200"
                                        >
                                            <div className="grid grid-cols-12 gap-4 items-center">
                                                <div className="col-span-1 flex justify-center">
                                                    <div className={`p-2 rounded-full ${getFuelTypeColor(item.type)}`}>
                                                        {getFuelIcon(item.type)}
                                                    </div>
                                                </div>
                                                <div className="col-span-7">
                                                    <p className="font-medium text-gray-900">
                                                        {item.description}
                                                    </p>
                                                </div>
                                                <div className="col-span-4 text-right">
                                                    <p className="font-bold text-gray-900">
                                                        R {item.amount.toFixed(2)}
                                                    </p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}

                                    {/* Total Row */}
                                    <div className="bg-gradient-to-r from-orange-100 to-orange-50 border-t-2 border-orange-200">
                                        <div className="px-6 py-5">
                                            <div className="grid grid-cols-12 gap-4 items-center">
                                                <div className="col-span-1 flex justify-center">
                                                    <div className="p-2 rounded-full bg-orange-200 text-orange-700">
                                                        <DollarSign className="w-4 h-4" />
                                                    </div>
                                                </div>
                                                <div className="col-span-7">
                                                    <p className="font-bold text-xl text-gray-900">Total</p>
                                                </div>
                                                <div className="col-span-4 text-right">
                                                    <p className="font-bold text-2xl text-orange-700 bg-orange-200 px-3 py-1 rounded-lg inline-block">
                                                        R {fuelTotal.toFixed(2)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>


                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default AccountsPage;