/* 
  Namaskaram Patna - Table Reservation Page Component (React SPA Version)
  
  Yeh page user ko table booking request file karne ki facility deta hai.
  Isme:
  - Form inputs: Name, Email, Phone, Date, Time slot, aur Guest Count.
  - Successful booking confirmation alerts overlay.
  - Rules and layouts detailing section (traditional dining guide).
*/

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import { Calendar, Users, Clock, Info, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";

export default function ReservationPage() {
  const { makeReservation, toast } = useApp();
  
  // Local form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState("");
  
  // Booking confirmation status states
  const [isBooked, setIsBooked] = useState(false);
  const [bookedId, setBookedId] = useState("");

  // standard slot options
  const timeSlots = [
    "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM", "03:00 PM",
    "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM", "08:30 PM", "09:00 PM", "09:30 PM", "10:00 PM"
  ];

  // Submit trigger handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !date || !time) {
      toast.error("Please fill in all required fields!");
      return;
    }

    // Reservation push to global context
    const res = makeReservation({
      name,
      email,
      phone,
      date,
      time,
      guests
    });

    setBookedId(res.id);
    setIsBooked(true);
    
    // Reset forms parameters
    setName("");
    setEmail("");
    setPhone("");
    setDate("");
    setNote("");
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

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

      {/* Header section */}
      <motion.section 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-gradient-to-r from-maroon-800 to-maroon-950 text-white py-12 text-center px-4"
      >
        <h1 className="text-3xl sm:text-4xl font-bold font-serif text-gold-400">Table Reservation</h1>
        <p className="text-xs text-neutral-300 max-w-md mx-auto mt-2">
          Reserve your table online to enjoy our Bihari & South Indian fusion dishes on traditional bronze platters.
        </p>
      </motion.section>

      {/* Main Reservation panel */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full overflow-hidden">
        <motion.div 
          variants={staggerContainer} initial="hidden" animate="show"
          className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
        >
          
          {/* Reservation Forms card (Left Panel) */}
          <motion.div variants={slideInLeft} className="md:col-span-7 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-6 rounded-2xl shadow-sm">
            {!isBooked ? (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white border-b border-cream-100 dark:border-neutral-800 pb-2 mb-4 flex items-center gap-1.5">
                  <Calendar className="w-4.5 h-4.5 text-terracotta-500" /> Dining Reservation Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter Full Name"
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
                      placeholder="Enter Mobile Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="Enter Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Select Date *</label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split("T")[0]}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Select Time Slot *</label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white font-medium"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Guests Count *</label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white font-medium"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <option key={num} value={num}>{num} {num === 1 ? "Guest" : "Guests"}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Special Requests (Optional)</label>
                  <textarea
                    rows="3"
                    placeholder="E.g., high chair for baby, celebrating anniversary, traditional leaf serving..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-terracotta-600 to-maroon-600 hover:from-terracotta-700 hover:to-maroon-700 text-white font-bold py-3 rounded-xl shadow-md transition transform hover:scale-102 flex items-center justify-center gap-2 text-xs font-serif cursor-pointer"
                >
                  Request Reservation Approval
                </button>
              </form>
            ) : (
              // Successful booking message box
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 flex items-center justify-center mx-auto text-green-600 dark:text-green-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif font-bold text-lg text-neutral-800 dark:text-white">Booking Request Received!</h3>
                <p className="text-neutral-400 leading-relaxed max-w-sm mx-auto">
                  Your reservation ID is <strong className="text-neutral-700 dark:text-cream-200 font-mono">{bookedId}</strong>. We have sent a confirmation request to the host. You can check status on your profile.
                </p>
                <div className="flex justify-center gap-4 pt-4">
                  <button
                    onClick={() => setIsBooked(false)}
                    className="text-xs border border-cream-300 dark:border-neutral-800 hover:bg-cream-200 dark:hover:bg-neutral-900 text-neutral-600 dark:text-neutral-300 px-4 py-2 rounded-xl transition cursor-pointer"
                  >
                    Book Another Table
                  </button>
                  <button
                    onClick={() => window.location.href = "/profile"}
                    className="text-xs bg-maroon-700 hover:bg-maroon-800 text-white font-bold px-4 py-2 rounded-xl transition shadow cursor-pointer"
                  >
                    View Status in Profile
                  </button>
                </div>
              </div>
            )}
          </motion.div>

          {/* Seating Guide info (Right Panel) */}
          <motion.div variants={slideInRight} className="md:col-span-5 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-6 rounded-2xl shadow-sm space-y-5">
            <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white border-b border-cream-100 dark:border-neutral-800 pb-2 flex items-center gap-1.5">
              <Users className="w-4.5 h-4.5 text-terracotta-500" /> Seating Options & Information
            </h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-gold-50 dark:bg-gold-950/20 text-gold-700 dark:text-gold-400 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-neutral-800 dark:text-cream-100">Timeliness</h4>
                  <p className="text-neutral-500 dark:text-neutral-400 text-2xs mt-0.5">Tables are held for maximum 15 minutes past reservation slot. Please notify if running late.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-gold-50 dark:bg-gold-950/20 text-gold-700 dark:text-gold-400 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-neutral-800 dark:text-cream-100">Event Space Seating</h4>
                  <p className="text-neutral-500 dark:text-neutral-400 text-2xs mt-0.5">For group counts larger than 10, please contact our helpline (+91 98765 43210) for catering deals.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-gold-50 dark:bg-gold-950/20 text-gold-700 dark:text-gold-400 flex items-center justify-center shrink-0">
                  <Info className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-neutral-800 dark:text-cream-100">Traditional Copper Tables</h4>
                  <p className="text-neutral-500 dark:text-neutral-400 text-2xs mt-0.5">Experience dining on bronze wares and copper plates. Perfect for traditional meals.</p>
                </div>
              </div>
            </div>

            <div className="bg-cream-100/50 dark:bg-neutral-950/50 p-3 rounded-xl border border-cream-200 dark:border-neutral-800 text-[10px] text-neutral-400 leading-relaxed">
              <strong>Need Immediate Booking?</strong> Call us directly at <strong className="text-maroon-700 dark:text-gold-400">+91 98765 43210</strong> to check table availability.
            </div>
          </motion.div>

        </motion.div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
