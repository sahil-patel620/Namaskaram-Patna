/* 
  Namaskaram Patna - Customer Reviews Page (React SPA Version)
  
  Yeh page users ko guest testimonials padhne aur apna custom feedback submit karne ki opportunity deta hai.
  Isme:
  - Add Review Form: Star rating selector, text validation fields.
  - Testimonials List: Displays reviews approved by the moderator.
*/

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import { useApp } from "../context/AppContext";
import { Star, MessageSquare, Plus, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ReviewsPage() {
  const { reviews, addReview, toast } = useApp();
  
  // Local submission states
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Review submission trigger handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !comment) {
      toast.error("Please fill in all fields!");
      return;
    }

    // Call context review builder
    addReview({
      name,
      rating,
      comment
    });

    setIsSubmitted(true);
    setName("");
    setComment("");
    setRating(5);
  };

  // Only display reviews approved by host (moderation check)
  const approvedReviews = reviews.filter((r) => r.approved);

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

      {/* Header */}
      <motion.section 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-gradient-to-r from-maroon-800 to-maroon-950 text-white py-12 text-center px-4"
      >
        <h1 className="text-3xl sm:text-4xl font-bold font-serif text-gold-400">Guest Feedbacks & Ratings</h1>
        <p className="text-xs text-neutral-300 max-w-md mx-auto mt-2">
          Read direct comments from our customers or share your own dining experience.
        </p>
      </motion.section>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full overflow-hidden">
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Write a Review Form Panel (Left Panel) */}
          <motion.div variants={slideInLeft} className="lg:col-span-4 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-6 rounded-2xl shadow-sm">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white border-b border-cream-100 dark:border-neutral-800 pb-2 mb-3 flex items-center gap-1.5">
                  <Plus className="w-4.5 h-4.5 text-terracotta-500" /> Share Your Experience
                </h3>

                <div>
                  <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g., Ramesh Verma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Select Star Rating *</label>
                  <div className="flex gap-1.5 pt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="text-neutral-300 hover:text-gold-500 transition cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= rating ? "fill-gold-500 text-gold-500" : "text-neutral-300"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Your Comment *</label>
                  <textarea
                    required
                    rows="4"
                    placeholder="Tell us about the flavor confluence, hospitality, or favorite dishes..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-terracotta-600 to-maroon-600 hover:from-terracotta-700 hover:to-maroon-700 text-white font-bold py-3 rounded-xl transition shadow active:scale-95 text-xs font-serif cursor-pointer"
                >
                  Submit Review
                </button>
              </form>
            ) : (
              // Submission feedback confirmation
              <div className="text-center py-8 space-y-3">
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
                <h4 className="font-bold text-neutral-800 dark:text-white">Review Submitted!</h4>
                <p className="text-neutral-400 text-2xs leading-relaxed max-w-[200px] mx-auto">
                  Thank you! Your review is pending moderator approval. It will appear on this page once approved by the administrator.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-xs bg-maroon-700 hover:bg-maroon-800 text-white px-4 py-2 rounded-xl transition cursor-pointer"
                >
                  Write Another Review
                </button>
              </div>
            )}
          </motion.div>

          {/* Testimonies list stack (Right Panel) */}
          <motion.div variants={slideInRight} className="lg:col-span-8 space-y-4">
            <h3 className="font-serif font-bold text-sm text-neutral-800 dark:text-white mb-4 flex items-center gap-1.5">
              <MessageSquare className="w-4.5 h-4.5 text-terracotta-500" /> Guest Testimonials ({approvedReviews.length})
            </h3>

            {approvedReviews.length > 0 ? (
              <motion.div variants={staggerContainer} initial="hidden" animate="show" className="space-y-4">
                <AnimatePresence>
                {approvedReviews.map((rev) => (
                  <motion.div
                    variants={scaleIn}
                    layout
                    key={rev.id}
                    className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-5 rounded-2xl shadow-sm flex flex-col justify-between"
                  >
                    <div className="flex justify-between items-start gap-4 text-xs">
                      <div>
                        <h4 className="font-bold text-sm text-neutral-800 dark:text-white">{rev.name}</h4>
                        <span className="text-3xs text-neutral-400 font-medium">{rev.createdAt}</span>
                      </div>
                      <div className="flex text-gold-500 gap-0.5 shrink-0">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-gold-500" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-cream-200 italic mt-3 leading-relaxed">
                      "{rev.comment}"
                    </p>
                  </motion.div>
                ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10 bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 rounded-2xl p-6 text-xs">
                <p className="text-neutral-400">No testimonials published yet. Be the first to share one!</p>
              </motion.div>
            )}
          </motion.div>

        </motion.div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
