/* 
  Namaskaram Patna - Staff & Admin Login Page (React SPA Version)
  
  Yeh login page admins, managers aur cashiers ko secure access pradan karta hai.
  Isme:
  - Input fields for Username and Password.
  - Verification: Agar user admin/staff password (Sahil9090) enter karta hai, toh use Admin privilege update hoti hai.
  - Redirects user to Admin Dashboard on successful login.
*/

import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import { useApp } from "../context/AppContext";
import { Lock, Mail, Loader2, ShieldCheck, Smartphone, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoginPage() {
  const { loginUser, switchUserRole, user, toast } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get("redirect") || null;

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  
  // Mobile OTP States
  const [loginMethod, setLoginMethod] = useState("mobile"); // Default to 'mobile'
  const [mobile, setMobile] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState("");

  const handleMobileSubmit = (e) => {
    e.preventDefault();
    if (mobile.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    setIsLoggingIn(true);
    // Simulate sending OTP
    setTimeout(() => {
      setIsLoggingIn(false);
      setOtpSent(true);
      toast.info(`OTP sent to ${mobile}. Use 123456 to verify.`);
    }, 1000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoggingIn(true);

    try {
      // 1. Try real database authentication via Spring Boot backend
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
        signal: AbortSignal.timeout(2000) // 2-second timeout for fallback trigger
      });

      if (response.ok) {
        const loggedInUser = await response.json();
        loginUser(loggedInUser);
        setIsLoggingIn(false);

        if (loggedInUser.role === "ADMIN" || loggedInUser.role === "MANAGER") {
          toast.success(`Access Granted! Welcome ${loggedInUser.name} (${loggedInUser.role}).`);
          navigate("/admin/dashboard");
        } else if (loggedInUser.role === "CASHIER") {
          toast.success(`Staff Access Granted! Welcome ${loggedInUser.name} (Cashier).`);
          navigate("/admin/orders");
        } else {
          toast.success(`Logged in successfully as ${loggedInUser.name}.`);
          navigate(redirectTo || "/profile");
        }
        return;
      } else {
        // Show validation error message from REST API controller
        const errMsg = await response.text();
        setError(errMsg || "Invalid credentials. Please verify username and password.");
        setIsLoggingIn(false);
        return;
      }
    } catch (netErr) {
      console.warn("Backend auth offline. Using local simulation fallback.", netErr);
      
      // 2. Demo fallback: Local authentication simulation (runs offline seamlessly)
      setTimeout(() => {
        if (password === "Sahil9090" || username.toLowerCase() === "admin") {
          const simulatedUser = {
            name: "Aarav Sharma (Demo)",
            email: "admin@namaskarampatna.com",
            phone: "+91 98765 43210",
            role: "ADMIN",
            loyaltyPoints: 240,
            address: "Maurya Lok, Patna, Bihar"
          };
          loginUser(simulatedUser);
          setIsLoggingIn(false);
          toast.success("Admin Access Granted (Demo Mode)! Redirecting to Dashboard.");
          navigate("/admin/dashboard");
        } 
        else if (password === "manager") {
          const simulatedUser = {
            name: "Suresh Pillai (Demo)",
            email: "suresh@namaskarampatna.com",
            phone: "+91 98765 43211",
            role: "MANAGER",
            loyaltyPoints: 120,
            address: "Boring Road, Patna, Bihar"
          };
          loginUser(simulatedUser);
          setIsLoggingIn(false);
          toast.success("Manager Access Granted (Demo Mode)! Redirecting to Dashboard.");
          navigate("/admin/dashboard");
        }
        else if (password === "cashier") {
          const simulatedUser = {
            name: "Ram Chandra (Demo)",
            email: "ram@namaskarampatna.com",
            phone: "+91 98765 43212",
            role: "CASHIER",
            loyaltyPoints: 50,
            address: "Kankarbagh, Patna, Bihar"
          };
          loginUser(simulatedUser);
          setIsLoggingIn(false);
          toast.success("Cashier Access Granted (Demo Mode)! Redirecting to Orders.");
          navigate("/admin/orders");
        }
        else {
          const simulatedUser = {
            name: username || "Guest Customer",
            email: username.includes("@") ? username : "customer@example.com",
            phone: "+91 90909 09090",
            role: "CUSTOMER",
            loyaltyPoints: 80,
            address: "Bailey Road, Patna, Bihar"
          };
          loginUser(simulatedUser);
          setIsLoggingIn(false);
          toast.success("Logged in successfully (Demo Mode) as Customer.");
          navigate(redirectTo || "/profile");
        }
      }, 1000);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp !== "123456") {
      setError("Invalid OTP. Please enter 123456.");
      return;
    }
    setError("");
    setIsLoggingIn(true);
    
    try {
      // 1. Try real database authentication for Mobile OTP
      const response = await fetch("http://localhost:8080/api/auth/mobile-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "+91 " + mobile }),
        signal: AbortSignal.timeout(2000)
      });

      if (response.ok) {
        const loggedInUser = await response.json();
        loginUser(loggedInUser);
        setIsLoggingIn(false);
        toast.success("Verified successfully! Redirecting...");
        navigate(redirectTo || "/profile");
        return;
      } else {
        const errMsg = await response.text();
        setError(errMsg || "Verification failed.");
        setIsLoggingIn(false);
        return;
      }
    } catch (netErr) {
      console.warn("Backend auth offline. Using local simulation fallback for Mobile.", netErr);
      // Simulate successful OTP verification
      setTimeout(() => {
        const simulatedUser = {
          name: "Guest Customer",
          email: "",
          phone: "+91 " + mobile,
          role: "CUSTOMER",
          loyaltyPoints: 150,
          address: "" // Address empty as requested
        };
        loginUser(simulatedUser);
        setIsLoggingIn(false);
        toast.success("Verified successfully (Demo Mode)! Redirecting...");
        navigate(redirectTo || "/profile");
      }, 1000);
    }
  };

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 dark:bg-neutral-950 pb-16 lg:pb-0 font-sans">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-6 my-10 overflow-hidden">
        <motion.div variants={fadeIn} initial="hidden" animate="show" className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 p-8 rounded-3xl shadow-xl w-full max-w-md space-y-6 text-xs">
          
          <div className="text-center space-y-2">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-maroon-600 to-terracotta-500 text-white font-serif text-xl font-bold shadow-md mx-auto">
              NP
            </span>
            <h2 className="text-xl font-serif font-bold text-neutral-800 dark:text-white">Namaskaram Patna Portal</h2>
            <p className="text-neutral-400">Enter credentials to access customer account or staff panels.</p>
          </div>

          {/* Show redirect context banner when coming from cart/checkout */}
          {redirectTo && (
            <div className="bg-gold-50 dark:bg-gold-950/20 border border-gold-400/30 p-3 rounded-xl text-center text-xs">
              <p className="text-gold-700 dark:text-gold-400 font-bold">🛒 Login required to place your order</p>
              <p className="text-neutral-500 text-[10px] mt-0.5">Please login with your mobile number to continue checkout.</p>
            </div>
          )}

          {error && (
            <p className="text-red-500 font-bold bg-red-50 dark:bg-red-900/20 p-2.5 rounded-lg text-center">
              {error}
            </p>
          )}

          {/* Login Method Tabs */}
          <div className="flex bg-cream-50 dark:bg-neutral-950 p-1 rounded-xl">
            <button
              onClick={() => { setLoginMethod("mobile"); setError(""); }}
              className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all ${loginMethod === "mobile" ? "bg-white dark:bg-neutral-800 shadow text-neutral-800 dark:text-white" : "text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"}`}
            >
              Mobile OTP
            </button>
            <button
              onClick={() => { setLoginMethod("email"); setError(""); setOtpSent(false); }}
              className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all ${loginMethod === "email" ? "bg-white dark:bg-neutral-800 shadow text-neutral-800 dark:text-white" : "text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"}`}
            >
              Email / Staff
            </button>
          </div>

          <AnimatePresence mode="wait">
            {loginMethod === "email" ? (
              <motion.form key="email-form" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Email / Username</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-neutral-400 absolute top-2.5 left-3" />
                    <input
                      type="text"
                      required
                      placeholder="E.g., admin@example.com"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-xl py-2 pl-9 pr-4 focus:outline-none focus:border-terracotta-500 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-neutral-400 absolute top-2.5 left-3" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-xl py-2 pl-9 pr-4 focus:outline-none focus:border-terracotta-500 dark:text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className="w-full bg-gradient-to-r from-terracotta-600 to-maroon-600 hover:from-terracotta-700 hover:to-maroon-700 text-white font-bold py-3 rounded-xl transition shadow flex items-center justify-center gap-1.5 cursor-pointer text-xs font-serif"
                >
                  {isLoggingIn ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Verifying...
                    </>
                  ) : (
                    "Log In"
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div key="mobile-form" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                {!otpSent ? (
                  <form onSubmit={handleMobileSubmit} className="space-y-4">
                    <div>
                      <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Mobile Number</label>
                      <div className="relative">
                        <span className="absolute top-2.5 left-3 text-neutral-400 font-bold">+91</span>
                        <input
                          type="tel"
                          required
                          maxLength="10"
                          placeholder="Enter 10 digit number"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                          className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-xl py-2 pl-12 pr-4 focus:outline-none focus:border-terracotta-500 dark:text-white tracking-wide"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={isLoggingIn || mobile.length !== 10}
                      className="w-full bg-gradient-to-r from-terracotta-600 to-maroon-600 hover:from-terracotta-700 hover:to-maroon-700 text-white font-bold py-3 rounded-xl transition shadow flex items-center justify-center gap-1.5 cursor-pointer text-xs font-serif disabled:opacity-50"
                    >
                      {isLoggingIn ? <Loader2 className="w-4 h-4 animate-spin" /> : <Smartphone className="w-4 h-4" />}
                      Send OTP
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-4">
                    <div className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-[10px] p-2 rounded-lg flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4" /> OTP sent to +91 {mobile}
                    </div>
                    <div>
                      <label className="block text-neutral-600 dark:text-neutral-400 font-bold mb-1">Enter OTP (Demo: 123456)</label>
                      <input
                        type="text"
                        required
                        maxLength="6"
                        placeholder="••••••"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-xl py-3 px-4 text-center text-xl tracking-[0.5em] font-mono focus:outline-none focus:border-terracotta-500 dark:text-white"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isLoggingIn || otp.length !== 6}
                      className="w-full bg-gradient-to-r from-terracotta-600 to-maroon-600 hover:from-terracotta-700 hover:to-maroon-700 text-white font-bold py-3 rounded-xl transition shadow flex items-center justify-center gap-1.5 cursor-pointer text-xs font-serif disabled:opacity-50"
                    >
                      {isLoggingIn ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify & Sign In"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setOtpSent(false)}
                      className="w-full text-neutral-500 hover:text-terracotta-600 font-bold text-xs py-2 transition"
                    >
                      Change Mobile Number
                    </button>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="border-t border-cream-100 dark:border-neutral-800 pt-4 text-center">
            <p className="text-[10px] text-neutral-400">
              💡 <strong>Staff Hint:</strong> Log in as Admin using password <strong className="text-maroon-700 dark:text-gold-400 font-mono">Sahil9090</strong> to access Dashboard operations!
            </p>
          </div>

        </motion.div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
