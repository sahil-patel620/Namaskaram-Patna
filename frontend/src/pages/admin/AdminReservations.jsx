/* 
  Namaskaram Patna - Admin Table Reservations Manager (React SPA Version)
  
  Yeh page host aur managers ke liye reservations process karne ke liye hai.
  Isme:
  - Security check (Manager ya Admin privilege limits).
  - Status filters: Pending, Approved, Rejected.
  - Approve & Allocate Modal: Ek table allocation popup window jo approved table mapping allocate karta hai.
*/

import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BottomNav from "../../components/BottomNav";
import { useApp } from "../../context/AppContext";
import { ShieldAlert, XCircle, CheckCircle, TableProperties } from "lucide-react";

export default function AdminReservations() {
  const { user, reservations, adminUpdateReservationStatus, toast } = useApp();
  
  // Active status filter state
  const [filter, setFilter] = useState("ALL"); // ALL, PENDING, APPROVED, REJECTED
  
  // Table allocation modal statuses states
  const [selectedResId, setSelectedResId] = useState(null);
  const [tableNumber, setTableNumber] = useState("Table 5");

  // Security role validation checks
  if (user.role !== "ADMIN" && user.role !== "MANAGER") {
    return (
      <div className="min-h-screen flex flex-col bg-cream-50 dark:bg-neutral-950 font-sans">
        <Navbar />
        <main className="max-w-md mx-auto px-4 py-20 flex-1 flex flex-col items-center justify-center text-center text-xs">
          <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-950/20 text-red-600 flex items-center justify-center mb-4">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="font-serif font-bold text-lg text-neutral-800 dark:text-white">Admin Access Restricted</h2>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
            Your current role is <strong className="text-maroon-700 dark:text-gold-400 uppercase">{user.role}</strong>. Only administrators and managers can moderate reservations.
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

  // Filter reservations based on active selection state
  const filteredReservations = filter === "ALL" ? reservations : reservations.filter((r) => r.status === filter);

  // Status colors rendering
  const getStatusColor = (status) => {
    switch (status) {
      case "PENDING": return "text-yellow-700 bg-yellow-100 dark:text-yellow-405 dark:bg-yellow-950/30";
      case "APPROVED": return "text-green-755 bg-green-100 dark:text-green-405 dark:bg-green-950/30";
      case "REJECTED": return "text-red-755 bg-red-100 dark:text-red-405 dark:bg-red-950/30";
      default: return "text-neutral-700 bg-neutral-100";
    }
  };

  // Open modal on click Approve
  const handleApproveClick = (resId) => {
    setSelectedResId(resId);
  };

  // Save table allocation changes to state
  const confirmApproval = () => {
    adminUpdateReservationStatus(selectedResId, "APPROVED", tableNumber);
    setSelectedResId(null);
    toast.success(`Reservation ID ${selectedResId} approved. Assigned to ${tableNumber}.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 dark:bg-neutral-950 pb-16 lg:pb-0 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 border-b border-cream-200 dark:border-neutral-800 pb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-neutral-800 dark:text-white flex items-center gap-2">
              <TableProperties className="w-6 h-6 text-terracotta-500" />
              Table Reservations Management
            </h1>
            <p className="text-2xs text-neutral-400 mt-1">Approve bookings, reject bookings, and allocate table numbers.</p>
          </div>

          {/* Filter switches selection */}
          <div className="flex gap-1.5 p-1 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 rounded-xl max-w-full">
            {["ALL", "PENDING", "APPROVED", "REJECTED"].map((mode) => (
              <button
                key={mode}
                onClick={() => setFilter(mode)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition shrink-0 cursor-pointer ${
                  filter === mode
                    ? "bg-maroon-700 text-white shadow"
                    : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-cream-200"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Reservations grid mapping list */}
        {filteredReservations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReservations.map((res) => (
              <div
                key={res.id}
                className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-5 rounded-2xl shadow-sm space-y-4 flex flex-col justify-between"
              >
                
                {/* Header title */}
                <div className="flex justify-between items-start gap-4">
                  <div className="text-xs">
                    <h3 className="font-bold text-xs">
                      Reservation ID: <span className="font-mono text-terracotta-600 dark:text-gold-400">{res.bookingCode || res.id}</span>
                    </h3>
                    <p className="text-[10px] text-neutral-400 mt-0.5">{new Date(res.createdAt).toLocaleDateString()} filing</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${getStatusColor(res.status)}`}>
                    {res.status}
                  </span>
                </div>

                {/* Details list */}
                <div className="space-y-1 text-xs border-t border-b border-cream-100 dark:border-neutral-800 py-3 text-neutral-500">
                  <p><strong>Guest Name:</strong> {res.name}</p>
                  <p><strong>Phone:</strong> {res.phone}</p>
                  <p><strong>Email:</strong> {res.email || "N/A"}</p>
                  <p className="text-maroon-700 dark:text-gold-400">
                    <strong>Schedule:</strong> {res.date} at {res.time} ({res.guests} guests)
                  </p>
                  {res.tableNumber && (
                    <p className="text-green-600 font-bold"><strong>Allocated Table:</strong> {res.tableNumber}</p>
                  )}
                </div>

                {/* Moderate action buttons */}
                {res.status === "PENDING" && (
                  <div className="flex gap-2 justify-end pt-1 text-xs">
                    <button
                      onClick={() => {
                        adminUpdateReservationStatus(res.id, "REJECTED");
                        toast.error(`Reservation ID ${res.id} rejected.`);
                      }}
                      className="text-3xs text-red-600 border border-red-200 dark:border-red-950 px-3 py-1.5 rounded-lg font-bold hover:bg-red-50 dark:hover:bg-red-950/20 transition flex items-center gap-0.5 cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </button>
                    <button
                      onClick={() => handleApproveClick(res.id)}
                      className="text-3xs bg-green-755 hover:bg-green-800 text-white px-3 py-1.5 rounded-lg font-bold transition shadow flex items-center gap-0.5 cursor-pointer"
                    >
                      <CheckCircle className="w-3.5 h-3.5" /> Approve & Allocate
                    </button>
                  </div>
                )}

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 rounded-2xl p-6 text-xs text-neutral-400">
            <p>No reservations currently match the selected status filter.</p>
          </div>
        )}

        {/* Table allocation modal dropdown selector */}
        {selectedResId && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-neutral-900 border border-gold-600/30 rounded-2xl w-[320px] overflow-hidden shadow-2xl animate-in zoom-in-95 text-neutral-800 dark:text-cream-100 text-xs">
              <div className="bg-gradient-to-r from-maroon-800 to-maroon-900 text-white p-4 flex justify-between items-center">
                <h4 className="font-serif font-bold text-sm text-gold-300">Allocate Dining Table</h4>
                <button
                  onClick={() => setSelectedResId(null)}
                  className="text-neutral-300 hover:text-white cursor-pointer"
                >
                  <XCircle className="w-4.5 h-4.5" />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div>
                  <label className="block text-neutral-500 font-bold mb-1">Select Table Number *</label>
                  <select
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white font-bold"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((num) => (
                      <option key={num} value={`Table ${num}`}>{`Table ${num} (Seating for ${num % 2 === 0 ? "4" : "2"})`}</option>
                    ))}
                  </select>
                </div>

                <div className="bg-cream-100/50 dark:bg-neutral-950/50 p-2.5 rounded-lg border border-cream-200 dark:border-neutral-800 text-[10px] text-neutral-400">
                  Approving this will instantly allocate the table and send a confirmation to the guest.
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedResId(null)}
                    className="flex-1 border border-cream-300 dark:border-neutral-800 hover:bg-cream-100 dark:hover:bg-neutral-800 py-2.5 rounded-xl transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmApproval}
                    className="flex-1 bg-green-700 hover:bg-green-800 text-white font-bold py-2.5 rounded-xl transition shadow cursor-pointer"
                  >
                    Confirm Approval
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
