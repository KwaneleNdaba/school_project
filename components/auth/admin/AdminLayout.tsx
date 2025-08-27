"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
    Home, LayoutDashboard, FileText, Users,
    CreditCard, Banknote,
    LogOut
    ,
    TrendingUp,
    Receipt,
    Menu,
    X,
    Shield,
    Moon,
    Sun
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useMobileDetection } from "@/hooks/useMobileDetection";
import { ConfirmationModal } from "../ConfirmationModal";

interface MenuItem {
    title: string;
    icon: React.ReactNode;
    active?: boolean;
    children?: {
        title: string;
        icon: React.ReactNode;
        link: string;
        active?: string;
    }[];
}

interface SuperLayoutProps {
    children: React.ReactNode;
    isDarkMode?: boolean;
    onToggleDarkMode?: () => void;
}

export default function SuperLayout({
    children,
    isDarkMode = false,
    onToggleDarkMode
}: SuperLayoutProps) {
    const [isOpen, setIsOpen] = useState(false);
    const isMobile = useMobileDetection();
    const pathname = usePathname();
    const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
    const router = useRouter();

    const [menuItems] = useState<MenuItem[]>([
        {
            title: "HOME",
            icon: <Home className="w-5 h-5" />,
            children: [
                {
                    title: "Dashboard",
                    icon: <LayoutDashboard className="w-5 h-5" />,
                    link: "/admin/dashboard",
                },
            ],
        },
        {
            title: "MANAGEMENT",
            icon: <FileText className="w-5 h-5" />,
            children: [
                {
                    title: "Sales",
                    icon: <TrendingUp className="w-5 h-5" />, // Changed from Fuel to TrendingUp
                    link: "/admin/sales",
                },
                {
                    title: "Banked",
                    icon: <Banknote className="w-5 h-5" />, // Changed from Fuel to Banknote
                    link: "/admin/banked",
                },
                {
                    title: "Cards",
                    icon: <CreditCard className="w-5 h-5" />, // Changed from Users to CreditCard
                    link: "/admin/cards",
                },
                {
                    title: "Accounts",
                    icon: <Users className="w-5 h-5" />, // Changed from Package2 to Users
                    link: "/admin/accounts",
                },
                {
                    title: "Short Over",
                    icon: <Receipt className="w-5 h-5" />, // Changed from Factory to Receipt
                    link: "/admin/shortover",
                },
            ],
        },
    ]);

    const toggleMenu = () => setIsOpen(prev => !prev);

    useEffect(() => {
        if (isMobile) setIsOpen(false);
    }, [isMobile]);

    const handleLogout = () => router.push("/");

    const navVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: (i: number) => ({
            opacity: 1,
            x: 0,
            transition: { delay: i * 0.1, duration: 0.3 }
        }),
    };

    const sidebarVariants = {
        open: {
            width: isMobile ? "100%" : 280,
            transition: { type: "spring", stiffness: 300, damping: 30 }
        },
        closed: {
            width: isMobile ? 0 : 72,
            transition: { type: "spring", stiffness: 300, damping: 30 }
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            {/* Mobile Overlay */}
            {isMobile && isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-sm z-40 transition-colors duration-300"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <motion.nav
                variants={sidebarVariants as any}
                animate={isOpen ? "open" : "closed"}
                className={`
          ${isMobile ? 'fixed' : 'sticky'} 
          top-0 left-0 h-screen bg-white dark:bg-gray-800 shadow-lg border-r border-gray-200 dark:border-gray-700 
          flex flex-col z-50 overflow-hidden transition-colors duration-300
        `}
            >
                {/* Header */}
                <div className="h-16 px-6 flex items-center justify-between border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-700 dark:to-indigo-700 transition-colors duration-300">
                    <AnimatePresence mode="wait">
                        {isOpen ? (
                            <motion.div
                                key="expanded-logo"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.2 }}
                                className="flex items-center space-x-3"
                            >
                                <div className="w-8 h-8 bg-white dark:bg-gray-100 rounded-lg flex items-center justify-center transition-colors duration-300">
                                    <Shield className="w-5 h-5 text-purple-600 dark:text-purple-700" />
                                </div>
                                <div>
                                    <h1 className="text-white font-bold text-lg">PetroGlobal</h1>
                                    <p className="text-purple-100 dark:text-purple-200 text-xs transition-colors duration-300">Super Admin</p>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="collapsed-logo"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.2 }}
                                className="w-8 h-8 bg-white dark:bg-gray-100 rounded-lg flex items-center justify-center mx-auto transition-colors duration-300"
                            >
                                <Shield className="w-5 h-5 text-purple-600 dark:text-purple-700" />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {isMobile && isOpen && (
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-1 rounded-md text-white hover:bg-white/10 dark:hover:bg-white/20 transition-colors duration-200"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    )}
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
                    <div className="p-4 space-y-6">
                        {menuItems.map((section, sectionIndex) => (
                            <motion.div
                                key={section.title}
                                custom={sectionIndex}
                                initial="hidden"
                                animate="visible"
                                variants={navVariants}
                                className="space-y-2"
                            >
                                {isOpen && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: sectionIndex * 0.1 + 0.2 }}
                                    >
                                        <h3 className="px-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 transition-colors duration-300">
                                            {section.title}
                                        </h3>
                                    </motion.div>
                                )}

                                <div className="space-y-1">
                                    {section.children?.map((item, itemIndex) => {
                                        const isActive = pathname === item.link;
                                        return (
                                            <motion.div
                                                key={item.title}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: (sectionIndex * 0.1) + (itemIndex * 0.05) + 0.3 }}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                            >
                                                <Link
                                                    href={item.link}
                                                    className={`
                            group flex items-center px-3 py-2.5 rounded-lg transition-all duration-200
                            ${isActive
                                                            ? 'bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 shadow-sm border border-purple-200 dark:border-purple-500/30'
                                                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-200'
                                                        }
                          `}
                                                >
                                                    <span className={`
                            flex-shrink-0 transition-colors duration-200
                            ${isActive
                                                            ? 'text-purple-600 dark:text-purple-400'
                                                            : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'
                                                        }
                          `}>
                                                        {item.icon}
                                                    </span>

                                                    {isOpen && (
                                                        <span className="ml-3 text-sm font-medium truncate">
                                                            {item.title}
                                                        </span>
                                                    )}

                                                    {isActive && (
                                                        <motion.div
                                                            layoutId="activeIndicator"
                                                            className="ml-auto w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full transition-colors duration-300"
                                                            initial={false}
                                                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                                        />
                                                    )}
                                                </Link>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Dark Mode Toggle */}
                {isOpen && onToggleDarkMode && (
                    <div className="border-t border-gray-200 dark:border-gray-700 p-4 transition-colors duration-300">
                        <motion.button
                            onClick={onToggleDarkMode}
                            className="group w-full flex items-center px-3 py-2.5 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-200 transition-all duration-200"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {isDarkMode ? (
                                <Sun className="w-5 h-5 flex-shrink-0 text-yellow-500 dark:text-yellow-400" />
                            ) : (
                                <Moon className="w-5 h-5 flex-shrink-0 text-gray-600 dark:text-gray-400" />
                            )}
                            <span className="ml-3 text-sm font-medium">
                                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                            </span>
                        </motion.button>
                    </div>
                )}

                {/* Logout Section */}
                <div className="border-t border-gray-200 dark:border-gray-700 p-4 transition-colors duration-300">
                    <motion.button
                        onClick={() => setOpenConfirmationModal(true)}
                        className={`
              group w-full flex cursor-pointer items-center px-3 py-2.5 rounded-lg 
              text-gray-600 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400
              transition-all duration-200
              ${!isOpen && 'justify-center'}
            `}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <LogOut className="w-5 h-5 flex-shrink-0 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors" />
                        {isOpen && (
                            <span className="ml-3 text-sm font-medium">Logout</span>
                        )}
                    </motion.button>
                </div>
            </motion.nav>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-h-screen">
                {/* Header */}
                <header className="sticky top-0 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 z-30 shadow-sm transition-colors duration-300">
                    <div className="h-16 px-6 flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={toggleMenu}
                                className="p-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors duration-200"
                            >
                                <Menu className="w-5 h-5" />
                            </button>

                            <div className="hidden sm:block">
                                <nav className="flex space-x-1 text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">
                                    <span>Super Admin</span>
                                    <span>/</span>
                                    <span className="text-gray-900 dark:text-white font-medium transition-colors duration-300">
                                        {pathname.split('/').pop()?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                    </span>
                                </nav>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            {/* Dark Mode Toggle for Mobile/Header */}
                            {onToggleDarkMode && (
                                <button
                                    onClick={onToggleDarkMode}
                                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors duration-200 md:hidden"
                                    title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                                >
                                    {isDarkMode ? (
                                        <Sun className="w-5 h-5 text-yellow-500" />
                                    ) : (
                                        <Moon className="w-5 h-5" />
                                    )}
                                </button>
                            )}

                            <div className="hidden md:flex items-center space-x-3">
                                {/* Dark Mode Toggle for Desktop */}
                                {onToggleDarkMode && (
                                    <button
                                        onClick={onToggleDarkMode}
                                        className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 px-3 py-1.5 rounded-full transition-colors duration-200"
                                        title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                                    >
                                        {isDarkMode ? (
                                            <>
                                                <Sun className="w-3 h-3 text-yellow-500" />
                                                <span className="font-medium text-yellow-600 dark:text-yellow-400">Light</span>
                                            </>
                                        ) : (
                                            <>
                                                <Moon className="w-3 h-3" />
                                                <span className="font-medium">Dark</span>
                                            </>
                                        )}
                                    </button>
                                )}

                                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 bg-purple-50 dark:bg-purple-900/30 px-3 py-1.5 rounded-full transition-colors duration-300">
                                    <Shield className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                                    <span className="font-medium text-purple-700 dark:text-purple-300">Admin Panel</span>
                                </div>

                                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">
                                    <div className="w-2 h-2 bg-green-400 dark:bg-green-500 rounded-full animate-pulse"></div>
                                    <span>System Online</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="w-full overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
                    <div className="p-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="mx-50"
                        >
                            {children}
                        </motion.div>
                    </div>
                </main>
            </div>

            {/* Enhanced Status Bar (Bottom) */}
            <div className="fixed bottom-4 right-4 z-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 shadow-lg transition-colors duration-300 md:hidden"
                >
                    <div className="flex items-center space-x-2 text-xs">
                        <div className="w-1.5 h-1.5 bg-green-400 dark:bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-gray-600 dark:text-gray-400 font-medium">Online</span>
                    </div>
                </motion.div>
            </div>

            {/* Confirmation Modal */}
            <ConfirmationModal
                show={openConfirmationModal}
                isLoading={false}
                onClose={() => setOpenConfirmationModal(false)}
                onConfirm={handleLogout}
                message="Are you sure you want to log out?"
                confirmText="Log Out"
            />
        </div>
    );
}