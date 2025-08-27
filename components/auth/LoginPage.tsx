"use client";
import { motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [changeForm, setChangeForm] = useState(false);
    const [loginError, setLoginError] = useState("");
    const router = useRouter()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoginError('');
        setLoading(true);

        // Simulate login process
        setTimeout(() => {
            setLoading(false);
           router.replace("/admin/dashboard")
        }, 1500);
    };

    return (
        <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
            <div className="hidden lg:flex flex-1 items-center justify-center bg-gray-100 dark:bg-gray-800 relative overflow-hidden transition-colors duration-200">
                <motion.div

                    className="relative w-3/4 h-3/4"
                >
                    <Image
                        src="/bp.png"
                        alt="Platform Logo"
                        layout="fill"
                        objectFit="contain"
                        priority
                        className="opacity-90 dark:opacity-80 transition-opacity duration-200"
                    />
                </motion.div>
            </div>

            {/* Right Side - Login Form */}
            <div className="flex-1 flex items-center justify-center p-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md space-y-8"
                >
                    {/* Mobile Logo */}
                    <div className="lg:hidden mb-8 flex justify-center">
                        <div className="relative w-64 h-24">
                            <Image
                                src="/PetroGlobal.png"
                                alt="Platform Logo"
                                layout="fill"
                                objectFit="contain"
                                className="dark:invert transition-filter duration-200"
                            />
                        </div>
                    </div>

                    {/* Form Container */}
                    {!changeForm ? (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 transition-colors duration-200">
                            <div className="text-center mb-8">
                                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2 transition-colors duration-200">
                                    Unified Operations Portal
                                </h1>
                                <p className="text-gray-600 dark:text-gray-300 text-sm transition-colors duration-200">
                                    Secure access to all platform services
                                </p>
                            </div>

                            <form onSubmit={handleLogin} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-200">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500 focus:border-gray-400 dark:focus:border-gray-500 transition-all placeholder-gray-500 dark:placeholder-gray-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        placeholder="name@organization.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-200">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500 focus:border-gray-400 dark:focus:border-gray-500 transition-all placeholder-gray-500 dark:placeholder-gray-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        placeholder="••••••••"
                                    />
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full bg-gray-800 dark:bg-gray-700 text-white py-3 rounded-lg font-medium hover:bg-gray-700 dark:hover:bg-gray-600 transition-all flex justify-center items-center gap-2"
                                    type="submit"
                                >
                                    {loading ? (
                                        <div>Loading...</div>
                                    ) : (
                                        <>
                                            <span>Authenticate</span>
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </>
                                    )}
                                </motion.button>


                                {loginError && (
                                    <p className="text-red-500 dark:text-red-400 text-sm text-center mt-2 transition-colors duration-200">
                                        {loginError}
                                    </p>
                                )}
                            </form>

                            <div className="mt-6 text-center">
                                <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-300 font-medium transition-colors duration-200">
                                    Need access? Contact administrator
                                </a>
                            </div>
                        </div>
                    ) : (
                        <div>Password reset functionality would appear here</div>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default LoginPage;