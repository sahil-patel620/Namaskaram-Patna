import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot";
import BottomNav from "../components/BottomNav";
import { useApp } from "../context/AppContext";
import { Plus, Minus, Star, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const { menu, cart, addToCart, removeFromCart, sliders } = useApp();
  const navigate = useNavigate();

  // Use dynamic sliders from database, or fallback if loading
  const heroSlides = sliders && sliders.length > 0 ? sliders : [
    {
      title: "Loading...",
      description: "Fetching best offers...",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80",
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Keep existing data logic
  const popularDishes = menu.filter(item => [1, 2, 6, 7].includes(item.id));
  const arrivals = [
    { id: 1, name: "Sattu Masala Dosa", price: 180, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=80", desc: "Food provides essential nutrients for overall health and well-being" },
    { id: 5, name: "Chettinad Litti", price: 320, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&auto=format&fit=crop&q=80", desc: "Food provides essential nutrients for overall health and well-being" },
    { id: 12, name: "Makhana Payasam", price: 150, image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80", desc: "Food provides essential nutrients for overall health and well-being" },
    { id: 8, name: "Malabar Parotta", price: 190, image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=600&auto=format&fit=crop&q=80", desc: "Food provides essential nutrients for overall health and well-being" }
  ];

  const categories = [
    { name: "Breakfast", image: "https://images.unsplash.com/photo-1533089859736-1e6f772e0111?w=200&auto=format&fit=crop&q=60" },
    { name: "Lunch", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&auto=format&fit=crop&q=60" },
    { name: "Dinner", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&auto=format&fit=crop&q=60" },
    { name: "Beverages", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=200&auto=format&fit=crop&q=60" },
    { name: "Desserts", image: "https://images.unsplash.com/photo-1563805042-7684c8e9e533?w=200&auto=format&fit=crop&q=60" }
  ];

  const getCartQuantity = (id) => {
    const item = cart.find(i => i.id === id);
    return item ? item.quantity : 0;
  };

  // Animation variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-neutral-950 font-sans pb-16 lg:pb-0 overflow-x-hidden">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-gradient-to-br from-maroon-700 to-terracotta-600 rounded-[2.5rem] overflow-hidden relative flex flex-col md:flex-row items-center p-8 md:p-16 text-white min-h-[500px] md:h-[500px] shadow-2xl"
        >
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentSlide}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
              className="md:w-1/2 space-y-6 z-10 relative"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight drop-shadow-md whitespace-pre-line">
                {heroSlides[currentSlide].title}
              </h1>
              <p className="text-sm md:text-base font-medium max-w-md opacity-95 leading-relaxed">
                {heroSlides[currentSlide].description}
              </p>
              <div>
                <Link
                  to="/menu"
                  className="inline-block bg-white text-maroon-700 font-bold px-8 py-3.5 rounded-full hover:bg-gray-50 hover:scale-105 transition-all shadow-lg active:scale-95"
                >
                  View Menu
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
          
          <div className="md:w-1/2 absolute md:relative right-[-20%] md:right-0 top-0 md:top-auto h-full md:h-auto flex items-center justify-end opacity-20 md:opacity-100 pointer-events-none md:pointer-events-auto">
            <AnimatePresence mode="wait">
              <motion.img 
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.1, rotate: 10 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                src={heroSlides[currentSlide].image} 
                alt="Delicious Food" 
                className="w-full h-full object-cover max-w-[600px] right-[-10%] md:right-[-5%] relative rounded-full shadow-2xl mix-blend-normal transform scale-150 md:scale-125 lg:scale-150 origin-right"
                style={{ clipPath: 'circle(40% at 60% 50%)' }}
              />
            </AnimatePresence>
          </div>
          
          {/* Floating decorative elements */}
          <motion.div 
            animate={{ y: [0, -15, 0] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 right-1/2 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full"
          />
          <motion.div 
            animate={{ y: [0, 20, 0] }} 
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 right-1/3 w-8 h-8 bg-yellow-400/80 rounded-full blur-sm"
          />
          
          {/* Slide Indicators */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  currentSlide === index ? "bg-white w-6" : "bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>

          {/* Manual Slide Arrows */}
          <button 
            onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center backdrop-blur-sm transition-all text-white hidden md:flex"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center backdrop-blur-sm transition-all text-white hidden md:flex"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </motion.div>
      </section>

      {/* --- EXPLORE OUR MENU --- */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="mb-10 max-w-2xl"
        >
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">Explore our menu</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            Choose from a diverse menu featuring a delectable array of dishes. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time.
          </p>
        </motion.div>
        
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex overflow-x-auto gap-8 pb-6 scrollbar-hide snap-x justify-start md:justify-between px-2"
        >
          {categories.map((category, index) => (
            <motion.div 
              variants={scaleIn}
              key={index} 
              onClick={() => navigate('/menu', { state: { category: category.name } })}
              className="flex flex-col items-center gap-3 shrink-0 snap-center cursor-pointer group w-24"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-[3px] border-transparent group-hover:border-[#ff5722] transition-all duration-300 shadow-md group-hover:shadow-xl group-hover:scale-105">
                <img src={category.image} alt={category.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <span className="text-sm font-bold text-gray-700 dark:text-gray-300 group-hover:text-[#ff5722] transition-colors">{category.name}</span>
            </motion.div>
          ))}
        </motion.div>
        <hr className="mt-8 border-gray-100 dark:border-neutral-800" />
      </section>

      {/* --- TOP DISHES NEAR YOU --- */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-extrabold text-gray-900 dark:text-white mb-10"
        >
          Top dishes near you
        </motion.h2>
        
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {[...arrivals, ...popularDishes].map((dish, index) => {
             const rating = 5;
             const desc = dish.desc || dish.description || "Food provides essential nutrients for overall health and well-being";
             const qty = getCartQuantity(dish.id);
             
             return (
               <motion.div 
                 variants={fadeInUp}
                 key={`${dish.id}-${index}`} 
                 className="bg-white dark:bg-neutral-900 rounded-3xl p-4 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100 dark:border-neutral-800 transition duration-300 flex flex-col group"
               >
                 <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-5 bg-gray-50 dark:bg-neutral-800">
                   <img src={dish.image} alt={dish.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                   
                   {/* Add to cart / Quantity controls positioned bottom right of image */}
                   <div className="absolute bottom-3 right-3">
                     {qty === 0 ? (
                       <button 
                         onClick={() => addToCart(dish, 1)}
                         className="w-10 h-10 bg-white dark:bg-neutral-800 text-gray-900 dark:text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#ff5722] hover:text-white transition-all active:scale-90"
                       >
                         <Plus className="w-5 h-5" />
                       </button>
                     ) : (
                       <motion.div 
                         initial={{ scale: 0.8, opacity: 0 }}
                         animate={{ scale: 1, opacity: 1 }}
                         className="flex items-center gap-2 bg-white dark:bg-neutral-800 rounded-full px-2 py-1.5 shadow-xl border border-gray-100 dark:border-neutral-700"
                       >
                         <button 
                           onClick={() => removeFromCart(dish.id)}
                           className="w-7 h-7 bg-red-50 dark:bg-red-900/30 text-red-500 rounded-full flex items-center justify-center hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors active:scale-90"
                         >
                           <Minus className="w-4 h-4" />
                         </button>
                         <span className="font-bold text-sm w-4 text-center dark:text-white">{qty}</span>
                         <button 
                           onClick={() => addToCart(dish, 1)}
                           className="w-7 h-7 bg-green-50 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors active:scale-90"
                         >
                           <Plus className="w-4 h-4" />
                         </button>
                       </motion.div>
                     )}
                   </div>
                 </div>
                 
                 <div className="flex justify-between items-start mb-2">
                   <h3 className="font-bold text-gray-900 dark:text-white text-lg truncate pr-2 group-hover:text-[#ff5722] transition-colors">{dish.name}</h3>
                   <div className="flex text-[#ff5722] shrink-0 pt-1">
                     {[...Array(rating)].map((_, i) => (
                       <Star key={i} className="w-3.5 h-3.5 fill-current" />
                     ))}
                   </div>
                 </div>
                 
                 <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 leading-relaxed flex-grow">
                   {desc}
                 </p>
                 
                 <div className="text-[#ff5722] font-extrabold text-xl">
                   ₹{dish.price}
                 </div>
               </motion.div>
             );
          })}
        </motion.div>
      </section>

      {/* --- ABOUT US (STYLED TO MATCH NEW CLEAN THEME) --- */}
      <section className="bg-gray-50 dark:bg-[#0a0a0a] py-20 mt-12 border-t border-gray-100 dark:border-neutral-900 relative overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10"
        >
            <motion.span variants={fadeInUp} className="text-xs uppercase tracking-widest text-[#ff5722] bg-[#ff5722]/10 px-4 py-1.5 rounded-full font-bold">
              About Us
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Where Quality <br className="hidden sm:block" /> Meets Flavor
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Namaskaram Patna is a culinary confluence where the heritage of Bihar's clay handi slow-cooking marries the rich spices and fermentation masterclass of South India. Every plate is a journey designed to satisfy both your taste buds and nutritional standards.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="pt-8">
              <div className="grid grid-cols-3 divide-x divide-gray-200 dark:divide-neutral-800 text-sm max-w-3xl mx-auto bg-white dark:bg-neutral-900 rounded-[2.5rem] shadow-lg p-8 border border-gray-100 dark:border-neutral-800">
                  <div className="space-y-2 group">
                    <h3 className="text-4xl font-extrabold text-[#ff5722] group-hover:scale-110 transition-transform">05+</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider font-bold">Fusion Outlets</p>
                  </div>
                  <div className="space-y-2 group">
                    <h3 className="text-4xl font-extrabold text-[#ff5722] group-hover:scale-110 transition-transform">25+</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider font-bold">Expert Chefs</p>
                  </div>
                  <div className="space-y-2 group">
                    <h3 className="text-4xl font-extrabold text-[#ff5722] group-hover:scale-110 transition-transform">10Y+</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider font-bold">Heritage</p>
                  </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="pt-8">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-900 font-bold px-8 py-4 rounded-full transition-all shadow-md active:scale-95 text-sm"
              >
                Explore Our Story <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
        </motion.div>
        
        {/* Decorative background circle */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[#ff5722]/5 rounded-full blur-3xl pointer-events-none"></div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center space-y-4 mb-14"
        >
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Why Choose Us</h2>
          <div className="w-20 h-1.5 bg-[#ff5722] mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <motion.div variants={scaleIn} className="bg-white dark:bg-neutral-900 p-10 rounded-[2.5rem] border border-gray-100 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center flex flex-col items-center space-y-5 group">
            <div className="w-16 h-16 rounded-3xl bg-[#ff5722]/10 text-[#ff5722] flex items-center justify-center text-3xl font-bold mb-2 group-hover:scale-110 group-hover:bg-[#ff5722] group-hover:text-white transition-all duration-300">
              🏷️
            </div>
            <h4 className="font-extrabold text-xl text-gray-900 dark:text-white">Hot Deal & Offers</h4>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
              Succulent slices of perfectly grilled steak, prepared to a mouthwatering perfection, exuding rich, traditional aromas that fit within your budget.
            </p>
          </motion.div>

          <motion.div variants={scaleIn} className="bg-white dark:bg-neutral-900 p-10 rounded-[2.5rem] border border-gray-100 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center flex flex-col items-center space-y-5 group">
            <div className="w-16 h-16 rounded-3xl bg-[#ff5722]/10 text-[#ff5722] flex items-center justify-center text-3xl font-bold mb-2 group-hover:scale-110 group-hover:bg-[#ff5722] group-hover:text-white transition-all duration-300">
              👨‍🍳
            </div>
            <h4 className="font-extrabold text-xl text-gray-900 dark:text-white">Experienced Chef</h4>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
              Our culinary curators have over a decade of experience blending the slow-roasting techniques of Champaran with South Indian idli and dosa fermentations.
            </p>
          </motion.div>

          <motion.div variants={scaleIn} className="bg-white dark:bg-neutral-900 p-10 rounded-[2.5rem] border border-gray-100 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center flex flex-col items-center space-y-5 group">
            <div className="w-16 h-16 rounded-3xl bg-[#ff5722]/10 text-[#ff5722] flex items-center justify-center text-3xl font-bold mb-2 group-hover:scale-110 group-hover:bg-[#ff5722] group-hover:text-white transition-all duration-300">
              🌿
            </div>
            <h4 className="font-extrabold text-xl text-gray-900 dark:text-white">Authentic Ingredients</h4>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
              Everything is sourced directly: organic roasted sattu grain, pure local ghee, Chikmagalur coffee blends, and authentic Darbhanga makhana.
            </p>
          </motion.div>
        </motion.div>
      </section>

      <Chatbot />
      <Footer />
      <BottomNav />
    </div>
  );
}
