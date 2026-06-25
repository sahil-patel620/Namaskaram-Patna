/* 
  Namaskaram Patna - Photo Gallery Page Component (React SPA Version)
  
  Yeh page user ko dishes, restaurant interior aur kitchen ki high-res pictures dikhata hai.
  Isme:
  - Interactive Filter tabs (All, Dishes, Interior, Kitchen).
  - Photo grid collage display.
  - Clicking any image opens a full-screen preview overlay modal with close trigger.
*/

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import { Eye, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function GalleryPage() {
  // Category filter state status
  const [filter, setFilter] = useState("All");
  // Lightbox overlay active image selection details
  const [activePhoto, setActivePhoto] = useState(null);

  // Photos collections mapping
  const photos = [
    { id: 1, title: "Signature Sattu Dosa", category: "Dishes", url: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=80" },
    { id: 2, title: "Litti Sambar Platter", category: "Dishes", url: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=600&auto=format&fit=crop&q=80" },
    { id: 3, title: "Madhubani Traditional Dining Space", category: "Interior", url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop&q=80" },
    { id: 4, title: "Aromatic Filter Coffee Pour", category: "Dishes", url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80" },
    { id: 5, title: "Traditional Handi Clay Kitchen", category: "Kitchen", url: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80" },
    { id: 6, title: "Warm Ghee Roast Dosa Preparation", category: "Kitchen", url: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80" },
    { id: 7, title: "Brass Artifacts & Seating Booths", category: "Interior", url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&auto=format&fit=crop&q=80" },
    { id: 8, title: "Delicious Makhana Kheer Pudding", category: "Dishes", url: "https://images.unsplash.com/photo-1605697040924-852290f6e0d5?w=600&auto=format&fit=crop&q=80" }
  ];

  // Filtering photos lists logic
  const filteredPhotos = filter === "All" ? photos : photos.filter((p) => p.category === filter);

  // Animation variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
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
        <h1 className="text-3xl sm:text-4xl font-bold font-serif text-gold-400">Namaskaram Patna Gallery</h1>
        <p className="text-xs text-neutral-300 max-w-md mx-auto mt-2">
          Take a visual tour of our signature fusion creations, cultural interiors, and clean handi kitchens.
        </p>
      </motion.section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        
        {/* Navigation Category Filter tabs */}
        <motion.div 
          initial="hidden" animate="show" variants={fadeInUp}
          className="flex justify-center gap-2 mb-8 text-xs"
        >
          {["All", "Dishes", "Interior", "Kitchen"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                filter === cat
                  ? "bg-maroon-700 text-white shadow"
                  : "bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border border-cream-300 dark:border-neutral-800 hover:border-gold-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Photo Grid collage */}
        <motion.div 
          variants={staggerContainer} initial="hidden" animate="show" layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo) => (
              <motion.div
                variants={scaleIn}
                layout
                initial="hidden" animate="show" exit={{ opacity: 0, scale: 0.8 }}
                key={photo.id}
                onClick={() => setActivePhoto(photo)}
                className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 rounded-2xl overflow-hidden p-2.5 shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-200 cursor-pointer group"
              >
              <div className="relative h-48 rounded-xl overflow-hidden bg-cream-100">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Click hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Eye className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="p-2 pt-3 text-xs">
                <span className="text-3xs font-bold text-terracotta-600 uppercase tracking-wide">{photo.category}</span>
                <h3 className="font-bold text-xs text-neutral-800 dark:text-white truncate mt-0.5">{photo.title}</h3>
              </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </main>

      {/* Lightbox full-size picture overlay modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-3xl w-full max-h-[85vh] bg-white dark:bg-neutral-900 border border-gold-600/20 p-2 rounded-2xl overflow-hidden flex flex-col items-center text-xs"
            >
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 bg-black/60 text-white rounded-full p-2 hover:bg-black/80 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activePhoto.url}
              alt={activePhoto.title}
              className="max-w-full max-h-[70vh] object-contain rounded-lg"
            />
            <div className="p-4 text-center">
              <span className="text-2xs font-bold text-terracotta-600 uppercase">{activePhoto.category}</span>
              <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white mt-0.5">{activePhoto.title}</h3>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
      <BottomNav />
    </div>
  );
}
