/* 
  Namaskaram Patna - Admin Orders Queue Management (React SPA Version)
  
  Yeh page chef aur cashiers ke liye active orders manage karne ke liye hai.
  Isme:
  - Security check (Cashier, Manager ya Admin access limit).
  - Status filters: Placed, Confirmed, Cooking, Delivered, Cancelled.
  - Active transition buttons jo order state update karti hain (e.g. Placed -> Confirm).
*/

import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BottomNav from "../../components/BottomNav";
import { useApp } from "../../context/AppContext";
import { ShieldAlert, ShoppingCart, Clock, ArrowRight, CheckCircle, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminOrders() {
  const { user, orders, adminUpdateOrderStatus, toast } = useApp();
  
  // Status filter tracking state
  const [filter, setFilter] = useState("ALL"); // ALL, NEW, ACCEPTED, PREPARING, DELIVERED, CANCELLED

  // Security role validation check
  if (user.role !== "ADMIN" && user.role !== "MANAGER" && user.role !== "CASHIER") {
    return (
      <div className="min-h-screen flex flex-col bg-cream-50 dark:bg-neutral-950 font-sans">
        <Navbar />
        <main className="max-w-md mx-auto px-4 py-20 flex-1 flex flex-col items-center justify-center text-center text-xs">
          <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-950/20 text-red-600 flex items-center justify-center mb-4">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="font-serif font-bold text-lg text-neutral-800 dark:text-white">Staff Authorization Required</h2>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
            Your current role is <strong className="text-maroon-700 dark:text-gold-400 uppercase">{user.role}</strong>. Only administrators, managers, and cashiers can view this screen.
          </p>
          <div className="bg-gold-50 dark:bg-gold-950/20 border border-gold-400/30 p-3 rounded-xl mt-6 text-2xs leading-relaxed text-neutral-500 max-w-xs">
            💡 <strong>Staff Portal:</strong> Log in as Admin at the <Link to="/login" className="underline font-bold text-maroon-700 dark:text-gold-400">Login Page</Link> using password <strong className="font-mono">Sahil9090</strong> to unlock access.
          </div>
        </main>
        <Footer />
        <BottomNav />
      </div>
    );
  }

  // Filter orders according to selection state and sort them (newest first)
  const filteredOrders = (filter === "ALL" ? orders : orders.filter((o) => o.status === filter))
    .slice()
    .sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      if (dateA !== dateB) return dateB - dateA;
      const idA = typeof a.id === "string" && a.id.startsWith("ORD-") ? parseInt(a.id.replace("ORD-", "")) : (Number(a.id) || 0);
      const idB = typeof b.id === "string" && b.id.startsWith("ORD-") ? parseInt(b.id.replace("ORD-", "")) : (Number(b.id) || 0);
      return idB - idA;
    });

  // Status colors rendering mapping
  const getStatusColor = (status) => {
    switch (status) {
      case "NEW": return "text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/40";
      case "ACCEPTED": return "text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-900/40";
      case "PREPARING": return "text-orange-700 dark:text-orange-300 bg-orange-100 dark:bg-orange-900/40";
      case "OUT_FOR_DELIVERY": return "text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-900/40";
      case "DELIVERED": return "text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-900/40";
      case "CANCELLED": return "text-red-700 dark:text-red-300 bg-red-100 dark:bg-red-900/40";
      default: return "text-neutral-700 bg-neutral-100";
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

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 dark:bg-neutral-950 pb-16 lg:pb-0 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6 overflow-hidden">
        
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap justify-between items-center gap-4 border-b border-cream-200 dark:border-neutral-800 pb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-neutral-800 dark:text-white flex items-center gap-2">
              <ShoppingCart className="w-6 h-6 text-terracotta-500" />
              Order Management Queue
            </h1>
            <p className="text-2xs text-neutral-400 mt-1">Manage, prepare, and deliver active orders.</p>
          </div>

          {/* Status filters selection row */}
          <div className="flex gap-1.5 overflow-x-auto p-1 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 rounded-xl max-w-full">
            {["ALL", "NEW", "ACCEPTED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"].map((mode) => (
              <button
                key={mode}
                onClick={() => setFilter(mode)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition shrink-0 cursor-pointer ${
                  filter === mode
                    ? "bg-maroon-700 text-white shadow"
                    : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-cream-200"
                }`}
              >
                {mode === "NEW" ? "Placed" : mode === "OUT_FOR_DELIVERY" ? "Out for Delivery" : mode}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Orders List grid */}
        {filteredOrders.length > 0 ? (
          <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence>
            {filteredOrders.map((order) => (
              <motion.div
                variants={scaleIn}
                layout
                initial="hidden" animate="show" exit={{ opacity: 0, scale: 0.9 }}
                key={order.id}
                className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-5 rounded-2xl shadow-sm space-y-4 flex flex-col justify-between"
              >
                {/* Header info */}
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between items-center gap-4">
                    <h3 className="font-bold text-xs">
                      Order ID: <span className="font-mono text-terracotta-600 dark:text-gold-400">{order.orderCode || order.id}</span>
                    </h3>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${getStatusColor(order.status)}`}>
                      {order.status === "NEW" ? "Placed" : order.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-neutral-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{new Date(order.createdAt).toLocaleString()}</span>
                  </div>
                </div>

                {/* Receipt Details */}
                <div className="space-y-1.5 bg-cream-50/50 dark:bg-neutral-950/50 p-3 rounded-xl border border-cream-100 dark:border-neutral-800 text-xs">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-2xs text-neutral-500">
                      <span>{item.name} <strong className="text-neutral-700 dark:text-cream-200 font-sans">x{item.quantity}</strong></span>
                      <span className="font-mono">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                  <div className="border-t border-cream-200 dark:border-neutral-800 pt-2.5 flex justify-between font-bold text-neutral-800 dark:text-cream-100">
                    <span>Grand Total:</span>
                    <span className="font-mono">₹{order.total.toFixed(0)}</span>
                  </div>
                </div>

                {/* Shipping Metadata */}
                <div className="text-[10px] text-neutral-500 space-y-1">
                  <p><strong>Address:</strong> {order.address}</p>
                  <p><strong>Phone:</strong> {order.phone}</p>
                  <p><strong>Payment Mode:</strong> <span className="uppercase font-mono font-bold text-neutral-700 dark:text-cream-300">{order.paymentMethod}</span> ({order.paymentStatus})</p>
                </div>

                {/* Action buttons (Visible only for non-finalized orders) */}
                {["NEW", "ACCEPTED", "PREPARING", "OUT_FOR_DELIVERY"].includes(order.status) && (
                  <div className="flex gap-2 justify-end border-t border-cream-100 dark:border-neutral-800 pt-3.5 text-xs">
                    {/* Cancel action */}
                    <button
                      onClick={() => {
                        adminUpdateOrderStatus(order.id, "CANCELLED");
                        toast.error(`Order ${order.id} set as Cancelled.`);
                      }}
                      className="text-2xs text-red-600 border border-red-200 dark:border-red-950 p-2 rounded-lg font-bold hover:bg-red-50 dark:hover:bg-red-950/20 transition flex items-center gap-1 cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Cancel
                    </button>

                    {/* Status update triggers */}
                    {order.status === "NEW" && (
                      <button
                        onClick={() => {
                          adminUpdateOrderStatus(order.id, "ACCEPTED");
                          toast.success(`Order ${order.id} accepted!`);
                        }}
                        className="text-2xs bg-purple-700 hover:bg-purple-800 text-white py-2 px-3 rounded-lg font-bold transition shadow flex items-center gap-1 cursor-pointer"
                      >
                        Accept Order <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {order.status === "ACCEPTED" && (
                      <button
                        onClick={() => {
                          adminUpdateOrderStatus(order.id, "PREPARING");
                          toast.info(`Order ${order.id} is now in kitchen preparation.`);
                        }}
                        className="text-2xs bg-orange-700 hover:bg-orange-800 text-white py-2 px-3 rounded-lg font-bold transition shadow flex items-center gap-1 cursor-pointer"
                      >
                        Start Cooking <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {order.status === "PREPARING" && (
                      <button
                        onClick={() => {
                          adminUpdateOrderStatus(order.id, "OUT_FOR_DELIVERY");
                          toast.info(`Order ${order.id} is now Out for Delivery.`);
                        }}
                        className="text-2xs bg-indigo-700 hover:bg-indigo-800 text-white py-2 px-3 rounded-lg font-bold transition shadow flex items-center gap-1 cursor-pointer"
                      >
                        Out for Delivery <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {order.status === "OUT_FOR_DELIVERY" && (
                      <button
                        onClick={() => {
                          adminUpdateOrderStatus(order.id, "DELIVERED");
                          toast.success(`Order ${order.id} marked as Delivered!`);
                        }}
                        className="text-2xs bg-green-700 hover:bg-green-800 text-white py-2 px-3 rounded-lg font-bold transition shadow flex items-center gap-1 cursor-pointer"
                      >
                        Mark Delivered <CheckCircle className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 rounded-2xl p-6 text-xs text-neutral-400">
            <p>No orders currently match the selected status filter.</p>
          </motion.div>
        )}
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
