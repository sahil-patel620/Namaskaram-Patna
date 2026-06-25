/* 
  Namaskaram Patna - Customer Profile Dashboard (React SPA Version)
  
  Yeh customer's personal dashboard hai, jisme:
  - Loyalty Club status card: Total reward points details and progress bar metrics.
  - Active Live Order Tracking timeline: Graphical step progress mapping order lifecycle (Placed -> Confirmed -> Kitchen -> Delivered).
  - Past transaction registries: lists previous orders.
  - Table booking requests statuses.
*/

import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import { useApp } from "../context/AppContext";
import { Award, Clock, Calendar, CheckCircle2, AlertCircle, Sparkles, MapPin, LogOut, Edit } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProfilePage() {
  const { user, orders, reservations, logoutUser, updateProfile, toast } = useApp();

  // Edit profile states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editPhone, setEditPhone] = useState(user.phone);
  const [editEmail, setEditEmail] = useState(user.email);
  const [editAddress, setEditAddress] = useState(user.address);

  const handleOpenEditModal = () => {
    setEditName(user.name);
    setEditPhone(user.phone);
    setEditEmail(user.email || "");
    setEditAddress(user.address || "");
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editName.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!editPhone.trim()) {
      toast.error("Phone number is required");
      return;
    }
    if (!editAddress.trim()) {
      toast.error("Address is required");
      return;
    }

    updateProfile({
      name: editName,
      phone: editPhone,
      email: editEmail,
      address: editAddress
    });

    toast.success("Profile updated successfully!");
    setIsEditModalOpen(false);
  };

  // Status badges mapping dynamically (based on state)
  const getStatusBadge = (status) => {
    switch (status) {
      case "NEW":
        return <span className="bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded text-3xs font-extrabold uppercase tracking-wide">Placed</span>;
      case "ACCEPTED":
        return <span className="bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded text-3xs font-extrabold uppercase tracking-wide">Accepted</span>;
      case "PREPARING":
        return <span className="bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300 px-2 py-0.5 rounded text-3xs font-extrabold uppercase tracking-wide animate-pulse">Preparing</span>;
      case "OUT_FOR_DELIVERY":
        return <span className="bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded text-3xs font-extrabold uppercase tracking-wide animate-pulse">Out for Delivery</span>;
      case "DELIVERED":
        return <span className="bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 px-2 py-0.5 rounded text-3xs font-extrabold uppercase tracking-wide">Delivered</span>;
      case "CANCELLED":
        return <span className="bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 px-2 py-0.5 rounded text-3xs font-extrabold uppercase tracking-wide">Cancelled</span>;
      default:
        return <span className="bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded text-3xs font-bold uppercase tracking-wide">{status}</span>;
    }
  };

  // Reservation statuses mapping
  const getReservationStatus = (status) => {
    switch (status) {
      case "PENDING":
        return <span className="bg-yellow-100 dark:bg-yellow-950/30 text-yellow-700 dark:text-yellow-405 px-2 py-0.5 rounded text-3xs font-extrabold uppercase">Pending Host</span>;
      case "APPROVED":
        return <span className="bg-green-100 dark:bg-green-950/30 text-green-755 dark:text-green-405 px-2 py-0.5 rounded text-3xs font-extrabold uppercase">Approved</span>;
      case "REJECTED":
        return <span className="bg-red-100 dark:bg-red-950/30 text-red-755 dark:text-red-405 px-2 py-0.5 rounded text-3xs font-extrabold uppercase">Rejected</span>;
      default:
        return <span className="bg-neutral-100 text-neutral-605 px-2 py-0.5 rounded text-3xs font-bold">{status}</span>;
    }
  };

  // 1. Find active order to render timeline tracker (Placed, Confirmed, Cooking, or Out for Delivery status)
  const activeOrder = orders.find((o) => ["NEW", "ACCEPTED", "PREPARING", "OUT_FOR_DELIVERY"].includes(o.status));

  // Tracking timeline items mapping
  const trackingSteps = [
    { key: "NEW", label: "Ordered" },
    { key: "ACCEPTED", label: "Confirmed" },
    { key: "PREPARING", label: "In Kitchen" },
    { key: "OUT_FOR_DELIVERY", label: "Out for Delivery" },
    { key: "DELIVERED", label: "Delivered" }
  ];

  // Helper function to map order string status to step numbers index
  const getStepProgress = (currentStatus) => {
    if (currentStatus === "CANCELLED") return -1;
    if (currentStatus === "NEW") return 0;
    if (currentStatus === "ACCEPTED") return 1;
    if (currentStatus === "PREPARING") return 2;
    if (currentStatus === "OUT_FOR_DELIVERY") return 3;
    if (currentStatus === "DELIVERED") return 4;
    return 0;
  };

  const currentStep = activeOrder ? getStepProgress(activeOrder.status) : -1;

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
    <div className="min-h-screen flex flex-col bg-cream-50 dark:bg-neutral-950 pb-16 lg:pb-0 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-8 overflow-hidden">
        
        {/* User parameters & loyalty details card */}
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Personal detail specs */}
          <motion.div variants={slideInLeft} className="md:col-span-6 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-6 rounded-2xl shadow-sm flex items-center gap-4 text-xs">
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-maroon-700 to-terracotta-500 text-white flex items-center justify-center font-bold text-xl shrink-0 uppercase shadow">
              {user.name.substring(0, 2)}
            </div>
            <div className="space-y-1 text-xs w-full">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h2 className="text-base font-serif font-bold text-neutral-800 dark:text-white leading-tight">{user.name}</h2>
                  <p className="text-neutral-400 font-medium">{user.email}</p>
                  <p className="text-neutral-400 font-medium">{user.phone}</p>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  <button
                    onClick={handleOpenEditModal}
                    className="bg-cream-100 hover:bg-cream-200 dark:bg-neutral-800 dark:hover:bg-neutral-700/80 text-maroon-700 dark:text-gold-400 text-[10px] font-bold px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center justify-center gap-1 shrink-0 border border-cream-200 dark:border-neutral-750/30"
                  >
                    <Edit className="w-3.5 h-3.5" /> Edit Profile
                  </button>
                  <button
                    onClick={() => {
                      logoutUser();
                      toast.success("Logged out successfully.");
                    }}
                    className="bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-900/30 text-red-600 text-[10px] font-bold px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center justify-center gap-1 shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Sign Out
                  </button>
                </div>
              </div>
              <p className="text-neutral-500 dark:text-neutral-400 text-2xs italic flex items-center gap-0.5 mt-2">
                <MapPin className="w-3 h-3 text-terracotta-500" /> {user.address}
              </p>
            </div>
          </motion.div>

          {/* Loyalty points card progress bar */}
          <motion.div variants={slideInRight} className="md:col-span-6 bg-gradient-to-tr from-maroon-900 to-maroon-950 text-white border border-gold-600/30 p-6 rounded-2xl shadow-md flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] text-gold-400 uppercase tracking-widest font-extrabold flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" /> Namaskaram Loyalty Club
                </span>
                <h3 className="text-xl font-bold font-mono text-white">{user.loyaltyPoints} pts</h3>
              </div>
              <Sparkles className="w-6 h-6 text-gold-400 animate-pulse" />
            </div>

            <div className="mt-4 space-y-2 text-2xs">
              <div className="flex justify-between text-neutral-300 font-semibold">
                <span>Dessert Reward Tier (300 pts)</span>
                <span>{user.loyaltyPoints} / 300 pts</span>
              </div>
              <div className="w-full bg-maroon-800 rounded-full h-2 overflow-hidden border border-maroon-700">
                <div
                  className="bg-gold-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((user.loyaltyPoints / 300) * 100, 100)}%` }}
                ></div>
              </div>
              <p className="text-neutral-400 text-3xs">
                {user.loyaltyPoints >= 300 
                  ? "🎉 You have earned a free Makhana Payasam reward! Show this to staff."
                  : `Earn ${300 - user.loyaltyPoints} more points to get a free Makhana Payasam on your next order.`
                }
              </p>
            </div>
          </motion.div>

        </motion.div>

        {/* Live Order Timeline Progress Tracker (Visible only if an order is active) */}
        <AnimatePresence>
        {activeOrder && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="bg-white dark:bg-neutral-900 border border-gold-500 p-6 rounded-2xl shadow-md space-y-5 text-xs">
            <div className="flex flex-wrap justify-between items-center gap-4 border-b border-cream-100 dark:border-neutral-800 pb-3">
              <div>
                <span className="text-3xs uppercase tracking-widest text-neutral-400 font-bold">Active Live Order</span>
                <h3 className="text-sm font-bold text-neutral-800 dark:text-white mt-0.5">Order ID: <span className="font-mono text-terracotta-600 dark:text-gold-400">{activeOrder.id}</span></h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Grand Total: <strong>₹{activeOrder.total.toFixed(0)}</strong></span>
                {getStatusBadge(activeOrder.status)}
              </div>
            </div>

            {/* Timelines dots grids */}
            <div className="grid grid-cols-5 relative pt-4 pb-2">
              {/* background connector line bar */}
              <div className="absolute top-[28px] left-[10%] right-[10%] h-1 bg-cream-200 dark:bg-neutral-800 -z-0">
                <div
                  className="bg-gradient-to-r from-terracotta-500 to-gold-500 h-full transition-all duration-700"
                  style={{ width: `${(currentStep / 4) * 100}%` }}
                ></div>
              </div>

              {trackingSteps.map((step, idx) => {
                const isPassed = idx <= currentStep;
                const isCurrent = idx === currentStep;
                return (
                  <div key={step.key} className="flex flex-col items-center text-center relative z-10">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition border ${
                        isCurrent
                          ? "bg-maroon-700 border-gold-500 text-white scale-110 shadow-lg animate-pulse"
                          : isPassed
                          ? "bg-gradient-to-tr from-terracotta-600 to-terracotta-500 border-transparent text-white"
                          : "bg-cream-100 dark:bg-neutral-800 border-cream-300 dark:border-neutral-700 text-neutral-400"
                      }`}
                    >
                      {isPassed ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <span className="text-xs font-bold font-sans">{idx + 1}</span>
                      )}
                    </div>
                    <span className={`text-[10px] mt-2.5 font-bold tracking-tight ${
                      isCurrent
                        ? "text-maroon-700 dark:text-gold-400 font-extrabold"
                        : isPassed
                        ? "text-neutral-700 dark:text-cream-200"
                        : "text-neutral-400"
                    }`}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
            
            <p className="text-[10px] text-neutral-400 text-center italic bg-cream-50 dark:bg-neutral-950 p-2 rounded-lg border border-cream-200 dark:border-neutral-800">
              💡 <strong>Staff Portal:</strong> Log in with administrator privileges at the <Link to="/login" className="underline font-bold text-maroon-700 dark:text-gold-400">Login Page</Link> and update the order status in the orders queue to see this timeline advance.
            </p>
          </motion.div>
        )}
        </AnimatePresence>

        {/* Transaction histories split cards */}
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Order history lists (Left Panel) */}
          <motion.div variants={slideInLeft} className="lg:col-span-7 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-6 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white border-b border-cream-100 dark:border-neutral-800 pb-2 flex items-center gap-1.5">
              <Clock className="w-4.5 h-4.5 text-terracotta-500" /> Order History ({orders.length})
            </h3>

            {orders.length > 0 ? (
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                {[...orders]
                  .sort((a, b) => {
                    const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
                    const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
                    if (dateA !== dateB) return dateB - dateA;
                    const idA = typeof a.id === "string" && a.id.startsWith("ORD-") ? parseInt(a.id.replace("ORD-", "")) : (Number(a.id) || 0);
                    const idB = typeof b.id === "string" && b.id.startsWith("ORD-") ? parseInt(b.id.replace("ORD-", "")) : (Number(b.id) || 0);
                    return idB - idA;
                  })
                  .map((o) => (
                  <div
                    key={o.id}
                    className="border border-cream-200 dark:border-neutral-800 p-4 rounded-xl space-y-3 hover:border-gold-600/20 transition text-xs"
                  >
                    <div className="flex justify-between items-center gap-4 text-xs">
                      <div>
                        <h4 className="font-bold">Order ID: <span className="font-mono text-neutral-500 dark:text-neutral-400">{o.id}</span></h4>
                        <span className="text-3xs text-neutral-400">{new Date(o.createdAt).toLocaleString()}</span>
                      </div>
                      {getStatusBadge(o.status)}
                    </div>

                    <div className="space-y-1 bg-cream-50/50 dark:bg-neutral-950/50 p-2.5 rounded-lg border border-cream-100 dark:border-neutral-800">
                      {o.items.map((item) => (
                        <div key={item.id} className="flex justify-between text-2xs text-neutral-500">
                          <span>{item.name} <strong className="text-neutral-700 dark:text-cream-200">x{item.quantity}</strong></span>
                          <span className="font-mono">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between font-bold items-center text-xs">
                      <span className="text-[10px] text-gold-600 dark:text-gold-400 font-mono font-bold">+{o.loyaltyPointsGained} loyalty pts gained</span>
                      <span>Total Paid: ₹{o.total.toFixed(0)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-xs">
                <AlertCircle className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
                <p className="text-neutral-400">You haven't placed any orders yet.</p>
              </div>
            )}
          </motion.div>

          {/* Table reservation statuses lists (Right Panel) */}
          <motion.div variants={slideInRight} className="lg:col-span-5 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-6 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white border-b border-cream-100 dark:border-neutral-800 pb-2 flex items-center gap-1.5">
              <Calendar className="w-4.5 h-4.5 text-terracotta-500" /> Table Reservations ({reservations.length})
            </h3>

            {reservations.length > 0 ? (
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                {reservations.map((r) => (
                  <div
                    key={r.id}
                    className="border border-cream-200 dark:border-neutral-800 p-4 rounded-xl space-y-3 hover:border-gold-600/20 transition text-xs"
                  >
                    <div className="flex justify-between items-center gap-4 text-xs">
                      <div>
                        <h4 className="font-bold">ID: <span className="font-mono text-neutral-500 dark:text-neutral-400">{r.id}</span></h4>
                        <span className="text-3xs text-neutral-400">{new Date(r.createdAt).toLocaleDateString()}</span>
                      </div>
                      {getReservationStatus(r.status)}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-2xs text-neutral-500 border-t border-cream-100 dark:border-neutral-800 pt-2.5">
                      <div>Date: <strong className="text-neutral-700 dark:text-cream-200">{r.date}</strong></div>
                      <div>Time: <strong className="text-neutral-700 dark:text-cream-200">{r.time}</strong></div>
                      <div>Guests: <strong className="text-neutral-700 dark:text-cream-200">{r.guests} guests</strong></div>
                      {r.tableNumber && (
                        <div className="text-maroon-700 dark:text-gold-400">Allocated Table: <strong>{r.tableNumber}</strong></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-xs">
                <AlertCircle className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
                <p className="text-neutral-400">No table reservation requests filed yet.</p>
              </div>
            )}
          </motion.div>

        </motion.div>
      </main>

      <Footer />
      <BottomNav />

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isEditModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 pointer-events-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl p-6 relative"
            >
              <div className="border-b border-cream-100 dark:border-neutral-800 pb-3 mb-4 text-left">
                <h3 className="text-lg font-serif font-bold text-maroon-800 dark:text-gold-400 flex items-center gap-1.5">
                  <Edit className="w-5 h-5 text-terracotta-500" /> Edit Profile Details
                </h3>
                <p className="text-2xs text-neutral-400 mt-0.5 font-medium">Update details for future ordering presets.</p>
              </div>

              <form onSubmit={handleEditSubmit} className="space-y-4 text-xs text-left">
                <div>
                  <label className="block text-neutral-650 dark:text-neutral-400 font-bold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-neutral-655 dark:text-neutral-400 font-bold mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-neutral-655 dark:text-neutral-400 font-bold mb-1">Email Address</label>
                  <input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-neutral-655 dark:text-neutral-400 font-bold mb-1">Delivery Address *</label>
                  <textarea
                    required
                    rows="3"
                    value={editAddress}
                    onChange={(e) => setEditAddress(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <div className="pt-3 border-t border-cream-100 dark:border-neutral-800 flex items-center justify-end gap-3 font-medium">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-4 py-2 border border-cream-300 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 font-bold rounded-xl hover:bg-cream-50 dark:hover:bg-neutral-800/50 transition text-[11px] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-gradient-to-r from-terracotta-600 to-maroon-600 hover:from-terracotta-700 hover:to-maroon-700 text-white font-bold rounded-xl shadow transition text-[11px] font-serif cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
