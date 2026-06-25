import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BottomNav from "../../components/BottomNav";
import { useApp } from "../../context/AppContext";
import { ShieldAlert, DollarSign, ShoppingCart, Calendar, Users, Star, Plus, ShieldCheck, Check, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminDashboard() {
  const { user, orders, reservations, reviews, menu, coupons, adminAddCoupon, adminApproveReview, adminRejectReview, toast } = useApp();
  
  // Local states for new promo coupon registers
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(15);
  const [showOrderBreakdown, setShowOrderBreakdown] = useState(false);
  const [minOrder, setMinOrder] = useState(500);

  // Security authorization verification check
  if (user.role !== "ADMIN" && user.role !== "MANAGER") {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-neutral-950 font-sans">
        <Navbar />
        <main className="max-w-md mx-auto px-4 py-20 flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/20 text-red-500 flex items-center justify-center mb-6 shadow-sm">
            <ShieldAlert className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Access Restricted</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
            Your current role is <strong className="text-red-500 uppercase">{user.role}</strong>. This area is reserved for Administrators and Managers.
          </p>
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 p-4 rounded-xl text-sm text-gray-600 dark:text-gray-400 shadow-sm w-full">
            <p>Please log in with appropriate privileges at the <Link to="/login" className="font-semibold text-blue-600 hover:underline">Login Page</Link>.</p>
          </div>
        </main>
        <Footer />
        <BottomNav />
      </div>
    );
  }

  // total sales calculations - Only count DELIVERED orders revenue
  const totalSales = orders
    .filter((o) => o.status === "DELIVERED")
    .reduce((sum, o) => sum + (o.total || 0), 0);

  // Order status breakdown counters
  const ordersByStatus = {
    NEW: orders.filter(o => o.status === "NEW").length,
    ACCEPTED: orders.filter(o => o.status === "ACCEPTED").length,
    PREPARING: orders.filter(o => o.status === "PREPARING").length,
    DELIVERED: orders.filter(o => o.status === "DELIVERED").length,
    CANCELLED: orders.filter(o => o.status === "CANCELLED").length,
  };

  // moderation counters
  const pendingReservations = reservations.filter((r) => r.status === "PENDING").length;
  const pendingReviews = reviews.filter((r) => !r.approved).length;

  // Coupon creator submission handler
  const handleAddCoupon = (e) => {
    e.preventDefault();
    if (!couponCode) return;
    adminAddCoupon({
      code: couponCode.toUpperCase(),
      discountPercent: Number(discountPercent),
      minOrder: Number(minOrder)
    });
    setCouponCode("");
    toast.success(`Coupon code ${couponCode.toUpperCase()} registered!`);
  };

  const staff = [
    { name: "Aarav Sharma", email: "aarav@example.com", role: "ADMIN", avatar: "AS" },
    { name: "Suresh Pillai", email: "suresh@example.com", role: "MANAGER", avatar: "SP" },
    { name: "Ram Chandra", email: "ram@example.com", role: "CASHIER", avatar: "RC" }
  ];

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

  const slideInLeft = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-[#0a0a0a] font-sans pb-16 lg:pb-0">
      <Navbar />

      <main className="flex-1 w-full pb-12">
        {/* --- PREMIUM DASHBOARD HEADER --- */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-gradient-to-r from-gray-900 to-gray-800 text-white pt-10 pb-20 px-4 sm:px-6 lg:px-8 border-b border-gray-800 relative overflow-hidden"
        >
          {/* Subtle background pattern */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
              <p className="text-gray-400 mt-1 text-sm font-medium">Namaskaram Patna live operations tracking and management.</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                <span className="text-xs font-semibold tracking-wider uppercase text-gray-200">
                  Logged in as {user.role}
                </span>
              </div>
              <Link to="/admin/sliders" className="text-xs bg-white text-gray-900 font-bold px-4 py-2 rounded-full shadow hover:bg-gray-100 transition">
                Manage Sliders
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 space-y-8">
          
          {/* --- KPI STATS GRID --- */}
          <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div variants={scaleIn} className="bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-neutral-800 hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Total Sales (Delivered)</p>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">₹{totalSales.toLocaleString()}</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-50 dark:bg-green-500/10 flex items-center justify-center text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>
              <p className="text-[10px] text-gray-400 mt-2">Only includes delivered orders</p>
            </motion.div>

            <motion.div variants={scaleIn} onClick={() => setShowOrderBreakdown(true)} className="bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-neutral-800 hover:shadow-md transition-shadow group cursor-pointer hover:border-blue-300 dark:hover:border-blue-700">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Total Orders</p>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{orders.length}</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                  <ShoppingCart className="w-6 h-6" />
                </div>
              </div>
              <p className="text-[10px] text-blue-500 mt-2 font-semibold">Click to view breakdown →</p>
            </motion.div>

            <motion.div variants={scaleIn} className="bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-neutral-800 hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Pending Bookings</p>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{pendingReservations}</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform">
                  <Calendar className="w-6 h-6" />
                </div>
              </div>
            </motion.div>

            <motion.div variants={scaleIn} className="bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-neutral-800 hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Menu Items</p>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{menu.length}</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-purple-50 dark:bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* --- WORKSPACE PANELS --- */}
          <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: Promos */}
            <motion.div variants={slideInLeft} className="lg:col-span-5 space-y-8">
              <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-[#ff5722]/10 rounded-lg text-[#ff5722]">
                    <Plus className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white">Create Promo Coupon</h3>
                </div>

                <form onSubmit={handleAddCoupon} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5 uppercase tracking-wider">Coupon Code *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., FESTIVE25"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-neutral-950 border border-gray-200 dark:border-neutral-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#ff5722]/50 focus:border-[#ff5722] transition-all text-gray-900 dark:text-white font-mono font-bold placeholder-gray-400"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5 uppercase tracking-wider">Discount (%) *</label>
                      <input
                        type="number"
                        required
                        min="5"
                        max="90"
                        value={discountPercent}
                        onChange={(e) => setDiscountPercent(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-neutral-950 border border-gray-200 dark:border-neutral-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#ff5722]/50 focus:border-[#ff5722] transition-all text-gray-900 dark:text-white font-mono font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5 uppercase tracking-wider">Min Order (₹) *</label>
                      <input
                        type="number"
                        required
                        min="100"
                        value={minOrder}
                        onChange={(e) => setMinOrder(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-neutral-950 border border-gray-200 dark:border-neutral-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#ff5722]/50 focus:border-[#ff5722] transition-all text-gray-900 dark:text-white font-mono font-bold"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-100 dark:text-gray-900 text-white font-bold py-3.5 rounded-xl transition-all shadow-md active:scale-[0.98] text-sm"
                  >
                    Register Promo Coupon
                  </button>
                </form>

                {coupons.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-gray-100 dark:border-neutral-800">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Active Coupons</h4>
                    <div className="flex flex-col gap-3">
                      {coupons.map((c) => (
                        <div key={c.code} className="flex justify-between items-center bg-gray-50 dark:bg-neutral-950/50 p-3.5 rounded-xl border border-gray-100 dark:border-neutral-800">
                          <div>
                            <p className="font-mono font-bold text-gray-900 dark:text-white text-sm">{c.code}</p>
                            <p className="text-[10px] text-gray-500 font-medium mt-0.5">Min Order: ₹{c.minOrder}</p>
                          </div>
                          <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-bold px-2.5 py-1 rounded-md">
                            {c.discountPercent}% OFF
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Reviews & Staff */}
            <motion.div variants={slideInRight} className="lg:col-span-7 space-y-8">
              
              {/* Review Moderation */}
              <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-3xl p-6 shadow-sm flex flex-col h-[400px]">
                <div className="flex items-center justify-between mb-6 shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-yellow-50 dark:bg-yellow-500/10 rounded-lg text-yellow-500">
                      <Star className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">Review Moderation</h3>
                  </div>
                  {pendingReviews > 0 && (
                    <span className="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-xs font-bold px-2.5 py-1 rounded-full">
                      {pendingReviews} Pending
                    </span>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
                  <AnimatePresence>
                  {reviews.filter((r) => !r.approved).length > 0 ? (
                    reviews.filter((r) => !r.approved).map((rev) => (
                      <motion.div layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} key={rev.id} className="p-4 rounded-2xl border border-gray-100 dark:border-neutral-800 bg-gray-50/50 dark:bg-neutral-950/50 transition-colors hover:bg-gray-50 dark:hover:bg-neutral-900">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-neutral-800 flex items-center justify-center text-xs font-bold text-gray-500 dark:text-gray-400">
                              {rev.name.substring(0,2).toUpperCase()}
                            </div>
                            <div>
                              <h4 className="font-bold text-sm text-gray-900 dark:text-white leading-tight">{rev.name}</h4>
                              <span className="text-[10px] text-gray-500">{rev.createdAt}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 bg-white dark:bg-neutral-800 px-2 py-1 rounded-md shadow-sm border border-gray-100 dark:border-neutral-700">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs font-bold text-gray-700 dark:text-gray-200">{rev.rating}</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 pl-11 italic">"{rev.comment}"</p>
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => {
                              adminRejectReview(rev.id);
                              toast.error(`Review by ${rev.name} rejected.`);
                            }}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:text-red-600 hover:bg-red-50 dark:text-gray-400 dark:hover:text-red-400 dark:hover:bg-red-500/10 transition-colors"
                          >
                            <X className="w-3.5 h-3.5" /> Reject
                          </button>
                          <button
                            onClick={() => {
                              adminApproveReview(rev.id);
                              toast.success(`Review by ${rev.name} approved and published!`);
                            }}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-green-500 hover:bg-green-600 text-white shadow-sm hover:shadow transition-all active:scale-95"
                          >
                            <Check className="w-3.5 h-3.5" /> Approve
                          </button>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex flex-col items-center justify-center text-gray-400 space-y-3">
                      <div className="p-4 rounded-full bg-gray-50 dark:bg-neutral-900">
                        <Check className="w-8 h-8 text-gray-300 dark:text-gray-600" />
                      </div>
                      <p className="text-sm font-medium">All caught up! No pending reviews.</p>
                    </motion.div>
                  )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Staff Registry */}
              <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-purple-50 dark:bg-purple-500/10 rounded-lg text-purple-600">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white">Staff Registry</h3>
                </div>
                
                <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-neutral-800">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-gray-50 dark:bg-neutral-950/50 text-gray-500 dark:text-gray-400 uppercase tracking-wider text-[10px] font-bold">
                      <tr>
                        <th className="px-4 py-3">Team Member</th>
                        <th className="px-4 py-3">Contact</th>
                        <th className="px-4 py-3 text-right">Role</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-neutral-800">
                      {staff.map((s) => (
                        <tr key={s.email} className="hover:bg-gray-50/50 dark:hover:bg-neutral-950/30 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-neutral-700 dark:to-neutral-800 flex items-center justify-center text-xs font-bold text-gray-700 dark:text-gray-300 shadow-inner">
                                {s.avatar}
                              </div>
                              <span className="font-bold text-gray-900 dark:text-white">{s.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-gray-500 dark:text-gray-400 text-xs">
                            {s.email}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              s.role === 'ADMIN' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                              s.role === 'MANAGER' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                              'bg-gray-100 text-gray-700 dark:bg-neutral-800 dark:text-gray-300'
                            }`}>
                              {s.role}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </motion.div>
          </motion.div>
        </div>
      </main>

      <Footer />
      <BottomNav />

      {/* Order Breakdown Modal */}
      <AnimatePresence>
        {showOrderBreakdown && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowOrderBreakdown(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-6">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" /> Order Status Breakdown
                </h3>
                <p className="text-xs text-gray-400 mt-1">Total {orders.length} orders in the system</p>
              </div>

              <div className="p-6 space-y-3">
                {[
                  { label: "New / Placed", count: ordersByStatus.NEW, color: "bg-blue-500", textColor: "text-blue-700 dark:text-blue-300", bgColor: "bg-blue-50 dark:bg-blue-900/20" },
                  { label: "Accepted", count: ordersByStatus.ACCEPTED, color: "bg-purple-500", textColor: "text-purple-700 dark:text-purple-300", bgColor: "bg-purple-50 dark:bg-purple-900/20" },
                  { label: "Preparing", count: ordersByStatus.PREPARING, color: "bg-orange-500", textColor: "text-orange-700 dark:text-orange-300", bgColor: "bg-orange-50 dark:bg-orange-900/20" },
                  { label: "Delivered", count: ordersByStatus.DELIVERED, color: "bg-green-500", textColor: "text-green-700 dark:text-green-300", bgColor: "bg-green-50 dark:bg-green-900/20" },
                  { label: "Cancelled", count: ordersByStatus.CANCELLED, color: "bg-red-500", textColor: "text-red-700 dark:text-red-300", bgColor: "bg-red-50 dark:bg-red-900/20" },
                ].map((item) => (
                  <div key={item.label} className={`flex items-center justify-between p-4 rounded-2xl ${item.bgColor} border border-gray-100 dark:border-neutral-800`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                      <span className={`font-bold text-sm ${item.textColor}`}>{item.label}</span>
                    </div>
                    <span className={`text-2xl font-extrabold ${item.textColor}`}>{item.count}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-100 dark:border-neutral-800 flex justify-between items-center">
                <Link to="/admin/orders" className="text-xs font-bold text-blue-600 hover:underline">View All Orders →</Link>
                <button
                  onClick={() => setShowOrderBreakdown(false)}
                  className="px-5 py-2 bg-gray-900 dark:bg-white dark:text-gray-900 text-white font-bold rounded-xl text-xs hover:bg-gray-800 dark:hover:bg-gray-100 transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
