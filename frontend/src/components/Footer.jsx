/* 
  Namaskaram Patna - Footer Component (React SPA Version)
  
  Yeh footer website ke end sections me use hota hai, isme:
  - Madhubani motifs border styling add kiya gaya hai.
  - Restaurant timing schedules aur addresses parameter display hote hain.
  - Links react-router-dom's Link component use karte hain standard routing ke liye.
*/

import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Globe, Share2, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 mt-auto border-t border-gold-900/30 font-sans">
      {/* Decorative Madhubani color line separator */}
      <div className="madhubani-border"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12 text-xs">
          
          {/* Brand Introduction & Social Handles */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-maroon-600 to-terracotta-500 text-white font-serif text-lg font-bold shadow">
                NP
              </span>
              <span className="font-serif font-bold text-lg text-cream-100 tracking-wide">
                Namaskaram Patna
              </span>
            </div>
            <p className="text-2xs text-neutral-500 leading-relaxed">
              Where the rich, rustic culinary heritage of Patliputra meets the aromatic, traditional spices of the Deccan plateau. We serve high-protein, innovative fusion foods with true Indian hospitality.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-gold-500 transition text-neutral-500"><Globe className="w-4 h-4" /></a>
              <a href="#" className="hover:text-gold-500 transition text-neutral-500"><Share2 className="w-4 h-4" /></a>
              <a href="#" className="hover:text-gold-500 transition text-neutral-500"><Heart className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Quick Routing Links (React Router Navigation) */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-500 mb-4 font-serif">Quick Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/menu" className="hover:text-white transition">Explore Fusion Menu</Link>
              </li>
              <li>
                <Link to="/reservation" className="hover:text-white transition">Reserve a Table</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition">Photo Gallery</Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-white transition">Customer Feedbacks</Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-white transition">Order Tracking & History</Link>
              </li>
              <li className="pt-1.5 border-t border-neutral-900 mt-1">
                <Link to="/login" className="hover:text-gold-500 transition text-[10px] uppercase font-bold tracking-wider text-neutral-500">Staff Portal</Link>
              </li>
            </ul>
          </div>

          {/* Timing schedules logs */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-500 mb-4 font-serif">Opening Hours</h3>
            <ul className="space-y-2 text-neutral-500">
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-terracotta-500 shrink-0" />
                <div>
                  <p className="text-neutral-400 font-semibold">Breakfast Hours</p>
                  <p>7:00 AM - 11:30 AM</p>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-terracotta-500 shrink-0" />
                <div>
                  <p className="text-neutral-400 font-semibold">Lunch & Dinner</p>
                  <p>12:00 PM - 11:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact options */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-500 mb-4 font-serif">Get in Touch</h3>
            <ul className="space-y-3 text-neutral-500">
              <li className="flex gap-2">
                <MapPin className="w-4 h-4 text-terracotta-500 shrink-0" />
                <span>Opposite Maurya Lok, Boring Road, Patna, Bihar - 800001</span>
              </li>
              <li className="flex gap-2">
                <Phone className="w-4 h-4 text-terracotta-500 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex gap-2">
                <Mail className="w-4 h-4 text-terracotta-500 shrink-0" />
                <span>dine@namaskarampatna.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal and copy notices */}
        <div className="border-t border-neutral-900 mt-10 pt-6 text-center text-2xs text-neutral-600 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Namaskaram Patna. All Rights Reserved. Crafted with love.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
