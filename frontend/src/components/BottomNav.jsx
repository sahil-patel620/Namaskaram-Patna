/* 
  Namaskaram Patna - Mobile Bottom Navigation Component (React SPA Version)
  
  Yeh navigation strip mobile screens (lg:hidden) par display hoti hai. Isme:
  - Phone call (`tel:`) aur WhatsApp simulation direct anchors.
  - Cart state dynamic icon indicator bubble.
  - Links react-router-dom use karte hain.
*/

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Home, UtensilsCrossed, Calendar, Phone, MessageSquare, ShoppingCart } from "lucide-react";

export default function BottomNav() {
  const { cart } = useApp();
  
  // react-router-dom location hook to get path comparisons
  const location = useLocation();
  const pathname = location.pathname;

  // Cart size sum accumulator
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Tab configurations
  const navs = [
    { name: "Home", icon: Home, href: "/" },
    { name: "Menu", icon: UtensilsCrossed, href: "/menu" },
    { name: "Reserve", icon: Calendar, href: "/reservation" },
    { name: "Cart", icon: ShoppingCart, href: "/cart", badge: cartCount }
  ];

  const isLinkActive = (href) => pathname === href;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 z-40 w-full bg-cream-50/95 dark:bg-neutral-900/95 backdrop-blur border-t border-cream-300 dark:border-neutral-800 shadow-2xl py-1 px-2 pb-safe font-sans">
      <div className="flex justify-around items-center">
        
        {/* Navigation hotkeys mappings */}
        {navs.map((nav) => {
          const Icon = nav.icon;
          const active = isLinkActive(nav.href);
          return (
            <Link
              key={nav.name}
              to={nav.href}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition cursor-pointer ${
                active
                  ? "text-maroon-700 dark:text-gold-400 font-bold"
                  : "text-neutral-500 dark:text-neutral-400"
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {nav.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-terracotta-600 text-white font-sans text-3xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {nav.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1">{nav.name}</span>
            </Link>
          );
        })}

        {/* WhatsApp simulation direct anchor link */}
        <a
          href="https://wa.me/919876543210?text=Namaskaram!%20I%20would%2520like%20to%20order%20food%20from%20Namaskaram%20Patna."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 px-3 rounded-xl text-green-600 hover:text-green-700 transition"
        >
          <MessageSquare className="w-5 h-5 fill-green-600/10" />
          <span className="text-[10px] mt-1">WhatsApp</span>
        </a>

        {/* Call simulation trigger */}
        <a
          href="tel:+919876543210"
          className="flex flex-col items-center justify-center py-1.5 px-3 rounded-xl text-terracotta-600 hover:text-terracotta-700 transition"
        >
          <Phone className="w-5 h-5" />
          <span className="text-[10px] mt-1">Call</span>
        </a>

      </div>
    </div>
  );
}
