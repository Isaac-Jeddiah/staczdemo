import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  MessageSquare,
  Settings,
  Home,
  LogOut,
  Bell,
} from "lucide-react";
import axios from "axios";
import ContactMessages from "./ContactMessages";

// ------------------- Admin Login -------------------
const AdminLogin = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isloggedIn, setIsLoggedIn] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const BACKEND_BASE =
        process.env.REACT_APP_BACKEND_URI ||
        process.env.BACKEND_URI;
      const response = await axios.post(`${BACKEND_BASE}/api/admin/login`, {
        username,
        password,
      },{ headers: { 'Content-Type': 'application/json' } });
      localStorage.setItem("adminToken", response.data.token);
      setIsLoggedIn(true);
      onLoginSuccess();
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
          className="w-full max-w-md lg:max-w-lg xl:max-w-xl"
        >
          <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-6 md:p-8 lg:p-10 relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full -translate-y-12 translate-x-12 md:-translate-y-16 md:translate-x-16 lg:-translate-y-20 lg:translate-x-20"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 bg-gradient-to-tr from-purple-400/20 to-blue-400/20 rounded-full translate-y-8 -translate-x-8 md:translate-y-12 md:-translate-x-12 lg:translate-y-16 lg:-translate-x-16"></div>

            <div className="relative">
              <div className="text-center mb-6 md:mb-8 lg:mb-10">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
                  className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 shadow-lg"
                >
                  <Settings className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-white" />
                </motion.div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  Admin Portal
                </h2>
                <p className="text-gray-600 text-sm md:text-base lg:text-lg">
                  Welcome back! Please sign in to continue
                </p>
              </div>

              <div className="space-y-4 md:space-y-6">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-lg"
                  >
                    <div className="flex items-center">
                      <X className="w-4 h-4 mr-2" />
                      {error}
                    </div>
                  </motion.div>
                )}

                <div className="space-y-4 md:space-y-5">
                  <div>
                    <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                      Username
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full px-4 py-3 md:py-4 lg:py-5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-gray-500 bg-gray-50 focus:bg-white text-sm md:text-base"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm md:text-base font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <input
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-3 md:py-4 lg:py-5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-gray-500 bg-gray-50 focus:bg-white text-sm md:text-base"
                      required
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  onClick={handleSubmit}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 md:py-4 lg:py-5 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 focus:ring-4 focus:ring-blue-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl text-sm md:text-base lg:text-lg"
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Signing in...
                    </div>
                  ) : (
                    "Sign In"
                  )}
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// ------------------- Admin Dashboard -------------------
const AdminDashboard = ({ onLogout }) => {
  const [activeSection, setActiveSection] = useState("messages");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const BACKEND_BASE = process.env.REACT_APP_BACKEND_URI 

        const response = await axios.get(`${BACKEND_BASE}/api/admin/messages`);

        setMessages(response.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    {
      id: "messages",
      label: "Messages",
      icon: MessageSquare,
      badge: messages.length,
    },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case "messages":
        return <ContactMessages />;
      case "dashboard":
        return (
          <div className="space-y-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Dashboard Overview
            </h1>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}

      {/* Main Content */}
      <div className="">
        <div className="bg-white shadow-sm border-b border-gray-200 px-4 md:px-6 lg:px-8 xl:px-6 py-3 md:py-4 lg:py-5 xl:py-4 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 md:gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="xl:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Menu className="w-5 h-5 md:w-6 md:h-6 text-gray-600" />
              </button>
              <div>
                <h2 className="text-base md:text-lg lg:text-xl xl:text-lg font-semibold text-gray-900 capitalize">
                  {activeSection}
                </h2>
                <p className="text-xs md:text-sm lg:text-base xl:text-sm text-gray-600">
                  Manage your {activeSection} efficiently
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-3"></div>
          </div>
        </div>
        <div className="p-4 md:p-6 lg:p-8 xl:p-6">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {renderContent()}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// ------------------- Main App -------------------
export default function AdminApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (token) setIsLoggedIn(true);
  }, []);

  const handleLoginSuccess = () => setIsLoggedIn(true);
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setIsLoggedIn(false);
  };

  return (
    <div className="font-sans">
      {!isLoggedIn ? (
        <AdminLogin onLoginSuccess={handleLoginSuccess} />
      ) : (
        <AdminDashboard onLogout={handleLogout} />
      )}
    </div>
  );
}
