/* 
  Namaskaram Patna - React Global Context Provider
  
  Yeh file application ke global state (Cart, User, Orders, Reservations, Reviews) ko manage karti hai.
  Isme dynamic support hai:
  - Agar Spring Boot backend server active hai, toh data backend se sync hoga.
  - Agar backend server offline hai, toh application automatic fallback parameters ke sath mock data par offline/demo mode me chalega!
*/

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import ToastContainer from "../components/ToastContainer";

// React Context initialize kar rahe hain
const AppContext = createContext();

// Initial Mock Menu Data: Bihar aur South Indian fusion dishes ka collection.
// Har item me: category, description, price, veg status, rating aur image hai.
const MOCK_MENU = [
  // Breakfast Items (Subah ka nasta)
  { id: 1, name: "Sattu Masala Dosa", price: 180, category: "Breakfast", description: "Crispy rice crepe stuffed with spiced Bihari sattu (roasted gram flour) and served with coconut chutney and tomato sambar.", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=80", veg: true, rating: 4.8 },
  { id: 2, name: "Litti Sambar Combo", price: 210, category: "Breakfast", description: "Bihari roasted wheat balls filled with spiced sattu, served with traditional South Indian sambar and coconut chuntey.", image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=600&auto=format&fit=crop&q=80", veg: true, rating: 4.9 },
  { id: 3, name: "Idli Podi Ghee", price: 120, category: "Breakfast", description: "Soft steamed rice cakes tossed in aromatic gunpowder spices and pure ghee.", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80", veg: true, rating: 4.7 },
  
  // Lunch Items (Dopehar ka khana)
  { id: 4, name: "Bihari Fish Curry Meals", price: 340, category: "Lunch", description: "Rohu fish prepared in mustard paste gravy, served with Ponni rice, rasam, and banana leaf accompaniments.", image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600&auto=format&fit=crop&q=80", veg: false, rating: 4.9 },
  { id: 5, name: "Chettinad Chicken Litti", price: 320, category: "Lunch", description: "Juicy Littis dipped in spicy and aromatic Chettinad chicken curry. A true culture fusion.", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&auto=format&fit=crop&q=80", veg: false, rating: 4.8 },
  { id: 6, name: "Avial & Champaran Mutton Rice", price: 420, category: "Lunch", description: "Traditional Champaran handi mutton served alongside classic South Indian mixed veg Avial and steamed rice.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80", veg: false, rating: 4.9 },
  
  // Dinner Items (Raat ka khana)
  { id: 7, name: "Chana Dal Vada & Ghugni", price: 160, category: "Dinner", description: "Crispy South Indian lentil fritters served on a bed of Bihari style yellow peas curry (Ghugni).", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80", veg: true, rating: 4.6 },
  { id: 8, name: "Malabar Parotta & Egg Bhurji Bihari Style", price: 190, category: "Dinner", description: "Flaky layered Malabar bread served with spicy sattu-infused scrambled eggs.", image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=600&auto=format&fit=crop&q=80", veg: false, rating: 4.5 },
  { id: 9, name: "Sattu Onion Uttapam", price: 170, category: "Dinner", description: "Thick savory rice pancakes topped with high-protein sattu, chopped onions, and green chilies.", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=80", veg: true, rating: 4.7 },

  // Beverages (Peene ke padarth)
  { id: 10, name: "Filter Coffee", price: 80, category: "Beverages", description: "Traditional South Indian chicory-blend coffee frothed to perfection in brass tumblers.", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80", veg: true, rating: 4.9 },
  { id: 11, name: "Sattu Cooler (Masala)", price: 90, category: "Beverages", description: "Refreshing Bihari summer drink made of roasted gram flour, roasted cumin, black salt, and lemon juice.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80", veg: true, rating: 4.8 },

  // Desserts (Meetha)
  { id: 12, name: "Makhana Payasam", price: 150, category: "Desserts", description: "Creamy South Indian milk pudding made with puffed lotus seeds (makhana) from North Bihar.", image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80", veg: true, rating: 4.9 },
  { id: 13, name: "Thekua with Elaneer Payasam", price: 160, category: "Desserts", description: "Crispy, deep-fried Bihari wheat biscuit served alongside chilled tender coconut pudding.", image: "https://images.unsplash.com/photo-1605697040924-852290f6e0d5?w=600&auto=format&fit=crop&q=80", veg: true, rating: 4.8 }
];

// Seed reviews for guest testimonies
const MOCK_REVIEWS = [
  { id: 1, name: "Ramesh Kumar", rating: 5, comment: "The Sattu Masala Dosa is an absolute masterpiece! Combining the sattu filling with the crispiness of a dosa is brilliant.", approved: true, createdAt: "2026-06-20" },
  { id: 2, name: "Srividya Raman", rating: 5, comment: "I was skeptical about Litti Sambar, but the textures go incredibly well together. Highly recommend Namaskaram Patna!", approved: true, createdAt: "2026-06-22" },
  { id: 3, name: "Amit Yadav", rating: 4, comment: "Great ambiance, very fast service. The Champaran mutton meals are loaded. Coffee is authentic South Indian style.", approved: true, createdAt: "2026-06-23" }
];

export function AppProvider({ children }) {
  // --- States Management ---
  const [menu, setMenu] = useState(MOCK_MENU);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [reviews, setReviews] = useState(MOCK_REVIEWS);
  const [sliders, setSliders] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  
  // Default User settings - Guest user (not logged in by default)
  const [user, setUser] = useState({
    name: "Guest User",
    email: "",
    phone: "",
    role: "CUSTOMER", // CUSTOMER, ADMIN, MANAGER, CASHIER
    loyaltyPoints: 0,
    address: ""
  });

  // Computed: Check if user is actually logged in (not a guest)
  const isLoggedIn = user.name !== "Guest User" && user.phone !== "";
  
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [backendActive, setBackendActive] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [toasts, setToasts] = useState([]);
  const hasPolledOrders = useRef(false);
  const alarmAudioRef = useRef(null);

  // --- 5-Second Loud Alarm Tone Generator for New Orders ---
  const playNewOrderAlarm = () => {
    try {
      // Stop any currently playing alarm
      if (alarmAudioRef.current) {
        alarmAudioRef.current.stop();
        alarmAudioRef.current = null;
      }

      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const gainNode = audioCtx.createGain();
      gainNode.gain.value = 0.6; // Loud volume
      gainNode.connect(audioCtx.destination);

      // Create a repeating beep pattern for 5 seconds
      const beepDuration = 0.3; // Each beep lasts 0.3s
      const gapDuration = 0.2;  // Gap between beeps 0.2s
      const totalDuration = 5;  // Total alarm time 5 seconds
      const beepCycle = beepDuration + gapDuration;
      const numBeeps = Math.floor(totalDuration / beepCycle);

      for (let i = 0; i < numBeeps; i++) {
        const osc = audioCtx.createOscillator();
        osc.type = "square";
        osc.frequency.value = i % 2 === 0 ? 880 : 1100; // Alternating tones
        osc.connect(gainNode);
        const startTime = audioCtx.currentTime + i * beepCycle;
        osc.start(startTime);
        osc.stop(startTime + beepDuration);
      }

      // Store reference to close context after alarm finishes
      const closeTimer = setTimeout(() => {
        audioCtx.close().catch(() => {});
        alarmAudioRef.current = null;
      }, (totalDuration + 0.5) * 1000);

      alarmAudioRef.current = {
        stop: () => {
          clearTimeout(closeTimer);
          audioCtx.close().catch(() => {});
        }
      };
    } catch (e) {
      console.warn("Alarm playback failed:", e);
    }
  };

  // --- Local Storage Synchronization & Initial Checks ---
  useEffect(() => {
    setIsClient(true);
    
    // Local storage se items read kar rahe hain
    const savedCart = localStorage.getItem("np_cart");
    if (savedCart) setCart(JSON.parse(savedCart));

    const savedOrders = localStorage.getItem("np_orders");
    if (savedOrders) setOrders(JSON.parse(savedOrders));

    const savedReservations = localStorage.getItem("np_reservations");
    if (savedReservations) setReservations(JSON.parse(savedReservations));

    const savedUser = localStorage.getItem("np_user");
    if (savedUser) setUser(JSON.parse(savedUser));

    // Dark Mode restore check
    const savedDarkMode = localStorage.getItem("np_darkmode");
    if (savedDarkMode === "true") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }

    // Spring Boot API connection check
    checkBackend();
  }, []);

  // Cart changes save to LocalStorage
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("np_cart", JSON.stringify(cart));
    }
  }, [cart, isClient]);

  // Orders changes save to LocalStorage
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("np_orders", JSON.stringify(orders));
    }
  }, [orders, isClient]);

  // Reservations changes save to LocalStorage
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("np_reservations", JSON.stringify(reservations));
    }
  }, [reservations, isClient]);

  // User changes save to LocalStorage
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("np_user", JSON.stringify(user));
    }
  }, [user, isClient]);

  // --- API Connections & Fetch Helpers ---
  const checkBackend = async () => {
    try {
      // Backend status test (/api/health endpoint ping check)
      const res = await fetch("http://localhost:8080/api/health", { signal: AbortSignal.timeout(1000) });
      if (res.ok) {
        setBackendActive(true);
        // Sync database parameters from server
        fetchDataFromBackend();
      } else {
        setBackendActive(false);
      }
    } catch (e) {
      setBackendActive(false);
    }
  };

  const fetchDataFromBackend = async () => {
    try {
      const menuRes = await fetch("http://localhost:8080/api/menu");
      if (menuRes.ok) {
        const data = await menuRes.json();
        if (data && data.length > 0) setMenu(data);
      }
      const reviewRes = await fetch("http://localhost:8080/api/reviews");
      if (reviewRes.ok) {
        const data = await reviewRes.json();
        setReviews(data);
      }
      const sliderRes = await fetch("http://localhost:8080/api/sliders");
      if (sliderRes.ok) {
        const data = await sliderRes.json();
        if (data && data.length > 0) setSliders(data);
      }
      const couponRes = await fetch("http://localhost:8080/api/coupons");
      if (couponRes.ok) {
        const data = await couponRes.json();
        if (data && data.length > 0) setCoupons(data);
      }
    } catch (err) {
      console.error("Failed fetching backend data:", err);
    }
  };

  const fetchUserData = async (phone) => {
    try {
      if (!phone) return;
      const digits = phone.replace(/[^\d]/g, "");
      const cleanPhone = digits.length >= 10 ? digits.slice(-10) : digits;
      
      const ordersRes = await fetch(`http://localhost:8080/api/orders/user?phone=${encodeURIComponent(cleanPhone)}`);
      if (ordersRes.ok) {
        const orderData = await ordersRes.json();
        setOrders(orderData);
        localStorage.setItem("np_orders", JSON.stringify(orderData));
      }

      const resRes = await fetch(`http://localhost:8080/api/reservations/user?phone=${encodeURIComponent(cleanPhone)}`);
      if (resRes.ok) {
        const resData = await resRes.json();
        setReservations(resData);
        localStorage.setItem("np_reservations", JSON.stringify(resData));
      }
    } catch (err) {
      console.error("Failed fetching user specific data:", err);
    }
  };

  const fetchAllAdminData = async () => {
    try {
      const ordersRes = await fetch("http://localhost:8080/api/orders");
      if (ordersRes.ok) {
        const orderData = await ordersRes.json();
        setOrders(orderData);
        localStorage.setItem("np_orders", JSON.stringify(orderData));
      }

      const resRes = await fetch("http://localhost:8080/api/reservations");
      if (resRes.ok) {
        const resData = await resRes.json();
        setReservations(resData);
        localStorage.setItem("np_reservations", JSON.stringify(resData));
      }

      const revRes = await fetch("http://localhost:8080/api/reviews/all");
      if (revRes.ok) {
        const revData = await revRes.json();
        setReviews(revData);
      }
    } catch (err) {
      console.error("Failed fetching admin data:", err);
    }
  };

  // --- Admin Polling & Sound Notification ---
  useEffect(() => {
    let interval;
    if (isClient && backendActive && (user.role === "ADMIN" || user.role === "MANAGER")) {
      const fetchAdminPollingData = async () => {
        try {
          const ordersRes = await fetch("http://localhost:8080/api/orders");
          if (ordersRes.ok) {
            const newOrdersData = await ordersRes.json();
            setOrders(prevOrders => {
              // Find new orders that are not in the current orders list
              const newItems = newOrdersData.filter(newO => 
                !prevOrders.some(prevO => 
                  (newO.id && prevO.id && newO.id === prevO.id) || 
                  (newO.orderCode && prevO.orderCode && newO.orderCode === prevO.orderCode)
                )
              );

              if (hasPolledOrders.current && newItems.length > 0) {
                // Play 5-second loud alarm notification
                playNewOrderAlarm();
                
                // Show toast notification with customer name
                const custName = newItems[0].customerName || "Customer";
                const id = "toast-" + Math.random().toString(36).substring(2, 9);
                setToasts(prevToasts => [...prevToasts, { 
                  id, 
                  message: `🔔 New order from ${custName}! ID: ${newItems[0].orderCode || newItems[0].id}`, 
                  type: "info" 
                }]);
              }
              hasPolledOrders.current = true;
              localStorage.setItem("np_orders", JSON.stringify(newOrdersData));
              return newOrdersData;
            });
          }
          
          const resRes = await fetch("http://localhost:8080/api/reservations");
          if (resRes.ok) {
            const resData = await resRes.json();
            setReservations(resData);
            localStorage.setItem("np_reservations", JSON.stringify(resData));
          }
          
          const revRes = await fetch("http://localhost:8080/api/reviews/all");
          if (revRes.ok) {
            const revData = await revRes.json();
            setReviews(revData);
          }
        } catch (e) {
          console.error("Polling failed", e);
        }
      };

      fetchAdminPollingData(); // Run immediately on mount or state change
      interval = setInterval(fetchAdminPollingData, 10000); // 10 seconds
    } 
    // --- Customer Polling for Order Status Updates ---
    else if (isClient && backendActive && user.role === "CUSTOMER" && isLoggedIn && user.phone) {
      const fetchCustomerOrders = async () => {
        try {
          const digits = user.phone.replace(/[^\d]/g, "");
          const cleanPhone = digits.length >= 10 ? digits.slice(-10) : digits;
          const ordersRes = await fetch(`http://localhost:8080/api/orders/user?phone=${encodeURIComponent(cleanPhone)}`);
          if (ordersRes.ok) {
            const latestOrders = await ordersRes.json();
            setOrders(prevOrders => {
              // Check for status changes and notify user
              latestOrders.forEach(newO => {
                const prevO = prevOrders.find(p => 
                  (p.id && newO.id && p.id === newO.id) || 
                  (p.orderCode && newO.orderCode && p.orderCode === newO.orderCode)
                );
                if (prevO && prevO.status !== newO.status) {
                  const id = "toast-" + Math.random().toString(36).substring(2, 9);
                  const statusLabel = newO.status === "ACCEPTED" ? "Accepted ✅" : 
                                     newO.status === "PREPARING" ? "Being Prepared 🍳" :
                                     newO.status === "OUT_FOR_DELIVERY" ? "Out for Delivery 🛵" :
                                     newO.status === "DELIVERED" ? "Delivered 🎉" :
                                     newO.status === "CANCELLED" ? "Cancelled ❌" : newO.status;
                  setToasts(prevToasts => [...prevToasts, { 
                    id, 
                    message: `📦 Order ${newO.orderCode || newO.id} is now: ${statusLabel}`, 
                    type: newO.status === "CANCELLED" ? "error" : "success" 
                  }]);
                }
              });
              localStorage.setItem("np_orders", JSON.stringify(latestOrders));
              return latestOrders;
            });
          }
          const resRes = await fetch(`http://localhost:8080/api/reservations/user?phone=${encodeURIComponent(cleanPhone)}`);
          if (resRes.ok) {
            const latestReservations = await resRes.json();
            setReservations(latestReservations);
            localStorage.setItem("np_reservations", JSON.stringify(latestReservations));
          }
        } catch (e) {
          // Backend offline — no need to log for customers
        }
      };

      fetchCustomerOrders(); // Fetch immediately
      interval = setInterval(fetchCustomerOrders, 8000); // Poll every 8 seconds
    }
    else {
      // Reset polled flag if roles/state change
      hasPolledOrders.current = false;
    }
    return () => clearInterval(interval);
  }, [isClient, backendActive, user.role, isLoggedIn, user.phone]);

  // --- Cross-Tab Syncing for Offline / Demo Mode ---
  useEffect(() => {
    if (!isClient) return;

    const handleStorageChange = (e) => {
      // Sync Orders across tabs (demo mode)
      if (e.key === "np_orders" && e.newValue) {
        try {
          const newOrdersData = JSON.parse(e.newValue);
          setOrders(prevOrders => {
            // Detect brand new orders (not in previous list at all)
            const newItems = newOrdersData.filter(newO => 
              !prevOrders.some(prevO => 
                (newO.id && prevO.id && newO.id === prevO.id) || 
                (newO.orderCode && prevO.orderCode && newO.orderCode === prevO.orderCode)
              )
            );

            if (newItems.length > 0 && (user.role === "ADMIN" || user.role === "MANAGER" || user.role === "CASHIER")) {
              // Play 5-second loud alarm for admin/staff
              playNewOrderAlarm();
              
              const custName = newItems[0].customerName || "Customer";
              const id = "toast-" + Math.random().toString(36).substring(2, 9);
              setToasts(prevToasts => [...prevToasts, { 
                id, 
                message: `🔔 New order from ${custName}! ID: ${newItems[0].orderCode || newItems[0].id}`, 
                type: "info" 
              }]);
            }

            // Detect status changes on existing orders (admin updated status in another tab)
            if (user.role === "CUSTOMER") {
              newOrdersData.forEach(newO => {
                const prevO = prevOrders.find(p => 
                  (p.id && newO.id && p.id === newO.id) || 
                  (p.orderCode && newO.orderCode && p.orderCode === newO.orderCode)
                );
                if (prevO && prevO.status !== newO.status) {
                  const id = "toast-" + Math.random().toString(36).substring(2, 9);
                  const statusLabel = newO.status === "ACCEPTED" ? "Accepted ✅" : 
                                     newO.status === "PREPARING" ? "Being Prepared 🍳" :
                                     newO.status === "OUT_FOR_DELIVERY" ? "Out for Delivery 🛵" :
                                     newO.status === "DELIVERED" ? "Delivered 🎉" :
                                     newO.status === "CANCELLED" ? "Cancelled ❌" : newO.status;
                  setToasts(prevToasts => [...prevToasts, { 
                    id, 
                    message: `📦 Order ${newO.orderCode || newO.id} is now: ${statusLabel}`, 
                    type: newO.status === "CANCELLED" ? "error" : "success" 
                  }]);
                }
              });
            }

            return newOrdersData;
          });
        } catch (err) {
          console.error("Failed to parse synced orders", err);
        }
      }

      // Sync Reservations across tabs (demo mode)
      if (e.key === "np_reservations" && e.newValue) {
        try {
          const newResData = JSON.parse(e.newValue);
          setReservations(prevRes => {
            const newItems = newResData.filter(newR => 
              !prevRes.some(prevR => 
                (newR.id && prevR.id && newR.id === prevR.id) || 
                (newR.bookingCode && prevR.bookingCode && newR.bookingCode === prevR.bookingCode)
              )
            );

            if (newItems.length > 0 && (user.role === "ADMIN" || user.role === "MANAGER")) {
              const audio = new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg");
              audio.play().catch(err => console.log("Audio play failed", err));
              
              const id = "toast-" + Math.random().toString(36).substring(2, 9);
              setToasts(prevToasts => [...prevToasts, { 
                id, 
                message: `📅 New reservation received! (${newItems[0].bookingCode || newItems[0].id})`, 
                type: "info" 
              }]);
            }
            return newResData;
          });
        } catch (err) {
          console.error("Failed to parse synced reservations", err);
        }
      }

      // Sync User profile changes across tabs (such as role switching)
      if (e.key === "np_user" && e.newValue) {
        try {
          const newUser = JSON.parse(e.newValue);
          setUser(newUser);
        } catch (err) {
          console.error("Failed to parse synced user", err);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [isClient, user.role]);

  // --- Cart Operations ---
  const addToCart = (item, quantity = 1) => {
    const finalPrice = item.discount > 0 ? Math.round(item.price * (1 - item.discount / 100)) : item.price;
    const itemToAdd = { ...item, price: finalPrice };
    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemToAdd.id);
      if (existing) {
        return prev.map((i) => (i.id === itemToAdd.id ? { ...i, quantity: i.quantity + quantity } : i));
      }
      return [...prev, { ...itemToAdd, quantity }];
    });
  };

  const updateCartQuantity = (id, quantity) => {
    if (quantity <= 0) {
      // Quantity 0 ya negative hone par item remove ho jayega
      setCart((prev) => prev.filter((i) => i.id !== id));
    } else {
      setCart((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
    }
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // --- Coupon Codes Validation ---
  const applyCoupon = (code) => {
    const coupon = coupons.find((c) => c.code.toUpperCase() === code.toUpperCase() && c.active);
    if (!coupon) return { success: false, message: "Invalid or inactive coupon code" };
    
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    if (subtotal < coupon.minOrder) {
      return { success: false, message: `Minimum order amount of ₹${coupon.minOrder} required for this coupon` };
    }
    
    setAppliedCoupon(coupon);
    return { success: true, message: `Coupon applied! ₹${(subtotal * (coupon.discountPercent / 100)).toFixed(0)} saved.` };
  };

  // --- Customer Order Placement ---
  const placeOrder = (orderDetails) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discount = appliedCoupon ? subtotal * (appliedCoupon.discountPercent / 100) : 0;
    const taxes = subtotal * 0.05; // 5% GST
    const delivery = subtotal > 500 ? 0 : 40; // ₹500 se upar free delivery
    const total = subtotal - discount + taxes + delivery;

    // Loyalty points calculation: Har ₹10 kharch karne par 1 point milega!
    const pointsEarned = Math.floor(total / 10);

    const newOrder = {
      id: "ORD-" + Math.floor(100000 + Math.random() * 900000), // Local ID
      items: [...cart],
      subtotal,
      discount,
      taxes,
      delivery,
      total,
      customerName: user.name || "Guest Customer",
      address: orderDetails.address || user.address,
      phone: (() => {
        const p = orderDetails.phone || user.phone || "";
        const digits = p.replace(/[^\d]/g, "");
        return digits.length >= 10 ? digits.slice(-10) : digits;
      })(),
      paymentMethod: orderDetails.paymentMethod || "COD",
      paymentStatus: orderDetails.paymentMethod === "Razorpay" ? "PAID" : "PENDING",
      status: "NEW", // Naya order 'NEW' state me hoga
      createdAt: new Date().toISOString(),
      loyaltyPointsGained: pointsEarned
    };

    // Orders state stack me push kar rahe hain
    setOrders((prev) => [newOrder, ...prev]);
    // User account points update karein
    setUser((prev) => ({
      ...prev,
      loyaltyPoints: prev.loyaltyPoints + pointsEarned
    }));

    clearCart();

    // Agar backend active hai, toh REST server api par sync push karein
    if (backendActive) {
      const payload = { 
        ...newOrder, 
        orderCode: newOrder.id,
        items: newOrder.items.map(item => ({ ...item, menuItemId: item.id, id: null }))
      };
      delete payload.id; // Let backend generate Long ID
      fetch("http://localhost:8080/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
      .then(res => res.json())
      .then(savedOrder => {
         setOrders(prev => prev.map(o => o.id === newOrder.id ? savedOrder : o));
      })
      .catch(err => console.error("Error pushing order to backend", err));
    }

    return newOrder;
  };

  // --- Table Reservation Request Submission ---
  const makeReservation = (resDetails) => {
    const newRes = {
      id: "RES-" + Math.floor(10000 + Math.random() * 90000), // Local ID
      name: resDetails.name,
      email: resDetails.email,
      phone: (() => {
        const p = resDetails.phone || "";
        const digits = p.replace(/[^\d]/g, "");
        return digits.length >= 10 ? digits.slice(-10) : digits;
      })(),
      date: resDetails.date,
      time: resDetails.time,
      guests: resDetails.guests,
      status: "PENDING", // Initial state is 'PENDING', requiring Admin approval
      tableNumber: null,
      createdAt: new Date().toISOString()
    };

    setReservations((prev) => [newRes, ...prev]);

    if (backendActive) {
      const payload = { ...newRes, bookingCode: newRes.id };
      delete payload.id; // Let backend generate Long ID
      fetch("http://localhost:8080/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
      .then(res => res.json())
      .then(savedRes => {
         setReservations(prev => prev.map(r => r.id === newRes.id ? savedRes : r));
      })
      .catch(err => console.error("Error pushing reservation to backend", err));
    }

    return newRes;
  };

  // --- Add Review ---
  const addReview = (reviewData) => {
    const newReview = {
      id: reviews.length + 1,
      name: reviewData.name,
      rating: reviewData.rating,
      comment: reviewData.comment,
      approved: false, // Moderator control requires admin click to approve
      createdAt: new Date().toISOString().split("T")[0]
    };

    setReviews((prev) => [newReview, ...prev]);

    if (backendActive) {
      const payload = { ...newReview };
      delete payload.id; // Let backend generate Long ID
      fetch("http://localhost:8080/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
      .then(res => res.json())
      .then(savedReview => {
         setReviews(prev => prev.map(r => r.id === newReview.id ? savedReview : r));
      })
      .catch(err => console.error("Error pushing review to backend", err));
    }

    return newReview;
  };

  // --- Dark/Light Mode Theme Toggle ---
  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem("np_darkmode", next ? "true" : "false");
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  };

  // --- User Role Switcher helper ---
  // Iska use login flow aur admin authentication me privileges updates toggle karne ke liye kiya jata hai.
  const switchUserRole = (newRole) => {
    setUser((prev) => ({
      ...prev,
      role: newRole
    }));
  };

  // --- Real Login and Logout Flow handlers ---
  const loginUser = (userData) => {
    const normalizedUser = { ...userData };
    if (normalizedUser.phone) {
      const digits = normalizedUser.phone.replace(/[^\d]/g, "");
      normalizedUser.phone = digits.length >= 10 ? digits.slice(-10) : digits;
    }
    setUser(normalizedUser);
    if (isClient) {
      localStorage.setItem("np_user", JSON.stringify(normalizedUser));

      if (backendActive) {
        if (normalizedUser.role === "ADMIN" || normalizedUser.role === "MANAGER") {
          fetchAllAdminData();
        } else {
          fetchUserData(normalizedUser.phone);
        }
      } else {
        // Populating Profile Data for Demo: Inject mock orders & reservations for newly logged-in mobile users
        if (userData.role === "CUSTOMER" && orders.length === 0) {
          const mockPastOrders = [
            {
              id: "ORD-" + Math.floor(100000 + Math.random() * 900000),
              items: [{ id: 1, name: "Sattu Masala Dosa", price: 180, quantity: 2, category: "Breakfast" }],
              subtotal: 360, discount: 0, taxes: 18, delivery: 40, total: 418,
              status: "DELIVERED",
              createdAt: new Date(Date.now() - 86400000 * 5).toISOString() // 5 days ago
            },
            {
              id: "ORD-" + Math.floor(100000 + Math.random() * 900000),
              items: [{ id: 5, name: "Chettinad Chicken Litti", price: 320, quantity: 1, category: "Lunch" }],
              subtotal: 320, discount: 0, taxes: 16, delivery: 40, total: 376,
              status: "DELIVERED",
              createdAt: new Date(Date.now() - 86400000 * 2).toISOString() // 2 days ago
            }
          ];
          
          const mockReservation = [
            {
              id: "RES-" + Math.floor(10000 + Math.random() * 90000),
              name: userData.name || "Guest Customer",
              phone: userData.phone || "+91 9999999999",
              date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
              time: "19:30",
              guests: 4,
              status: "APPROVED",
              tableNumber: "T-04"
            }
          ];

          setOrders(mockPastOrders);
          localStorage.setItem("np_orders", JSON.stringify(mockPastOrders));
          
          setReservations(mockReservation);
          localStorage.setItem("np_reservations", JSON.stringify(mockReservation));
        }
      }
    }
  };

  const logoutUser = () => {
    const defaultUser = {
      name: "Guest User",
      email: "guest@example.com",
      phone: "",
      role: "CUSTOMER",
      loyaltyPoints: 0,
      address: ""
    };
    setUser(defaultUser);
    if (isClient) {
      localStorage.setItem("np_user", JSON.stringify(defaultUser));
      localStorage.removeItem("np_cart");
      localStorage.removeItem("np_orders");
      localStorage.removeItem("np_reservations");
      setCart([]);
      setOrders([]);
      setReservations([]);
      
      // Redirect to home page
      window.location.href = "/";
    }
  };

  // --- Administrative State Modifiers (with Backend + Cross-Tab Sync) ---
  const adminUpdateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) => {
      const updated = prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o));
      // Persist to localStorage for cross-tab sync (customer tab gets notified)
      localStorage.setItem("np_orders", JSON.stringify(updated));
      return updated;
    });

    // Sync with backend if available
    if (backendActive) {
      fetch(`http://localhost:8080/api/orders/${orderId}/status?status=${newStatus}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(3000)
      }).catch(err => console.warn("Failed to sync order status to backend", err));
    }
  };

  const adminUpdateReservationStatus = (resId, newStatus, tableNumber = null) => {
    setReservations((prev) => {
      const updated = prev.map((r) =>
        r.id === resId ? { ...r, status: newStatus, tableNumber: tableNumber || r.tableNumber } : r
      );
      localStorage.setItem("np_reservations", JSON.stringify(updated));
      return updated;
    });

    // Sync with backend
    if (backendActive) {
      const params = new URLSearchParams({ status: newStatus });
      if (tableNumber) params.append("tableNumber", tableNumber);
      fetch(`http://localhost:8080/api/reservations/${resId}/status?${params.toString()}`, {
        method: "PUT",
        signal: AbortSignal.timeout(3000)
      }).catch(err => console.warn("Failed to sync reservation status to backend", err));
    }
  };

  const adminApproveReview = (reviewId) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, approved: true } : r))
    );

    // Sync with backend
    if (backendActive) {
      fetch(`http://localhost:8080/api/reviews/${reviewId}/approve`, {
        method: "PUT",
        signal: AbortSignal.timeout(3000)
      }).catch(err => console.warn("Failed to sync review approval to backend", err));
    }
  };

  const adminRejectReview = (reviewId) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));

    // Sync with backend
    if (backendActive) {
      fetch(`http://localhost:8080/api/reviews/${reviewId}`, {
        method: "DELETE",
        signal: AbortSignal.timeout(3000)
      }).catch(err => console.warn("Failed to sync review deletion to backend", err));
    }
  };

  const adminAddMenuItem = (item) => {
    const tempId = "temp-" + Date.now();
    const newItem = { ...item, discount: item.discount || 0, id: tempId };
    setMenu((prev) => [...prev, newItem]);

    if (backendActive) {
      fetch("http://localhost:8080/api/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...item, discount: item.discount || 0 })
      })
      .then(res => {
        if (!res.ok) {
          throw new Error("Server returned status " + res.status);
        }
        return res.json();
      })
      .then(savedItem => {
        setMenu(prev => prev.map(i => i.id === tempId ? savedItem : i));
      })
      .catch(err => {
        console.error("Failed to add menu item to backend:", err);
        setMenu(prev => prev.filter(i => i.id !== tempId));
        toast.error("Failed to add menu item. Note: descriptions/images might be too long.");
      });
    }
  };

  const adminEditMenuItem = (id, updatedItem) => {
    const currentItem = menu.find(i => i.id === id);
    if (!currentItem) return;

    setMenu((prev) => prev.map((i) => (i.id === id ? { ...i, ...updatedItem } : i)));

    if (backendActive) {
      const payload = { ...currentItem, ...updatedItem };
      fetch(`http://localhost:8080/api/menu/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
      .then(res => {
        if (!res.ok) {
          throw new Error("Server returned status " + res.status);
        }
        return res.json();
      })
      .then(savedItem => {
        setMenu(prev => prev.map(i => i.id === id ? savedItem : i));
      })
      .catch(err => {
        console.error("Failed to edit menu item in backend:", err);
        setMenu(prev => prev.map(i => i.id === id ? currentItem : i));
        toast.error("Failed to save changes. Please try again.");
      });
    }
  };

  const adminDeleteMenuItem = (id) => {
    const deletedItem = menu.find(i => i.id === id);
    if (!deletedItem) return;

    setMenu((prev) => prev.filter((i) => i.id !== id));

    if (backendActive) {
      fetch(`http://localhost:8080/api/menu/${id}`, {
        method: "DELETE"
      })
      .then(res => {
        if (!res.ok) {
          throw new Error("Server returned status " + res.status);
        }
      })
      .catch(err => {
        console.error("Failed to delete menu item in backend:", err);
        setMenu(prev => [...prev, deletedItem]);
        toast.error("Failed to delete menu item. Try again.");
      });
    }
  };

  const adminAddCoupon = (newCoupon) => {
    const couponData = { ...newCoupon, active: true };
    setCoupons((prev) => [...prev, couponData]);

    if (backendActive) {
      fetch("http://localhost:8080/api/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(couponData)
      })
      .then(res => res.json())
      .then(savedCoupon => {
         setCoupons(prev => prev.map(c => c.code === newCoupon.code ? savedCoupon : c));
      })
      .catch(err => console.error("Error saving coupon to backend", err));
    }
  };

  // --- Toast Notifications Management ---
  const addToast = (message, type = "info") => {
    const id = "toast-" + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const toast = {
    success: (message) => addToast(message, "success"),
    error: (message) => addToast(message, "error"),
    info: (message) => addToast(message, "info"),
    warning: (message) => addToast(message, "warning")
  };

  // --- Profile Edit Action Handler ---
  const updateProfile = async (updatedData) => {
    const normalizedData = { ...updatedData };
    if (normalizedData.phone) {
      normalizedData.phone = normalizedData.phone.replace(/\s+/g, "");
    }
    // Optimistically update local state
    const newUserState = { ...user, ...normalizedData };
    setUser(newUserState);

    // Sync with backend if available
    try {
      const response = await fetch("http://localhost:8080/api/auth/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUserState),
        signal: AbortSignal.timeout(2000)
      });
      if (!response.ok) {
        console.warn("Failed to sync profile update with backend.");
      }
    } catch (err) {
      console.warn("Backend offline. Profile update saved locally.");
    }
  };

  return (
    <AppContext.Provider
      value={{
        menu,
        cart,
        orders,
        reservations,
        reviews,
        sliders,
        setSliders,
        coupons,
        appliedCoupon,
        user,
        isLoggedIn,
        isDarkMode,
        backendActive,
        isClient,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        placeOrder,
        makeReservation,
        addReview,
        toggleDarkMode,
        switchUserRole,
        loginUser,
        logoutUser,
        checkBackend,
        
        // Admin commands
        adminUpdateOrderStatus,
        adminUpdateReservationStatus,
        adminApproveReview,
        adminRejectReview,
        adminAddMenuItem,
        adminEditMenuItem,
        adminDeleteMenuItem,
        adminAddCoupon,
        toasts,
        removeToast,
        toast,
        updateProfile
      }}
    >
      {children}
      <ToastContainer />
    </AppContext.Provider>
  );
}

// Hook abstraction for component consumption
export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
