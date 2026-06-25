/* 
  Namaskaram Patna - Customer Menu Board Component (React SPA Version)
  
  Yeh page users ko restaurant menu items details explore karne ki facility deta hai.
  Isme is tarah ke controls hain:
  - Search Bar: Instantly input read kar ke items match karta hai.
  - Veg / Non-Veg filters.
  - Category Chips: Breakfast, Lunch, Dinner etc. select karne ke liye.
  - Item Cards: Direct and reactive Add to Cart options.
*/

import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import Chatbot from "../components/Chatbot";
import { useApp } from "../context/AppContext";
import { Star, Search, Info, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MenuPage() {
  const { menu, addToCart, toast } = useApp();
  
  const location = useLocation();
  // States to hold user filters
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(location.state?.category || "All");

  // Allow category to update if navigating from Home to Menu while already on Menu
  useEffect(() => {
    if (location.state?.category) {
      setCategory(location.state.category);
    }
  }, [location.state?.category]);
  const [vegFilter, setVegFilter] = useState("All"); // All, Veg, Non-Veg

  const categories = ["All", "Breakfast", "Lunch", "Dinner", "Beverages", "Desserts"];

  // Filter Menu Logic: Search text match, category click, and veg status comparison
  const filteredMenu = menu.filter((item) => {
    // 1. Check if name or description matches search query
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          item.description.toLowerCase().includes(search.toLowerCase());
    
    // 2. Check category selection
    const matchesCategory = category === "All" || item.category === category;
    
    // 3. Check veg diet filter
    let matchesVeg = true;
    if (vegFilter === "Veg") matchesVeg = item.veg === true;
    if (vegFilter === "Non-Veg") matchesVeg = item.veg === false;

    return matchesSearch && matchesCategory && matchesVeg;
  });

  // Animation variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 dark:bg-neutral-950 pb-16 lg:pb-0 font-sans">
      <Navbar />

      {/* Header section banner */}
      <motion.section 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-gradient-to-r from-maroon-800 to-maroon-950 text-white py-12 text-center px-4"
      >
        <h1 className="text-3xl sm:text-4xl font-bold font-serif text-gold-400">Our Culinary Confluence</h1>
        <p className="text-xs text-neutral-300 max-w-md mx-auto mt-2">
          Discover a symphony of authentic Bihari sattu, mustard pastes, and traditional South Indian spices.
        </p>
      </motion.section>

      {/* Main body board */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        
        {/* Filters and search panel */}
        <motion.div 
          initial="hidden" animate="show" variants={fadeInUp}
          className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm space-y-4 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4 justify-between text-xs">
            {/* Search input field */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-neutral-400 absolute top-3.5 left-3.5" />
              <input
                type="text"
                placeholder="Search Sattu Dosa, Champaran Meals..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-terracotta-500 dark:focus:border-gold-500 dark:text-white"
              />
            </div>

            {/* Diet choice tags */}
            <div className="flex items-center gap-1.5 p-1 bg-cream-50 dark:bg-neutral-950 rounded-xl border border-cream-200 dark:border-neutral-800 self-start md:self-auto">
              {["All", "Veg", "Non-Veg"].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setVegFilter(mode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    vegFilter === mode
                      ? mode === "Veg"
                        ? "bg-green-600 text-white shadow"
                        : mode === "Non-Veg"
                        ? "bg-red-600 text-white shadow"
                        : "bg-maroon-700 text-white shadow"
                      : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-cream-200"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable category selection chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold shrink-0 transition cursor-pointer ${
                  category === cat
                    ? "bg-gradient-to-r from-terracotta-600 to-maroon-600 text-white shadow"
                    : "bg-cream-50 dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 border border-cream-300 dark:border-neutral-800 hover:border-gold-600/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Menu list results display */}
        <AnimatePresence mode="popLayout">
          {filteredMenu.length > 0 ? (
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredMenu.map((item) => (
                <motion.div
                  variants={scaleIn}
                  layout
                  key={item.id}
                  className="bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden border border-cream-200 dark:border-neutral-800 shadow-sm hover:shadow-lg transition duration-200 flex flex-col justify-between group"
                >
                {/* Visual frame & Veg classification badge */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-cream-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold tracking-wider uppercase text-white shadow ${
                        item.veg ? "bg-green-600" : "bg-red-600"
                      }`}
                    >
                      {item.veg ? "Veg" : "Non-Veg"}
                    </span>
                    {item.discount > 0 && (
                      <span className="bg-amber-500 text-white px-2 py-0.5 rounded-full text-[9px] font-extrabold tracking-wider uppercase shadow">
                        {item.discount}% OFF
                      </span>
                    )}
                  </div>
                </div>

                {/* Info and price calculations */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center text-3xs uppercase tracking-widest text-neutral-400 font-bold">
                      <span>{item.category}</span>
                      <div className="flex items-center text-gold-500 gap-0.5">
                        <Star className="w-3.5 h-3.5 fill-gold-500" />
                        <span className="text-xs font-bold text-neutral-700 dark:text-cream-200">{item.rating}</span>
                      </div>
                    </div>
                    <h3 className="font-serif font-bold text-base text-neutral-800 dark:text-white leading-tight group-hover:text-terracotta-600 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-neutral-500 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Add action hooks */}
                  <div className="flex items-center justify-between pt-4 border-t border-cream-100 dark:border-neutral-800">
                    {item.discount > 0 ? (
                      <div className="flex items-center gap-1.5">
                        <span className="text-base font-extrabold text-maroon-700 dark:text-gold-400">
                          ₹{Math.round(item.price * (1 - item.discount / 100))}
                        </span>
                        <span className="text-2xs text-neutral-400 line-through">
                          ₹{item.price}
                        </span>
                      </div>
                    ) : (
                      <span className="text-base font-extrabold text-maroon-700 dark:text-gold-400">
                        ₹{item.price}
                      </span>
                    )}
                    <button
                      onClick={() => {
                        addToCart(item, 1);
                        toast.success(`Added ${item.name} to cart!`);
                      }}
                      className="bg-maroon-700 hover:bg-maroon-800 dark:bg-gold-600 dark:hover:bg-gold-500 text-white dark:text-neutral-950 text-xs font-bold px-3.5 py-2 rounded-full transition shadow-md active:scale-95 flex items-center gap-1.5 cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
            className="text-center py-12 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 rounded-2xl p-6 text-xs"
          >
            <Info className="w-10 h-10 text-neutral-400 mx-auto mb-3" />
            <h3 className="font-bold text-neutral-800 dark:text-white">No Dishes Found</h3>
            <p className="text-2xs text-neutral-400 mt-1">Try adjusting your filters or search terms.</p>
          </motion.div>
        )}
        </AnimatePresence>
      </main>

      <Chatbot />
      <Footer />
      <BottomNav />
    </div>
  );
}
