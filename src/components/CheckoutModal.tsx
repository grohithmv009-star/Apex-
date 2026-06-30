import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, ShoppingCart, ArrowRight, Check, X, Download, HelpCircle, Sparkles } from 'lucide-react';
import { Template, ColorPreset } from '../types';

interface CheckoutModalProps {
  template: Template;
  colorPreset: ColorPreset;
  onClose: () => void;
  isLight?: boolean;
}

export default function CheckoutModal({
  template,
  colorPreset,
  onClose,
  isLight = false,
}: CheckoutModalProps) {
  // Input fields state
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  
  // Interaction/Focus states for 3D card flipping
  const [isFlipped, setIsFlipped] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'form' | 'success'>('form');

  // Input formatting handles
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ''); // numbers only
    value = value.substring(0, 16); // max 16 digits
    // Format card number with spacing every 4 digits
    const formattedValue = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formattedValue);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ''); // numbers only
    value = value.substring(0, 4); // max 4 digits
    if (value.length > 2) {
      setCardExpiry(`${value.substring(0, 2)}/${value.substring(2)}`);
    } else {
      setCardExpiry(value);
    }
  };

  const handleCVVChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').substring(0, 3); // max 3 digits
    setCardCVV(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cardNumber.length < 19 || cardExpiry.length < 5 || cardCVV.length < 3 || !cardName) {
      alert('Please fill out all payment details with valid coordinates.');
      return;
    }
    // Success flow trigger
    setCheckoutStep('success');
  };

  // Helper trigger to download the template files instantly
  const handleDownloadSuccess = () => {
    const element = document.createElement("a");
    const file = new Blob([`<!-- Apex Template Export - ${template.name} -->`], { type: 'text/html' });
    element.href = URL.createObjectURL(file);
    element.download = `${template.id}-bundle.zip`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div id="checkout-modal-backdrop" className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        id="checkout-modal-panel"
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        className={`relative border rounded-3xl w-full max-w-4xl min-h-[520px] overflow-hidden flex flex-col md:flex-row transition-colors duration-300 ${
          isLight ? 'bg-white border-slate-300 shadow-2xl' : 'bg-zinc-950 border-zinc-800 shadow-[0_30px_70px_rgba(0,0,0,0.8)]'
        }`}
      >
        {/* Close Button absolute */}
        <button
          id="close-checkout-modal"
          onClick={onClose}
          className={`absolute top-4 right-4 z-40 p-2 rounded-full backdrop-blur-md transition-all active:scale-95 cursor-pointer ${
            isLight
              ? 'bg-slate-100/80 hover:bg-slate-200 border border-slate-300/60 text-slate-500 hover:text-slate-800'
              : 'bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white'
          }`}
          aria-label="Close Checkout"
        >
          <X className="w-4 h-4" />
        </button>

        <AnimatePresence mode="wait">
          {checkoutStep === 'form' ? (
            <>
              {/* LEFT COLUMN: 3D CREDIT CARD DISPLAY */}
              <div className={`flex-1 p-6 md:p-8 border-b md:border-b-0 md:border-r flex flex-col justify-between items-center min-h-[300px] transition-colors ${
                isLight ? 'bg-slate-50 border-slate-200' : 'bg-zinc-900/40 border-zinc-850'
              }`}>
                <div>
                  <h4 className={`text-md font-bold mb-1.5 font-sans flex items-center gap-1.5 transition-colors ${isLight ? 'text-slate-850' : 'text-white'}`}>
                    <ShoppingCart className="w-4 h-4 text-indigo-500" />
                    <span>Purchase Summary</span>
                  </h4>
                  <div className={`flex items-center space-x-2.5 border px-3.5 py-2.5 rounded-xl mt-3 transition-colors ${
                    isLight ? 'bg-white border-slate-200' : 'bg-zinc-950 border-zinc-850'
                  }`}>
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-500 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20">
                      {template.category}
                    </span>
                    <span className={`text-sm font-semibold transition-colors ${isLight ? 'text-slate-800' : 'text-white'}`}>{template.name}</span>
                    <span className="text-zinc-400">•</span>
                    <span className={`text-sm font-mono font-bold transition-colors ${isLight ? 'text-slate-700' : 'text-zinc-200'}`}>${template.price}</span>
                  </div>
                </div>

                {/* 3D ROTATING CREDIT CARD INTERFACE */}
                <div 
                  className="relative w-[300px] h-[190px] my-6 select-none cursor-pointer"
                  style={{ perspective: '1000px' }}
                  onClick={() => setIsFlipped(!isFlipped)}
                >
                  <motion.div
                    className="w-full h-full relative"
                    style={{ transformStyle: 'preserve-3d' }}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                  >
                    {/* FRONT SIDE */}
                    <div 
                      className="absolute inset-0 rounded-2xl p-5 border flex flex-col justify-between text-white overflow-hidden shadow-2xl"
                      style={{
                        backfaceVisibility: 'hidden',
                        background: `linear-gradient(135deg, ${colorPreset.primary}dd, ${colorPreset.secondary}bb)`,
                        borderColor: `${colorPreset.primary}50`
                      }}
                    >
                      {/* Gloss gloss layer */}
                      <div className="absolute inset-0 bg-white/5 skew-x-12 -translate-y-12 pointer-events-none" />

                      {/* Header with chip */}
                      <div className="flex justify-between items-start">
                        <div className="w-9 h-7 bg-amber-400/40 border border-amber-300/30 rounded-md shadow-inner" />
                        <span className="font-mono text-xs tracking-widest font-black">APEX CARD</span>
                      </div>

                      {/* Card Number display */}
                      <div className="font-mono text-lg tracking-[0.2em] font-semibold py-2">
                        {cardNumber || '•••• •••• •••• ••••'}
                      </div>

                      {/* Holder & Expiry */}
                      <div className="flex justify-between items-end font-mono">
                        <div className="max-w-[70%]">
                          <p className="text-[7px] text-white/50 uppercase tracking-widest leading-none mb-1">CARDHOLDER</p>
                          <p className="text-xs font-bold truncate tracking-wide">{cardName.toUpperCase() || 'YOUR FULL NAME'}</p>
                        </div>
                        <div>
                          <p className="text-[7px] text-white/50 uppercase tracking-widest leading-none mb-1">EXPIRES</p>
                          <p className="text-xs font-bold tracking-widest">{cardExpiry || 'MM/YY'}</p>
                        </div>
                      </div>
                    </div>

                    {/* BACK SIDE */}
                    <div 
                      className="absolute inset-0 rounded-2xl border bg-zinc-900 border-zinc-800 flex flex-col justify-between text-white overflow-hidden shadow-2xl"
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)'
                      }}
                    >
                      {/* Black magnetic strip */}
                      <div className="w-full h-10 bg-black mt-4" />

                      {/* Sign Band & CVV */}
                      <div className="px-5 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[7px] text-zinc-500 font-mono">SIGNATURE BLOCK</span>
                          <span className="text-[7px] text-zinc-500 font-mono">NOT VALID UNLESS SIGNED</span>
                        </div>
                        <div className="w-full h-8 bg-zinc-800 rounded flex items-center justify-end px-3 font-mono font-bold text-sm text-zinc-300 relative">
                          <div className="absolute inset-0 bg-stripe opacity-25" />
                          <span className="relative z-10 font-bold bg-white text-zinc-950 px-2 py-0.5 rounded tracking-widest italic">{cardCVV || '•••'}</span>
                        </div>
                      </div>

                      {/* Footer back details */}
                      <div className="p-4 flex justify-between items-center border-t border-zinc-950 bg-zinc-950/80">
                        <span className="text-[6px] text-zinc-500 font-mono">© 2026 APEX TECHNOLOGIES CO.</span>
                        <span className="text-[7px] text-zinc-400 font-mono font-bold">100% SECURE CHECKOUT</span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Secure Badge */}
                <div className={`flex items-center space-x-2 text-[10px] font-mono pt-4 w-full justify-center border-t transition-colors ${
                  isLight ? 'border-slate-200 text-slate-400' : 'border-zinc-900 text-zinc-500'
                }`}>
                  <ShieldCheck className="w-4 h-4 text-emerald-500/85" />
                  <span>256-BIT ENCRYPTION ACTIVE • SECURED PORTAL</span>
                </div>
              </div>

              {/* RIGHT COLUMN: PAYMENT FORM */}
              <form 
                onSubmit={handleSubmit}
                className="flex-1 p-6 md:p-8 flex flex-col justify-between space-y-6"
              >
                <div>
                  <h3 className={`text-xl font-bold font-sans transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>Payment Details</h3>
                  <p className={`text-xs mt-1 transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>
                    Enter your banking credentials to complete your template licensing purchase.
                  </p>
                </div>

                {/* Input Fields Stack */}
                <div className="space-y-4">
                  {/* Cardholder Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="card-name" className={`block text-xs font-mono transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>Cardholder Name</label>
                    <input
                      id="card-name"
                      type="text"
                      required
                      placeholder="e.g. Satoshi Nakamoto"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      onFocus={() => setIsFlipped(false)}
                      className={`w-full border focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl py-3 px-4 text-sm font-sans outline-none transition-all ${
                        isLight 
                          ? 'bg-slate-50 border-slate-250 text-slate-800 placeholder-slate-400' 
                          : 'bg-zinc-900/50 border-zinc-800 text-white placeholder-zinc-600'
                      }`}
                    />
                  </div>

                  {/* Card Number */}
                  <div className="space-y-1.5">
                    <label htmlFor="card-number" className={`block text-xs font-mono transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>Card Number</label>
                    <input
                      id="card-number"
                      type="text"
                      required
                      placeholder="4000 1234 5678 9010"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      onFocus={() => setIsFlipped(false)}
                      className={`w-full border focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl py-3 px-4 text-sm font-mono outline-none transition-all ${
                        isLight 
                          ? 'bg-slate-50 border-slate-250 text-slate-800 placeholder-slate-400' 
                          : 'bg-zinc-900/50 border-zinc-800 text-white placeholder-zinc-650'
                      }`}
                    />
                  </div>

                  {/* Expiry and CVV Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="card-expiry" className={`block text-xs font-mono transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>Expiration Date</label>
                      <input
                        id="card-expiry"
                        type="text"
                        required
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={handleExpiryChange}
                        onFocus={() => setIsFlipped(false)}
                        className={`w-full border focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl py-3 px-4 text-sm font-mono outline-none transition-all ${
                          isLight 
                            ? 'bg-slate-50 border-slate-250 text-slate-800 placeholder-slate-400' 
                            : 'bg-zinc-900/50 border-zinc-800 text-white placeholder-zinc-650'
                        }`}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="card-cvv" className={`block text-xs font-mono transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>CVV Security Code</label>
                      <input
                        id="card-cvv"
                        type="password"
                        required
                        placeholder="•••"
                        value={cardCVV}
                        onChange={handleCVVChange}
                        onFocus={() => setIsFlipped(true)}
                        className={`w-full border focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl py-3 px-4 text-sm font-mono outline-none transition-all ${
                          isLight 
                            ? 'bg-slate-50 border-slate-250 text-slate-800 placeholder-slate-400' 
                            : 'bg-zinc-900/50 border-zinc-800 text-white placeholder-zinc-650'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Submission CTA */}
                <button
                  id="submit-payment"
                  type="submit"
                  className={`w-full py-4 font-bold rounded-xl text-sm transition-all hover:scale-102 active:scale-98 flex items-center justify-center space-x-2 shadow-xl cursor-pointer ${
                    isLight
                      ? 'bg-slate-900 text-white hover:bg-slate-800'
                      : 'bg-white hover:bg-indigo-50 text-zinc-950'
                  }`}
                >
                  <span>Authorize Licensing Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            /* SUCCESS CELEBRATION CHOP */
            <motion.div
              id="success-celebration-pane"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full p-8 flex flex-col items-center justify-center text-center min-h-[480px] space-y-6"
            >
              {/* Confetti element */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-12 left-1/4 w-3 h-3 rounded-full bg-indigo-500 animate-ping" />
                <div className="absolute top-1/3 right-1/4 w-2 h-2 rounded-full bg-cyan-400 animate-ping delay-500" />
                <div className="absolute bottom-1/4 left-1/2 w-2.5 h-2.5 rounded-full bg-pink-500 animate-ping delay-300" />
              </div>

              <div className="w-20 h-20 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full flex items-center justify-center shadow-[0_0_50px_-10px_rgba(34,197,94,0.4)]">
                <Check className="w-10 h-10" />
              </div>

              <div className="space-y-2 max-w-md">
                <h3 className={`text-2xl md:text-3xl font-black font-sans tracking-tight transition-colors ${isLight ? 'text-slate-900' : 'text-white'}`}>Licensing Authorized!</h3>
                <p className={`text-sm leading-relaxed font-sans transition-colors ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>
                  Thank you for purchase! Your unique developer license for **{template.name}** has been recorded.
                  Your download package is fully compiled and ready below.
                </p>
              </div>

              {/* Package Stats Box */}
              <div className={`border rounded-2xl p-4 w-full max-w-sm text-left space-y-1.5 font-mono text-xs transition-colors ${
                isLight ? 'bg-slate-50 border-slate-200' : 'bg-zinc-900/60 border-zinc-850'
              }`}>
                <div className="flex justify-between">
                  <span className={isLight ? 'text-slate-400' : 'text-zinc-500'}>Transaction ID:</span>
                  <span className={isLight ? 'text-slate-800' : 'text-white'}>APX-78564293</span>
                </div>
                <div className="flex justify-between">
                  <span className={isLight ? 'text-slate-400' : 'text-zinc-500'}>Authorized License:</span>
                  <span className="text-amber-500 font-bold">Commercial Developer</span>
                </div>
                <div className="flex justify-between">
                  <span className={isLight ? 'text-slate-400' : 'text-zinc-500'}>File Type:</span>
                  <span className={isLight ? 'text-slate-800' : 'text-white'}>ZIP Bundle (HTML/CSS/Config)</span>
                </div>
              </div>

              {/* Instant Download Action */}
              <div className="flex space-x-3 w-full max-w-sm">
                <button
                  id="checkout-close-success"
                  onClick={onClose}
                  className={`flex-1 py-3.5 border rounded-xl text-xs font-semibold font-sans transition-colors cursor-pointer ${
                    isLight
                      ? 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-950'
                      : 'border-zinc-850 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white'
                  }`}
                >
                  Done
                </button>
                <button
                  id="download-success-bundle"
                  onClick={handleDownloadSuccess}
                  className="flex-1 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold font-sans transition-transform hover:scale-102 flex items-center justify-center space-x-1.5 shadow-lg shadow-indigo-600/20 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Bundle</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
