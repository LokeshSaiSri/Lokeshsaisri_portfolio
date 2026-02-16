"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    // Reset form when modal opens
    useEffect(() => {
        if (isOpen) {
            setFormData({ name: '', email: '', message: '' });
            setStatus('idle');
            setErrorMessage('');
        }
    }, [isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        setErrorMessage('');

        const object = {
            access_key: "1a400a93-65f0-4416-aae0-7949640ae297",
            ...formData,
            subject: `New Contact from ${formData.name}`,
            from_name: "Portfolio Contact Form",
            botcheck: false // honeypot
        };

        const json = JSON.stringify(object);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: json,
            });

            const result = await response.json();
            if (result.success) {
                setStatus('success');
                // Close modal after success after a delay
                setTimeout(() => {
                    onClose();
                }, 3000);
            } else {
                setStatus('error');
                setErrorMessage(result.message || "Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting form", error);
            setStatus('error');
            setErrorMessage("Network error. Please try again later.");
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-offblack/80 backdrop-blur-sm z-[100]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed inset-0 z-[101] flex items-center justify-center p-4"
                        onClick={(e) => e.stopPropagation()} // Prevent click through to backdrop
                    >
                        <div className="bg-stark w-full max-w-lg shadow-2xl overflow-hidden relative border border-offblack/10">
                            {/* Decorative Elements */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cobalt to-ochre" />
                            <div className="absolute -top-10 -right-10 w-24 h-24 bg-cobalt/5 rounded-full blur-2xl pointer-events-none" />
                            <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-ochre/5 rounded-full blur-2xl pointer-events-none" />

                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 hover:bg-offblack/5 rounded-full transition-colors z-10"
                            >
                                <X className="w-5 h-5 text-offblack/60" />
                            </button>

                            <div className="p-8 md:p-10">
                                <h2 className="text-2xl md:text-3xl font-black mb-2 uppercase tracking-tighter">
                                    Initiate Transmission
                                </h2>
                                <p className="text-offblack/60 text-sm mb-8">
                                    Send a secure message directly to my inbox.
                                </p>

                                {status === 'success' ? (
                                    <div className="py-12 flex flex-col items-center justify-center text-center">
                                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                            <CheckCircle className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
                                        <p className="text-offblack/60">Thank you for reaching out. I'll get back to you shortly.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* Honeypot field (hidden) */}
                                        <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                                        <div className="space-y-4">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="relative group">
                                                    <input
                                                        type="text"
                                                        name="name"
                                                        required
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        placeholder="Your Name"
                                                        className="w-full bg-white text-offblack border border-offblack/10 px-4 py-3 text-sm focus:outline-none focus:border-cobalt transition-colors placeholder:text-offblack/30"
                                                    />
                                                    <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-cobalt transition-all duration-300 group-focus-within:w-full" />
                                                </div>
                                                <div className="relative group">
                                                    <input
                                                        type="email"
                                                        name="email"
                                                        required
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        placeholder="Email Address"
                                                        className="w-full bg-white text-offblack border border-offblack/10 px-4 py-3 text-sm focus:outline-none focus:border-cobalt transition-colors placeholder:text-offblack/30"
                                                    />
                                                    <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-cobalt transition-all duration-300 group-focus-within:w-full" />
                                                </div>
                                            </div>

                                            <div className="relative group">
                                                <textarea
                                                    name="message"
                                                    required
                                                    rows={4}
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    placeholder="Project details or inquiry..."
                                                    className="w-full bg-white text-offblack border border-offblack/10 px-4 py-3 text-sm focus:outline-none focus:border-cobalt transition-colors resize-none placeholder:text-offblack/30"
                                                />
                                                <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-cobalt transition-all duration-300 group-focus-within:w-full" />
                                            </div>
                                        </div>

                                        {status === 'error' && (
                                            <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded">
                                                <AlertCircle className="w-4 h-4" />
                                                {errorMessage}
                                            </div>
                                        )}

                                        <button
                                            type="submit"
                                            disabled={status === 'submitting'}
                                            className="w-full bg-cobalt text-white py-4 font-bold tracking-widest uppercase hover:bg-offblack transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group"
                                            data-cursor="hover"
                                        >
                                            {status === 'submitting' ? (
                                                <>
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                    Transmitting...
                                                </>
                                            ) : (
                                                <>
                                                    Send Transmission
                                                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                </>
                                            )}
                                        </button>

                                        <p className="text-[10px] text-center text-offblack/30 font-mono">
                                            SECURE ENCRYPTED CHANNEL // END-TO-END
                                        </p>
                                    </form>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ContactModal;
