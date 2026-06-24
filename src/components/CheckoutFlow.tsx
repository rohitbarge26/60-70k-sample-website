"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Lock, ShieldCheck, CheckCircle } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';

export default function CheckoutFlow() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCheckout = async () => {
    setIsProcessing(true);
    // Simulate payment gateway API request
    await new Promise(resolve => setTimeout(resolve, 2500));
    setIsProcessing(false);
    setIsSuccess(true);
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-24 px-6 flex flex-col lg:flex-row gap-12 items-start relative z-10">
      
      {/* Product Summary */}
      <div className="flex-1 space-y-8">
        <div>
          <div className="inline-block px-3 py-1 bg-brand-500/20 text-brand-500 text-xs font-semibold tracking-wider rounded-full uppercase mb-4">Enterprise Edition</div>
          <h2 className="text-4xl font-light mb-4">Quantum Engine v2</h2>
          <p className="text-gray-400">Next-generation hardware optimized for highly scalable AI inference.</p>
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center py-4 border-b border-white/10">
            <span className="text-gray-400">Base Price</span>
            <span className="text-white">$4,200.00</span>
          </div>
          <div className="flex justify-between items-center py-4 border-b border-white/10">
            <span className="text-gray-400">Taxes & Fees</span>
            <span className="text-white">Calculated at checkout</span>
          </div>
          <div className="flex justify-between items-center py-4">
            <span className="text-xl font-medium text-white">Total</span>
            <span className="text-3xl font-light text-brand-500">$4,200.00</span>
          </div>
        </div>

        <div className="flex gap-4 items-center text-sm text-gray-500">
          <ShieldCheck className="w-5 h-5 text-brand-500" />
          <span>30-day money-back guarantee. Zero risk.</span>
        </div>
      </div>

      {/* Payment Panel */}
      <div className="flex-1 w-full">
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div 
              key="checkout"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel p-8 rounded-3xl"
            >
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/10">
                <CreditCard className="text-white w-6 h-6" />
                <h3 className="text-xl text-white font-medium">Payment Details</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Cardholder Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-[#111827] border border-white/10 rounded-xl p-3 text-white focus:border-brand-500 focus:outline-none transition-colors" />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Card Number</label>
                  <div className="relative">
                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-[#111827] border border-white/10 rounded-xl p-3 pl-12 text-white focus:border-brand-500 focus:outline-none transition-colors" />
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-sm text-gray-400 mb-2">Expiry Date</label>
                    <input type="text" placeholder="MM/YY" className="w-full bg-[#111827] border border-white/10 rounded-xl p-3 text-white focus:border-brand-500 focus:outline-none transition-colors" />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm text-gray-400 mb-2">CVC</label>
                    <div className="relative">
                      <input type="text" placeholder="123" className="w-full bg-[#111827] border border-white/10 rounded-xl p-3 pl-12 text-white focus:border-brand-500 focus:outline-none transition-colors" />
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    </div>
                  </div>
                </div>

                <MagneticButton 
                  onClick={handleCheckout}
                  className="w-full py-4 rounded-xl font-medium text-white transition-all relative overflow-hidden flex items-center justify-center bg-brand-500 hover:bg-brand-600"
                >
                  {isProcessing && (
                    <motion.div 
                      className="absolute inset-0 bg-brand-600 z-0"
                      initial={{ x: '-100%' }}
                      animate={{ x: '100%' }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isProcessing ? 'Processing Payment...' : 'Pay $4,200.00'}
                  </span>
                </MagneticButton>

                <p className="text-center text-xs text-gray-500 pt-4 flex items-center justify-center gap-2">
                  <Lock className="w-3 h-3" /> Payments are secure and encrypted.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel p-12 rounded-3xl flex flex-col items-center justify-center text-center h-full min-h-[500px]"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <CheckCircle className="w-24 h-24 text-brand-500 mb-6" />
              </motion.div>
              <h3 className="text-3xl font-medium text-white mb-4">Payment Successful</h3>
              <p className="text-gray-400 mb-8">Your order for Quantum Engine v2 has been confirmed. A receipt has been sent to your email.</p>
              <button className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors">
                View Order Status
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
