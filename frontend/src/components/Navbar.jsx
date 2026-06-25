/* 
  Namaskaram Patna - Header & Navbar Component (React SPA Version)
  
  Yeh header component page navigation (Menu, Reservation, Gallery, Reviews, Contact) ko handle karta hai.
  Isme:
  - Cart counter state context se linked hai jo direct bubble count dikhata hai.
  - isme isLinkActive routing logic react-router-dom hooks use kar ke check karta hai.
*/

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { ShoppingBag, Moon, Sun, User, Menu, X, ShieldAlert, PhoneCall, LogOut } from "lucide-react";

export default function Navbar() {
  // Global context parameters ko fetch kar rahe hain
  const { cart, user, isDarkMode, toggleDarkMode, switchUserRole, logoutUser, backendActive, toast } = useApp();
  
  // Mobile drawer open status manage karne ka local state
  const [isOpen, setIsOpen] = useState(false);
  // Scroll hone par header padding and background blur change karne ka state
  const [isScrolled, setIsScrolled] = useState(false);
  
  // react-router-dom hook to get the active URL path
  const location = useLocation();
  const pathname = location.pathname;
  const isAdminRoute = pathname.startsWith('/admin');

  // Window scroll event listener to dynamically styling the navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cart total count calculate kar rahe hain (ex: 2 dosas + 1 litti = 3 items)
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Standard Customer navigation links
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "Reservation", href: "/reservation" },
    { name: "Gallery", href: "/gallery" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" }
  ];

  // Admin and Staff navigation links (Hidden by default unless switched to ADMIN/MANAGER role)
  const adminLinks = [
    { name: "Admin Dashboard", href: "/admin/dashboard" },
    { name: "Orders Admin", href: "/admin/orders" },
    { name: "Menu Admin", href: "/admin/menu" },
    { name: "Reservations Admin", href: "/admin/reservations" }
  ];

  // Logic to determine if a route is currently active/rendered
  const isLinkActive = (href) => pathname === href;

  return (
    <header className="sticky top-0 z-50 w-full flex flex-col font-sans">
      {/* 
        Main Header Bar:
        Isme logo, menu links, dark mode toggle, cart bubble aur call-to-action button hain.
      */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "glass shadow-md py-3"
            : "bg-cream-100/90 dark:bg-neutral-950/90 border-b border-cream-200 dark:border-neutral-800 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo Frame: Bihar-South Indian branding confluence */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-maroon-600 to-terracotta-500 text-white font-serif text-xl font-bold shadow-md">
              NP
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-gold-400 border-2 border-white dark:border-neutral-950 animate-pulse"></span>
            </span>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg md:text-xl leading-none text-maroon-700 dark:text-gold-400 group-hover:text-terracotta-600 transition-colors">
                Namaskaram Patna
              </span>
              <span className="text-[10px] tracking-widest uppercase font-sans text-neutral-500 dark:text-neutral-400 leading-none mt-1">
                Bihari & South Indian Fusion
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Link Items (Visible only on big screens) */}
          <nav className="hidden lg:flex items-center gap-6">
            {!isAdminRoute && navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`font-medium text-sm transition hover:text-terracotta-600 relative py-1 ${
                  isLinkActive(link.href)
                    ? "text-maroon-600 dark:text-gold-400 font-bold"
                    : "text-neutral-700 dark:text-neutral-300"
                }`}
              >
                {link.name}
                {isLinkActive(link.href) && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-terracotta-500 rounded" />
                )}
              </Link>
            ))}

            {/* Admin link section - tab open only when logged in role permits */}
            {(user.role === "ADMIN" || user.role === "MANAGER") && (
              <div className="border-l border-cream-300 dark:border-neutral-800 pl-4 flex items-center gap-4">
                <span className="text-xs uppercase bg-maroon-100 dark:bg-maroon-900/60 text-maroon-700 dark:text-gold-300 px-1.5 py-0.5 rounded font-bold">Admin Panel</span>
                {adminLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`font-semibold text-xs transition hover:text-terracotta-600 ${
                      isLinkActive(link.href)
                        ? "text-maroon-600 dark:text-gold-400"
                        : "text-neutral-600 dark:text-neutral-400"
                    }`}
                  >
                    {link.name.split(" ")[0]}
                  </Link>
                ))}
              </div>
            )}
          </nav>

          {/* Action triggers (Right Side of Navbar) */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Dark Mode toggle trigger */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-cream-200 dark:hover:bg-neutral-900 transition-colors text-neutral-700 dark:text-neutral-300 cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Cart Icon with bubble item quantity count */}
            {!isAdminRoute && (
              <Link
                to="/cart"
                className="p-2 rounded-full hover:bg-cream-200 dark:hover:bg-neutral-900 transition-colors text-neutral-700 dark:text-neutral-300 relative flex items-center justify-center cursor-pointer"
                aria-label="View Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-terracotta-600 text-white font-sans text-2xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow animate-bounce">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            {/* Profile dashboard / Login / Logout dynamic action */}
            {user.name && user.name !== "Guest User" ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/profile"
                  className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full border border-cream-300 dark:border-neutral-800 text-sm font-medium hover:bg-cream-200 dark:hover:bg-neutral-900 transition animate-in fade-in"
                >
                  <User className="w-4 h-4 text-maroon-600 dark:text-gold-400" />
                  <span className="truncate max-w-[80px] text-neutral-700 dark:text-neutral-300">{user.name.split(" ")[0]}</span>
                </Link>
                <button
                  onClick={() => {
                    logoutUser();
                    toast.success("Logged out successfully.");
                  }}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-900/30 text-red-600 text-xs font-bold transition cursor-pointer"
                  title="Log Out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:flex items-center gap-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-terracotta-600 to-maroon-600 text-white text-xs font-bold hover:shadow transition"
              >
                Log In
              </Link>
            )}

            {/* Phone quick call CTA */}
            {!isAdminRoute && (
              <a
                href="tel:+919876543210"
                className="hidden md:flex items-center gap-1.5 bg-gradient-to-r from-terracotta-600 to-maroon-600 hover:from-terracotta-700 hover:to-maroon-700 text-white text-xs font-bold px-4 py-2 rounded-full shadow-md transition transform hover:scale-105"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                Call Now
              </a>
            )}

            {/* Mobile Hamburger menu triggers */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-cream-200 dark:hover:bg-neutral-900 text-neutral-700 dark:text-neutral-300 cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation panel (Visible on clicking hamburger menu) */}
      {isOpen && (
        <div className="lg:hidden w-full bg-cream-50 dark:bg-neutral-950 border-b border-cream-200 dark:border-neutral-900 px-4 py-4 space-y-3 shadow-lg absolute top-[100%] left-0 z-40 transition-all duration-305">
          <div className="flex flex-col gap-2">
            {!isAdminRoute && navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition ${
                  isLinkActive(link.href)
                    ? "bg-maroon-50 dark:bg-maroon-900/20 text-maroon-700 dark:text-gold-400 font-bold"
                    : "text-neutral-700 dark:text-neutral-300 hover:bg-cream-200 dark:hover:bg-neutral-900"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {user.name && user.name !== "Guest User" ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setIsOpen(false)}
                  className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 ${
                    isLinkActive("/profile")
                      ? "bg-maroon-50 dark:bg-maroon-900/20 text-maroon-700 dark:text-gold-400 font-bold"
                      : "text-neutral-700 dark:text-neutral-300 hover:bg-cream-200 dark:hover:bg-neutral-900"
                  }`}
                >
                  <User className="w-4 h-4" />
                  My Profile & Tracking ({user.name.split(" ")[0]})
                </Link>
                <button
                  onClick={() => {
                    logoutUser();
                    setIsOpen(false);
                    toast.success("Logged out successfully.");
                  }}
                  className="px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 text-left w-full cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Log Out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="px-3 py-2 rounded-md text-sm font-bold flex items-center gap-2 text-terracotta-600 hover:bg-cream-200 dark:hover:bg-neutral-900"
              >
                <User className="w-4 h-4" />
                Staff / Customer Log In
              </Link>
            )}

            {/* Mobile Admin links toggling */}
            {(user.role === "ADMIN" || user.role === "MANAGER") && (
              <div className="border-t border-cream-200 dark:border-neutral-900 pt-2 mt-1 space-y-1">
                <div className="px-3 py-1 text-2xs uppercase tracking-wider text-neutral-400 dark:text-neutral-500 font-bold">Admin Management</div>
                {adminLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-3 py-2 rounded-md text-sm font-medium block transition ${
                      isLinkActive(link.href)
                        ? "bg-gold-50 dark:bg-gold-900/10 text-gold-700 dark:text-gold-400 font-bold"
                        : "text-neutral-600 dark:text-neutral-400 hover:bg-cream-200 dark:hover:bg-neutral-900"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
