/* 
  Namaskaram Patna - Contact Page Component (React SPA Version)
  
  Yeh page user ko contact options aur interactive message form provide karta hai.
  Isme:
  - Coordinate details panel: Address, phone number, timelines parameters.
  - Interactive Google Maps simulator frame overlay.
  - Quick feedback/message box.
*/

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
  // Input fields local states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  // Message submission status
  const [submitted, setSubmitted] = useState(false);

  // Message dispatcher
  const handleSend = (e) => {
    e.preventDefault();
    if (!name || !email || !msg) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setEmail("");
    setMsg("");
  };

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

      {/* Header */}
      <motion.section 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-gradient-to-r from-maroon-800 to-maroon-950 text-white py-12 text-center px-4"
      >
        <h1 className="text-3xl sm:text-4xl font-bold font-serif text-gold-400">Get in Touch</h1>
        <p className="text-xs text-neutral-300 max-w-md mx-auto mt-2">
          Questions about catering, event banquets, or menus? Drop us a line.
        </p>
      </motion.section>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full overflow-hidden">
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Info details & Map (Left Panel) */}
          <motion.div variants={slideInLeft} className="md:col-span-5 space-y-6">
            <div className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-6 rounded-2xl shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white border-b border-cream-100 dark:border-neutral-800 pb-2">
                Coordinates & Details
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-terracotta-500 shrink-0" />
                  <div>
                    <h4 className="font-bold text-neutral-800 dark:text-white">Our Address</h4>
                    <p className="text-neutral-500 dark:text-neutral-400 mt-0.5">Opposite Maurya Lok, Boring Road, Patna, Bihar - 800001</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-terracotta-500 shrink-0" />
                  <div>
                    <h4 className="font-bold text-neutral-800 dark:text-white">Helplines</h4>
                    <p className="text-neutral-500 dark:text-neutral-400 mt-0.5">+91 98765 43210</p>
                    <p className="text-neutral-500 dark:text-neutral-400"> +91 98765 43211</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Mail className="w-5 h-5 text-terracotta-500 shrink-0" />
                  <div>
                    <h4 className="font-bold text-neutral-800 dark:text-white">Email Address</h4>
                    <p className="text-neutral-500 dark:text-neutral-400 mt-0.5">dine@namaskarampatna.com</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock className="w-5 h-5 text-terracotta-500 shrink-0" />
                  <div>
                    <h4 className="font-bold text-neutral-800 dark:text-white">Operating Hours</h4>
                    <p className="text-neutral-500 dark:text-neutral-400 mt-0.5">Monday - Sunday: 7:00 AM - 11:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Mock Panel */}
            <div className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-3 rounded-2xl shadow-sm">
              <div className="relative h-44 rounded-xl overflow-hidden bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center text-center p-4">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <div className="relative z-10 text-xs space-y-1">
                  <MapPin className="w-8 h-8 text-red-600 mx-auto animate-bounce" />
                  <p className="font-bold dark:text-white">Namaskaram Patna</p>
                  <p className="text-2xs text-neutral-500 dark:text-neutral-400">Boring Road, Patna</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-3xs text-blue-600 font-bold hover:underline block pt-2"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Message submit (Right Panel) */}
          <motion.div variants={slideInRight} className="md:col-span-7 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-6 rounded-2xl shadow-sm">
            {!submitted ? (
              <form onSubmit={handleSend} className="space-y-4 text-xs">
                <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white border-b border-cream-100 dark:border-neutral-800 pb-2 mb-3">
                  Leave a Message
                </h3>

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
                  <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="Enter Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Your Message *</label>
                  <textarea
                    required
                    rows="4"
                    placeholder="Ask about reservation availability, private banquets, customized menus..."
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-terracotta-600 to-maroon-600 hover:from-terracotta-700 hover:to-maroon-700 text-white font-bold py-3 rounded-xl transition shadow flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            ) : (
              // Submission success feedback card
              <div className="text-center py-10 space-y-4 text-xs">
                <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
                <h4 className="font-serif font-bold text-base text-neutral-800 dark:text-white">Message Dispatched!</h4>
                <p className="text-neutral-400 max-w-xs mx-auto">
                  Thank you for reaching out! Our coordinator will contact you at your email address shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs bg-maroon-700 hover:bg-maroon-800 text-white px-4 py-2 rounded-xl transition shadow cursor-pointer font-bold"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </motion.div>

        </motion.div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
