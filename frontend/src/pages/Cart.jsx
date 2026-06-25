/* 
  Namaskaram Patna - Shopping Cart Page Component (React SPA Version)
  
  Yeh page user ko select kiye gaye items ki list dikhata hai.
  Isme is tarah ke features hain:
  - Quantity controls (Minus, Plus) aur delete option.
  - Coupon code entry bar jo discount percentage deduct karta hai.
  - Pricing calculation breakdowns (Subtotal, GST Tax, Delivery, Coupon Discount).
  - Rewards progression indicator.
*/

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import { useApp } from "../context/AppContext";
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight, Ticket, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
  // Global cart methods fetch kar rahe hain
  const { cart, updateCartQuantity, removeFromCart, applyCoupon, appliedCoupon, isLoggedIn, toast } = useApp();
  const navigate = useNavigate();
  
  // Coupon input tracking states
  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  // Subtotal equation calculation (ex: 2 * 180 + 1 * 210 = 570)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  // Discount subtraction calculations
  const discount = appliedCoupon ? subtotal * (appliedCoupon.discountPercent / 100) : 0;
  
  // GST Tax computation (5% GST rate)
  const taxes = subtotal * 0.05;
  
  // Delivery rules (Free delivery above ₹500, else standard ₹40)
  const delivery = subtotal > 500 || subtotal === 0 ? 0 : 40;
  
  // Grand final total calculations
  const total = subtotal - discount + taxes + delivery;

  // Coupon code trigger click handler
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError("");
    setCouponSuccess("");
    
    if (!couponCode.trim()) return;

    // Apply Coupon call back
    const res = applyCoupon(couponCode);
    if (res.success) {
      setCouponSuccess(res.message);
      setCouponCode("");
    } else {
      setCouponError(res.message);
    }
  };

  // Animation variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 dark:bg-neutral-950 pb-16 lg:pb-0 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full overflow-hidden">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-2xl sm:text-3xl font-bold font-serif text-maroon-800 dark:text-gold-400 mb-8 flex items-center gap-2"
        >
          <ShoppingBag className="w-6 h-6 text-terracotta-500" />
          Your Shopping Cart
        </motion.h1>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Cart Items List Grid (Left Panel) */}
            <motion.div variants={staggerContainer} initial="hidden" animate="show" className="lg:col-span-8 space-y-4">
              <AnimatePresence mode="popLayout">
              {cart.map((item) => (
                <motion.div
                  variants={scaleIn}
                  layout
                  initial="hidden" animate="show" exit={{ opacity: 0, scale: 0.9, x: -20 }}
                  key={item.id}
                  className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4 text-xs"
                >
                  {/* Left part: Food visual & title specs */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover border border-cream-200 dark:border-neutral-800 shrink-0"
                    />
                    <div>
                      <span className="text-3xs uppercase tracking-widest text-neutral-400 font-bold">{item.category}</span>
                      <h3 className="font-bold text-sm text-neutral-800 dark:text-white leading-snug">{item.name}</h3>
                      <p className="text-xs text-neutral-400 font-medium">₹{item.price} each</p>
                    </div>
                  </div>

                  {/* Right part: Quantities count and item totals */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-cream-100 dark:border-neutral-800">
                    
                    {/* Quantity Selector buttons */}
                    <div className="flex items-center border border-cream-300 dark:border-neutral-800 rounded-lg p-0.5 bg-cream-50 dark:bg-neutral-950">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-neutral-500 hover:text-neutral-800 dark:hover:text-cream-100 transition cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-neutral-800 dark:text-white">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-neutral-500 hover:text-neutral-800 dark:hover:text-cream-100 transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Total item cost calculations */}
                    <span className="font-extrabold text-sm text-neutral-800 dark:text-cream-200 w-16 text-right font-mono">
                      ₹{item.price * item.quantity}
                    </span>

                    {/* Trash remove item */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 p-2 rounded-lg transition cursor-pointer"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  </motion.div>
              ))}
              </AnimatePresence>
            </motion.div>

            {/* Calculations summaries & promo registrations (Right Panel) */}
            <motion.div variants={slideInRight} initial="hidden" animate="show" className="lg:col-span-4 space-y-6">
              
              {/* Promo validation form */}
              <div className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-5 rounded-2xl shadow-sm">
                <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white mb-3 flex items-center gap-1.5">
                  <Ticket className="w-4 h-4 text-terracotta-500" /> Apply Discount Coupon
                </h3>
                <form onSubmit={handleApplyCoupon} className="flex gap-2 text-xs">
                  <input
                    type="text"
                    placeholder="Enter Coupon Code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="flex-1 bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-terracotta-500 dark:focus:border-gold-500 dark:text-white font-mono font-bold"
                  />
                  <button
                    type="submit"
                    className="bg-maroon-700 hover:bg-maroon-800 text-white text-xs font-bold px-4 py-2 rounded-xl transition shadow cursor-pointer"
                  >
                    Apply
                  </button>
                </form>

                {couponError && <p className="text-red-500 text-2xs font-semibold mt-2">{couponError}</p>}
                {couponSuccess && <p className="text-green-600 text-2xs font-semibold mt-2">{couponSuccess}</p>}

                {appliedCoupon && (
                  <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800/40 p-2.5 rounded-lg mt-3 flex justify-between items-center text-xs">
                    <div>
                      <span className="font-bold text-green-700 dark:text-green-400 font-mono">{appliedCoupon.code}</span>
                      <span className="text-[10px] text-green-600 dark:text-green-500 ml-1.5">({appliedCoupon.discountPercent}% Off)</span>
                    </div>
                    <span className="text-2xs text-green-700 bg-green-100 dark:bg-green-900 dark:text-green-300 px-1.5 py-0.5 rounded font-bold">Applied</span>
                  </div>
                )}
              </div>

              {/* Order total check card */}
              <div className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-6 rounded-2xl shadow-sm space-y-4">
                <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white border-b border-cream-100 dark:border-neutral-800 pb-2">
                  Order summary
                </h3>
                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between text-neutral-500">
                    <span>Subtotal</span>
                    <span className="font-semibold text-neutral-800 dark:text-cream-200 font-mono">₹{subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600 font-semibold">
                      <span>Discount</span>
                      <span className="font-mono">-₹{discount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-neutral-500">
                    <span>GST (5%)</span>
                    <span className="font-semibold text-neutral-800 dark:text-cream-200 font-mono">₹{taxes.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-500">
                    <span>Delivery Fees</span>
                    <span className="font-semibold text-neutral-800 dark:text-cream-200 font-mono">
                      {delivery > 0 ? `₹${delivery}` : <strong className="text-green-600 font-sans">FREE</strong>}
                    </span>
                  </div>
                  {delivery > 0 && (
                    <p className="text-[10px] text-neutral-400 italic">Add ₹{500 - subtotal} more for free delivery.</p>
                  )}
                </div>

                <div className="border-t border-cream-100 dark:border-neutral-800 pt-4 flex justify-between items-center text-sm font-bold text-neutral-800 dark:text-white">
                  <span>Grand Total</span>
                  <span className="text-base text-maroon-700 dark:text-gold-400 font-mono">₹{total.toFixed(0)}</span>
                </div>

                {/* Loyalty points rewards preview */}
                <div className="bg-gold-50 dark:bg-gold-950/20 border border-gold-400/30 p-3 rounded-xl flex items-start gap-2 text-xs">
                  <Sparkles className="w-4.5 h-4.5 text-gold-500 shrink-0 mt-0.5 animate-pulse" />
                  <div className="text-[10px] leading-relaxed">
                    <p className="font-bold text-gold-700 dark:text-gold-400">Loyalty Rewards Point</p>
                    <p className="text-neutral-500 dark:text-neutral-400">Checkout now to gain <strong className="text-neutral-700 dark:text-white font-mono">+{Math.floor(total / 10)} points</strong> on this order.</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (!isLoggedIn) {
                      toast.warning("Please login first to place your order!");
                      navigate("/login?redirect=/checkout");
                      return;
                    }
                    navigate("/checkout");
                  }}
                  className="bg-gradient-to-r from-terracotta-600 to-maroon-600 hover:from-terracotta-700 hover:to-maroon-700 text-white font-bold py-3 rounded-xl w-full shadow-md transition transform hover:scale-102 active:scale-98 flex items-center justify-center gap-1.5 text-xs text-center cursor-pointer font-serif"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4.5 h-4.5" />
                </button>
              </div>

            </motion.div>

          </div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-20 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 rounded-3xl p-6 max-w-md mx-auto text-xs">
            <div className="w-16 h-16 rounded-full bg-cream-100 dark:bg-neutral-800 flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8 text-neutral-400" />
            </div>
            <h3 className="font-serif font-bold text-lg text-neutral-800 dark:text-white">Your Cart is Empty</h3>
            <p className="text-neutral-400 mt-2">Looks like you haven't added any delicacies to your cart yet.</p>
            <div className="mt-6">
              <Link
                to="/menu"
                className="bg-maroon-700 hover:bg-maroon-800 text-white text-xs font-bold px-6 py-2.5 rounded-full shadow-md transition inline-flex items-center gap-1 cursor-pointer"
              >
                Go to Menu Board
              </Link>
            </div>
          </motion.div>
        )}
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
