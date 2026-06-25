/* 
  Namaskaram Patna - Customer Checkout Page (React SPA Version)
  
  Yeh page order details fill karne aur transaction execute karne ke liye hai.
  Isme is tarah ke features hain:
  - Form Fields: Name, Email, Phone aur Address validation.
  - Payment Selection: Cash on Delivery (COD) ya Razorpay Gateway.
  - Razorpay Gateway Overlay: Ek premium credit card simulation checkout modal jo real-time card validation, expiry aur CVV check karta hai.
  - Place Order Trigger: Cart values clear karta hai aur context list database me push karta hai.
*/

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import { useApp } from "../context/AppContext";
import { CreditCard, Truck, ShieldCheck, ShoppingCart, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CheckoutPage() {
  const { cart, appliedCoupon, placeOrder, user, toast, isLoggedIn } = useApp();
  
  // react-router-dom navigate handler
  const navigate = useNavigate();

  // Shipping form tracking local states
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [paymentMethod, setPaymentMethod] = useState("COD"); // COD, Razorpay
  const [isProcessing, setIsProcessing] = useState(false);

  // Login guard - redirect to login if user is not authenticated
  useEffect(() => {
    if (!isLoggedIn) {
      toast.warning("Please login first to place your order!");
      navigate("/login?redirect=/checkout");
    }
  }, [isLoggedIn]);
  
  // Razorpay simulated portal open status
  const [showRazorpay, setShowRazorpay] = useState(false);

  // Credit card credentials simulation states
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  // Subtotal calculations
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = appliedCoupon ? subtotal * (appliedCoupon.discountPercent / 100) : 0;
  const taxes = subtotal * 0.05;
  const delivery = subtotal > 500 || subtotal === 0 ? 0 : 40;
  const total = subtotal - discount + taxes + delivery;

  // Checkout submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !address) {
      toast.error("Please fill in all required fields!");
      return;
    }

    if (paymentMethod === "Razorpay") {
      // Razorpay modal check open
      setShowRazorpay(true);
    } else {
      // Direct Cash checkout processing
      processOrder("COD");
    }
  };

  // Process and finalize order
  const processOrder = (method) => {
    setIsProcessing(true);
    
    // Simulate transaction delay
    setTimeout(() => {
      const order = placeOrder({
        address,
        phone,
        paymentMethod: method
      });
      setIsProcessing(false);
      setShowRazorpay(false);
      toast.success(`Order Placed Successfully! Order ID: ${order.id}`);
      // redirect user to profile tracking
      navigate("/profile");
    }, 1500);
  };

  // Card details validation inside Razorpay modal
  const handleRazorpayPay = (e) => {
    e.preventDefault();
    if (cardNumber.length < 16 || !cardExpiry || cardCvv.length < 3) {
      toast.error("Please fill in valid card credentials!");
      return;
    }
    processOrder("Razorpay");
  };

  // Empty check fallback
  if (cart.length === 0 && !isProcessing) {
    return (
      <div className="min-h-screen flex flex-col bg-cream-50 dark:bg-neutral-950 font-sans">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-6 text-center">
          <p className="text-sm text-neutral-500">Your cart is empty. Please add items to checkout.</p>
        </div>
        <Footer />
      </div>
    );
  }

  // Animation variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 dark:bg-neutral-950 pb-16 lg:pb-0 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full relative overflow-hidden">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-2xl sm:text-3xl font-bold font-serif text-maroon-800 dark:text-gold-400 mb-8"
        >
          Checkout Delicacies
        </motion.h1>

        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Shipping Detail form (Left Panel) */}
          <motion.div variants={slideInLeft} className="lg:col-span-7 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-6 rounded-2xl shadow-sm">
            <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white border-b border-cream-100 dark:border-neutral-800 pb-2 mb-4 flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-terracotta-500" /> Shipping & Contact Details
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Email Address (Optional)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Delivery Address *</label>
                <textarea
                  required
                  rows="3"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                />
              </div>

              {/* Payment selection panel */}
              <div className="pt-4 border-t border-cream-100 dark:border-neutral-800">
                <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white mb-3 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-terracotta-500" /> Select Payment Method
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Cash selection box */}
                  <label className={`p-4 rounded-xl border cursor-pointer flex items-center justify-between transition ${
                    paymentMethod === "COD"
                      ? "border-maroon-700 bg-maroon-50/10 dark:border-gold-500"
                      : "border-cream-300 dark:border-neutral-800 hover:border-gold-600/30"
                  }`}>
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "COD"}
                        onChange={() => setPaymentMethod("COD")}
                        className="accent-maroon-700 cursor-pointer"
                      />
                      <div>
                        <p className="font-bold text-neutral-800 dark:text-white">Cash On Delivery (COD)</p>
                        <p className="text-[10px] text-neutral-400">Pay cash upon delivery.</p>
                      </div>
                    </div>
                  </label>

                  {/* Razorpay simulation box */}
                  <label className={`p-4 rounded-xl border cursor-pointer flex items-center justify-between transition ${
                    paymentMethod === "Razorpay"
                      ? "border-maroon-700 bg-maroon-50/10 dark:border-gold-500"
                      : "border-cream-300 dark:border-neutral-800 hover:border-gold-600/30"
                  }`}>
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "Razorpay"}
                        onChange={() => setPaymentMethod("Razorpay")}
                        className="accent-maroon-700 cursor-pointer"
                      />
                      <div>
                        <p className="font-bold text-neutral-800 dark:text-white flex items-center gap-1.5">
                          Razorpay Gateway
                          <span className="text-[9px] px-1 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-bold rounded">Instant</span>
                        </p>
                        <p className="text-[10px] text-neutral-400">Card, UPI, Netbanking.</p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Proceed Trigger */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-terracotta-600 to-maroon-600 hover:from-terracotta-700 hover:to-maroon-700 text-white font-bold py-3 rounded-xl shadow-md transition transform hover:scale-102 flex items-center justify-center gap-2 text-xs font-serif cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Placing Order...
                  </>
                ) : (
                  paymentMethod === "Razorpay" ? "Proceed to Razorpay Payment" : "Place Order (COD)"
                )}
              </button>
            </form>
          </motion.div>

          {/* Cart items list breakdowns (Right Panel) */}
          <motion.div variants={slideInRight} className="lg:col-span-5 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-6 rounded-2xl shadow-sm space-y-4 text-xs">
            <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white border-b border-cream-100 dark:border-neutral-800 pb-2 flex items-center gap-1.5">
              <ShoppingCart className="w-4 h-4 text-terracotta-500" /> Cart Summary
            </h3>
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-cream-100 dark:bg-neutral-800 text-[10px] font-bold flex items-center justify-center shrink-0 border border-cream-200 dark:border-neutral-700 text-neutral-700 dark:text-cream-200">
                      {item.quantity}x
                    </span>
                    <span className="font-medium text-neutral-800 dark:text-cream-100 truncate max-w-[150px]">{item.name}</span>
                  </div>
                  <span className="font-bold text-neutral-700 dark:text-cream-200 font-mono">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-cream-100 dark:border-neutral-800 pt-4 space-y-2 text-neutral-500">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono">₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600 font-semibold">
                  <span>Coupon Discount</span>
                  <span className="font-mono">-₹{discount.toFixed(0)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>GST (5%)</span>
                <span className="font-mono">₹{taxes.toFixed(0)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span className="font-mono">{delivery > 0 ? `₹${delivery}` : "FREE"}</span>
              </div>
              <div className="border-t border-cream-100 dark:border-neutral-800 pt-3 flex justify-between items-center text-sm font-extrabold text-neutral-800 dark:text-white">
                <span>Grand Total</span>
                <span className="text-maroon-700 dark:text-gold-400 font-mono">₹{total.toFixed(0)}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-cream-100 dark:border-neutral-800 flex items-center gap-2 justify-center text-[10px] text-neutral-400">
              <ShieldCheck className="w-4 h-4 text-green-600" />
              <span>Secure checkout. SSL encrypted payments.</span>
            </div>
          </motion.div>

        </motion.div>

        {/* 
          Simulated Razorpay Overlay portal:
          Card check operations overlay modal
        */}
        {showRazorpay && (
          <AnimatePresence>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-neutral-900 border-2 border-blue-500 rounded-2xl w-[400px] overflow-hidden shadow-2xl text-neutral-800 dark:text-cream-100 text-xs"
              >
              
              {/* Portal Header */}
              <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="bg-white text-blue-700 font-bold p-1 rounded">R</div>
                  <div>
                    <h4 className="text-sm font-bold leading-tight">Razorpay Checkout</h4>
                    <p className="text-[10px] text-blue-100">Paying Namaskaram Patna</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowRazorpay(false)}
                  className="text-blue-200 hover:text-white font-bold text-xs cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              {/* Amount Info details */}
              <div className="bg-blue-50 dark:bg-neutral-800 p-4 border-b border-blue-100 dark:border-neutral-800 flex justify-between items-center font-mono">
                <span className="font-semibold text-neutral-600 dark:text-neutral-400">Order ID: NP-TXN-{Math.floor(100000+Math.random()*900000)}</span>
                <span className="font-extrabold text-blue-600 dark:text-blue-400 text-sm">₹{total.toFixed(0)}</span>
              </div>

              {/* Credit card credentials submission forms */}
              <form onSubmit={handleRazorpayPay} className="p-5 space-y-4">
                <div>
                  <label className="block text-neutral-500 mb-1 font-bold">Card Number</label>
                  <input
                    type="text"
                    required
                    placeholder="4111 2222 3333 4444"
                    maxLength="16"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ""))}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 font-mono text-sm dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-500 mb-1 font-bold">Expiry Date</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      maxLength="5"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 font-mono text-sm dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-500 mb-1 font-bold">CVV</label>
                    <input
                      type="password"
                      required
                      placeholder="•••"
                      maxLength="3"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 font-mono text-sm dark:text-white"
                    />
                  </div>
                </div>

                {/* secure compliance indicators */}
                <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800/40 p-2.5 rounded-lg flex items-center gap-1.5 text-[10px] text-green-700 dark:text-green-400">
                  <ShieldCheck className="w-4.5 h-4.5" />
                  <span>Verified by Visa / MasterCard SecureCode</span>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md transition transform hover:scale-102 flex items-center justify-center gap-2 text-xs cursor-pointer font-serif"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Verifying OTP...
                    </>
                  ) : (
                    `Pay ₹${total.toFixed(0)} Securely`
                  )}
                </button>
              </form>

              </motion.div>
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
