import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronUp, ChevronDown, Mail, User, MessageSquare, Clock, Eye, Trash2, Filter, Download,X, Phone } from 'lucide-react';

const ContactMessages = () => {
    const [messages, setMessages] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const messagesPerPage = 5;
    const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });
    const [selectedMessage, setSelectedMessage] = useState(null);
    const [viewMode, setViewMode] = useState('table'); // 'table' or 'cards'
    
    useEffect(() => {
        const fetchMessages = async () => {
            try {
                 const BACKEND_BASE = process.env.REACT_APP_BACKEND_URI ;
                 const response = await fetch(`${BACKEND_BASE}/api/admin/messages`);
                
                 if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setMessages(data);
                setLoading(false);
               
            } catch (err) {
                setError(err);
                setLoading(false);
            }
        };
        fetchMessages();
    }, []);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1); // Reset to first page when searching
    };

    const handleSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedMessages = React.useMemo(() => {
        let sortableMessages = [...messages];
        if (sortConfig !== null) {
            sortableMessages.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableMessages;
    }, [messages, sortConfig]);

    const normalizedSearch = searchTerm ? searchTerm.trim().toLowerCase() : '';
    const filteredMessages = sortedMessages.filter((msg) => {
        const name = (msg && msg.name) ? String(msg.name).toLowerCase() : '';
        const email = (msg && msg.email) ? String(msg.email).toLowerCase() : '';
        const messageText = (msg && msg.message) ? String(msg.message).toLowerCase() : '';
        return (
            name.includes(normalizedSearch) ||
            email.includes(normalizedSearch) ||
            messageText.includes(normalizedSearch)
        );
    });

    const indexOfLastMessage = currentPage * messagesPerPage;
    const indexOfFirstMessage = indexOfLastMessage - messagesPerPage;
    const currentMessages = filteredMessages.slice(indexOfFirstMessage, indexOfLastMessage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);
    const totalPages = Math.ceil(filteredMessages.length / messagesPerPage);

    const getSortIcon = (columnKey) => {
        if (sortConfig.key === columnKey) {
            return sortConfig.direction === 'asc' ? 
                <ChevronUp className="w-4 h-4 inline ml-1" /> : 
                <ChevronDown className="w-4 h-4 inline ml-1" />;
        }
        return <ChevronUp className="w-4 h-4 inline ml-1 opacity-30" />;
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return '';
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const truncateMessage = (message, maxLength = 100) => {
        const text = message || '';
        return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
 };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-16">
                <div className="relative">
                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                </div>
                <p className="mt-4 text-gray-600 font-medium">Loading messages...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Messages</h3>
                <p className="text-red-600">Error fetching messages: {error.message}</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-2xl md:text-3xl font-bold text-gray-900"
                    >
                        Contact Messages
                    </motion.h2>
                    <p className="text-gray-600 mt-1">Manage and respond to customer inquiries</p>
                </div>
                
                <div className="flex items-center gap-3">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                        {filteredMessages.length} Messages
                    </span>
                    
                </div>
            </div>

            {/* Search and Filter Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by name, email, or message content..."
                            value={searchTerm}
                            onChange={handleSearch}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white"
                        />
                    </div>
                    
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setViewMode(viewMode === 'table' ? 'cards' : 'table')}
                            className="flex items-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                        >
                            <Filter className="w-4 h-4" />
                            {viewMode === 'table' ? 'Card View' : 'Table View'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Messages Display */}
            <AnimatePresence mode="wait">
                {viewMode === 'table' ? (
                    <motion.div
                        key="table"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
                    >
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 border-b border-gray-200">
                                    <tr>
                                        <th 
                                            onClick={() => handleSort('name')}
                                            className="px-6 py-4 text-left text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors"
                                        >
                                            <div className="flex items-center">
                                                <User className="w-4 h-4 mr-2" />
                                                Name {getSortIcon('name')}
                                            </div>
                                        </th>
                                        <th 
                                            onClick={() => handleSort('email')}
                                            className="px-6 py-4 text-left text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors"
                                        >
                                            <div className="flex items-center">
                                                <Mail className="w-4 h-4 mr-2" />
                                                Email {getSortIcon('email')}
                                            </div>
                                        </th>
                                        <th 
                                            onClick={() => handleSort('phone')}
                                            className="px-6 py-4 text-left text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors"
                                        >
                                            <div className="flex items-center">
                                                <Phone className="w-4 h-4 mr-2" />
                                                Phone {getSortIcon('phone')}
                                            </div>
                                        </th>
                                        <th 
                                            onClick={() => handleSort('message')}
                                            className="px-6 py-4 text-left text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors"
                                        >
                                            <div className="flex items-center">
                                                <MessageSquare className="w-4 h-4 mr-2" />
                                                Message {getSortIcon('message')}
                                            </div>
                                        </th>
                                        <th 
                                            onClick={() => handleSort('createdAt')}
                                            className="px-6 py-4 text-left text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors"
                                        >
                                            <div className="flex items-center">
                                                <Clock className="w-4 h-4 mr-2" />
                                                Timestamp {getSortIcon('createdAt')}
                                            </div>
                                        </th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {currentMessages.map((msg, index) => (
                                        <motion.tr
                                            key={msg.id || index}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="hover:bg-gray-50 transition-colors"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-gray-900">{(msg && msg.name) ? msg.name : ''}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-gray-600">{(msg && msg.email) ? msg.email : ''}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-gray-600">{msg.phone}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-gray-700 max-w-xs">
                                                    {truncateMessage(msg.message || '')}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-gray-600 text-sm">
                                                    {formatDate(msg.createdAt)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => setSelectedMessage(msg)}
                                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                        title="View full message"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </button>
                                                    
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="cards"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {currentMessages.map((msg, index) => (
                            <motion.div
                                key={msg.id || index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer"
                                onClick={() => setSelectedMessage(msg)}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                                            <span className="text-white font-medium text-sm">
                                                {(msg && msg.name) ? String(msg.name).charAt(0).toUpperCase() : ''}
                                            </span>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">{(msg && msg.name) ? msg.name : ''}</h3>
                                            <p className="text-sm text-gray-600">{(msg && msg.email) ? msg.email : ''}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">{(msg && msg.phone) ? msg.phone : ''}</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                                    {truncateMessage(msg.message || '', 120)}
                                </p>
                                
                                <div className="flex items-center justify-between text-xs text-gray-500">
                                    <span>{formatDate(msg.createdAt)}</span>
                                    <div className="flex items-center gap-2">
                                        <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                                            <Eye className="w-3 h-3" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* No Messages State */}
            {filteredMessages.length === 0 && !loading && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                    <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No messages found</h3>
                    <p className="text-gray-500">
                        {searchTerm ? 'Try adjusting your search criteria' : 'No contact messages available yet'}
                    </p>
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-sm text-gray-600">
                        Showing {indexOfFirstMessage + 1} to {Math.min(indexOfLastMessage, filteredMessages.length)} of {filteredMessages.length} messages
                    </div>
                    
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => currentPage > 1 && paginate(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            Previous
                        </button>
                        
                        <div className="flex items-center gap-1">
                            {Array.from({ length: totalPages }, (_, index) => (
                                <button
                                    key={index}
                                    onClick={() => paginate(index + 1)}
                                    className={`px-3 py-2 rounded-lg transition-colors ${
                                        currentPage === index + 1
                                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                                            : 'border border-gray-300 hover:bg-gray-50'
                                    }`}
                                >
                                    {index + 1}
                                </button>
                            ))}
                        </div>
                        
                        <button
                            onClick={() => currentPage < totalPages && paginate(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}

            {/* Message Detail Modal */}
            <AnimatePresence>
                {selectedMessage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedMessage(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="p-6 border-b border-gray-200">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xl font-semibold text-gray-900">Message Details</h3>
                                    <button
                                        onClick={() => setSelectedMessage(null)}
                                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                            
                            <div className="p-6 space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                                        <span className="text-white font-medium">
                                                {(selectedMessage && selectedMessage.name) ? String(selectedMessage.name).charAt(0).toUpperCase() : ''}
                                        </span>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">{(selectedMessage && selectedMessage.name) ? selectedMessage.name : ''}</h4>
                                        <p className="text-gray-600">{(selectedMessage && selectedMessage.email) ? selectedMessage.email : ''}</p>
                                        <p className="text-sm text-gray-500">{(selectedMessage && selectedMessage.createdAt) ? formatDate(selectedMessage.createdAt) : ''}</p>
                                        <p className="text-sm text-gray-500">{(selectedMessage && selectedMessage.updatedAt) ? formatDate(selectedMessage.updatedAt) : ''}</p>
                                        <p className="text-sm text-gray-500">{(selectedMessage && selectedMessage.phone) ? selectedMessage.phone : ''}</p>
                                    </div>
                                </div>
                                
                                <div>
                                    <h5 className="font-medium text-gray-900 mb-3">Message</h5>
                                    <div className="bg-gray-50 rounded-lg p-4">
                                        <p className="text-gray-700 leading-relaxed">{(selectedMessage && selectedMessage.message) ? selectedMessage.message : ''}</p>
                                    </div>
                                </div>
                                
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ContactMessages;