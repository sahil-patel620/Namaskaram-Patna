/* 
  Namaskaram Patna - AI Chatbot Assistant (React SPA Version)
  
  Yeh floating AI chef chatbot component hai jo users ko dish recommendations deta hai.
  Isme is tarah ke features hain:
  - Input parsing jo keywords (like protein, sweet, spicy) ke basis par menu filters apply karta hai.
  - Recommended items panel jiske direct buttons se item ko seedhe Cart me add kiya ja sakta hai.
  - Suggestion chips taaki user click kar ke ready-made searches execute kar ske.
*/

import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { MessageSquare, Send, X, Bot, Sparkles, Plus } from "lucide-react";

export default function Chatbot() {
  const { menu, addToCart } = useApp();
  
  // Chat drawer open/close status state
  const [isOpen, setIsOpen] = useState(false);
  
  // Messages array list containing sender logs
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Namaskaram! I am your AI Fusion Chef. Ask me to recommend dishes based on your taste buds! (e.g., 'Spicy mutton', 'High protein breakfast', 'Traditional sweets')",
      time: new Date()
    }
  ]);
  
  // Input fields state
  const [input, setInput] = useState("");
  // Bot typing spinner animation status
  const [isTyping, setIsTyping] = useState(false);
  
  // Reference hook to scroll to bottom automatically when messages count changes
  const messagesEndRef = useRef(null);

  // Auto-scroll hook trigger
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  // Send handler (can be triggered by form submission or click suggestion chips)
  const handleSend = (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    // 1. User messages logs list append
    const userMsg = { sender: "user", text, time: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput(""); // input empty string clean

    // Bot writing status open
    setIsTyping(true);

    // 2. Simulate AI culinary logic computation delay
    setTimeout(() => {
      const response = getChefRecommendation(text);
      setMessages((prev) => [...prev, response]);
      setIsTyping(false);
    }, 900);
  };

  // Predefined keyword matcher algorithm:
  // User input text read kar ke suitable fusion recommendation select karta hai.
  const getChefRecommendation = (query) => {
    const q = query.toLowerCase();
    let replyText = "";
    let recommendedItems = [];

    // Protein searches
    if (q.includes("protein") || q.includes("sattu") || q.includes("egg") || q.includes("mutton")) {
      replyText = "For high-protein options, sattu and mutton are king! I highly recommend these high-protein Bihari-South Indian fusions:";
      recommendedItems = menu.filter((i) => i.name.includes("Sattu") || i.name.includes("Mutton") || i.name.includes("Egg"));
    } 
    // Spicy and heat filters
    else if (q.includes("spicy") || q.includes("chili") || q.includes("chettinad") || q.includes("hot")) {
      replyText = "Aha! You love authentic heat. Try these spice-rich fusions packed with traditional masala:";
      recommendedItems = menu.filter((i) => i.name.includes("Chettinad") || i.name.includes("Curry") || i.name.includes("Sambar"));
    } 
    // Sweet and dessert requests
    else if (q.includes("sweet") || q.includes("dessert") || q.includes("payasam") || q.includes("kheer") || q.includes("sugar")) {
      replyText = "Satisfy your sweet tooth with these exquisite traditional sweets incorporating Bihar's premium Makhana and South Indian coconut milk:";
      recommendedItems = menu.filter((i) => i.category === "Desserts");
    } 
    // Breakfast options
    else if (q.includes("breakfast") || q.includes("morning") || q.includes("idli") || q.includes("dosa")) {
      replyText = "Start your day with these energizing breakfast classics with a Bihari twist:";
      recommendedItems = menu.filter((i) => i.category === "Breakfast");
    } 
    // Lunch options
    else if (q.includes("lunch") || q.includes("meals") || q.includes("rice")) {
      replyText = "For a heavy, satisfying lunch, try our curated banana leaf fusion platters:";
      recommendedItems = menu.filter((i) => i.category === "Lunch");
    } 
    // Drink filters
    else if (q.includes("drink") || q.includes("beverage") || q.includes("coffee") || q.includes("cooler")) {
      replyText = "Quench your thirst with our traditional refreshments:";
      recommendedItems = menu.filter((i) => i.category === "Beverages");
    } 
    // Veg filters
    else if (q.includes("veg") && !q.includes("non")) {
      replyText = "Here are our finest vegetarian delights:";
      recommendedItems = menu.filter((i) => i.veg);
    } 
    // Non-veg requests
    else if (q.includes("non-veg") || q.includes("chicken") || q.includes("fish") || q.includes("meat")) {
      replyText = "Indulge in our exquisite meat and fish specialties:";
      recommendedItems = menu.filter((i) => !i.veg);
    } 
    // Contact & Location info
    else if (q.includes("contact") || q.includes("phone") || q.includes("email") || q.includes("where") || q.includes("location") || q.includes("address") || q.includes("map")) {
      replyText = "We are located at 123 Heritage Lane, Near Ganga Ghat, Patna. You can call us directly at +91 98765 43210 or email us at hello@namaskarampatna.com.";
    }
    // Reservation & Booking
    else if (q.includes("reservation") || q.includes("book") || q.includes("table")) {
      replyText = "You can easily book a table online from our Reservation page! Or simply call us at +91 98765 43210 for immediate booking and large group catering.";
    }
    // Operating Hours
    else if (q.includes("hours") || q.includes("time") || q.includes("open") || q.includes("close")) {
      replyText = "We are open daily from 11:00 AM to 11:00 PM. We'd love to host you!";
    }
    // Gallery & Vibe
    else if (q.includes("gallery") || q.includes("photo") || q.includes("image") || q.includes("look") || q.includes("vibe")) {
      replyText = "Our ambiance features a fusion of Bihari and South Indian aesthetics. You can view our beautiful interiors and traditional bronze plating in the Gallery section!";
    }
    // Fallback bestsellers
    else {
      replyText = "I suggest trying our signature fusions that blend the best flavors of both cultures! Here are the Chef's top recommendations:";
      recommendedItems = menu.slice(0, 3);
    }

    return {
      sender: "bot",
      text: replyText,
      items: recommendedItems.slice(0, 3), // max 3 items load bounds
      time: new Date()
    };
  };

  // Chip options selectors
  const quickPrompts = [
    "🔥 Spicy Fusion",
    "💪 High Protein",
    "📅 Book Table",
    "📍 Location & Contact"
  ];

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-50 font-sans">
      {/* Floating Chat Bubble trigger */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-terracotta-600 to-maroon-600 text-white rounded-full p-4 shadow-2xl hover:scale-110 active:scale-95 transition flex items-center gap-2 group cursor-pointer"
          aria-label="Open chat"
        >
          <MessageSquare className="w-6 h-6 animate-pulse" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-[120px] transition-all duration-300 font-bold text-xs whitespace-nowrap">
            Ask Chef AI
          </span>
        </button>
      )}

      {/* Actual Chat Window Interface */}
      {isOpen && (
        <div className="bg-cream-50 dark:bg-neutral-900 border border-gold-600/30 rounded-2xl w-[350px] sm:w-[380px] h-[500px] shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-maroon-800 to-maroon-900 text-white p-4 flex justify-between items-center border-b border-gold-600/20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center text-maroon-950">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-gold-300 flex items-center gap-1">
                  Chef AI Assistant <Sparkles className="w-3 h-3 text-white" />
                </h4>
                <p className="text-[10px] text-neutral-300">Namaskaram Patna Recommendation Engine</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-neutral-300 hover:text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages scroll content area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs shadow-sm ${
                    msg.sender === "user"
                      ? "bg-gradient-to-tr from-terracotta-600 to-terracotta-700 text-white rounded-br-none"
                      : "bg-white dark:bg-neutral-800 text-neutral-800 dark:text-cream-100 border border-cream-200 dark:border-neutral-700 rounded-bl-none"
                  }`}
                >
                  <p>{msg.text}</p>
                  
                  {/* Recommended Dishes cards with add cart action handlers */}
                  {msg.items && msg.items.length > 0 && (
                    <div className="mt-3 space-y-2 pt-2 border-t border-neutral-100 dark:border-neutral-700">
                      {msg.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2 bg-cream-50/50 dark:bg-neutral-900/50 p-2 rounded-lg border border-gold-600/10 hover:border-gold-600/30 transition"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] uppercase font-bold text-neutral-500">{item.category}</span>
                            <span className="font-bold text-xs truncate max-w-[120px] dark:text-white">{item.name}</span>
                            <span className="text-2xs text-terracotta-600 dark:text-gold-400 font-bold">₹{item.price}</span>
                          </div>
                          <button
                            onClick={() => {
                              addToCart(item, 1);
                              setMessages((prev) => [
                                ...prev,
                                {
                                  sender: "bot",
                                  text: `Added ${item.name} to your cart! 🛒`,
                                  time: new Date()
                                }
                              ]);
                            }}
                            className="bg-gold-500 hover:bg-gold-600 text-maroon-950 p-1 rounded-full shadow transition cursor-pointer"
                            title="Add to Cart"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <span className="text-[9px] text-neutral-400 mt-1 px-1">
                  {msg.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}

            {/* Simulated typing dot-jumps */}
            {isTyping && (
              <div className="flex items-start gap-2">
                <div className="bg-white dark:bg-neutral-800 border border-cream-200 dark:border-neutral-700 rounded-2xl rounded-bl-none px-3.5 py-2 text-xs flex gap-1.5 items-center">
                  <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick chip selection wrappers */}
          <div className="px-4 py-2 flex flex-wrap gap-1.5 border-t border-cream-200 dark:border-neutral-800 bg-cream-100/50 dark:bg-neutral-900/50">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSend(prompt.substring(2))}
                className="text-[10px] font-medium bg-white dark:bg-neutral-800 border border-cream-300 dark:border-neutral-700 rounded-full px-2.5 py-1 text-neutral-600 dark:text-neutral-300 hover:border-terracotta-500 dark:hover:border-gold-500 transition cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Form submit text bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-cream-200 dark:border-neutral-800 flex gap-2 items-center bg-white dark:bg-neutral-900"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for recommendations..."
              className="flex-1 bg-cream-50 dark:bg-neutral-800 border border-cream-300 dark:border-neutral-700 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:focus:border-gold-500 dark:text-white"
            />
            <button
              type="submit"
              className="bg-maroon-700 hover:bg-maroon-800 text-white rounded-xl p-2 transition shadow-md active:scale-95 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
}
