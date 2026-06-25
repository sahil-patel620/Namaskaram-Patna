/* 
  Namaskaram Patna - Admin Menu CRUD Manager (React SPA Version)
  
  Yeh page owners ke liye active menu items manage karne ke liye hai, jisme:
  - Security check (Manager ya Admin limits).
  - Food Catalog Table: Columns for Name, Category, Price, Veg/Non-Veg.
  - Price Editor: Inline numeric inputs to instantly update values.
  - Add Item Modal Form: Modal containing inputs to register a new dish.
  - Delete Item Trigger: Removes item from global lists.
*/

import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BottomNav from "../../components/BottomNav";
import { useApp } from "../../context/AppContext";
import { ShieldAlert, Trash2, X, PlusCircle, Edit } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminMenu() {
  const { user, menu, adminAddMenuItem, adminEditMenuItem, adminDeleteMenuItem, toast } = useApp();
  
  // Add new food item modal open trigger
  const [showAddModal, setShowAddModal] = useState(false);

  // New Food modal form fields local states
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Breakfast");
  const [description, setDescription] = useState("");
  const [veg, setVeg] = useState(true);
  const [image, setImage] = useState("");
  const [discount, setDiscount] = useState("0");

  // Edit food item modal states
  const [showEditModal, setShowEditModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editCategory, setEditCategory] = useState("Breakfast");
  const [editDescription, setEditDescription] = useState("");
  const [editVeg, setEditVeg] = useState(true);
  const [editImage, setEditImage] = useState("");
  const [editDiscount, setEditDiscount] = useState("0");

  const handleEditClick = (item) => {
    setEditId(item.id);
    setEditName(item.name);
    setEditPrice(item.price);
    setEditCategory(item.category);
    setEditDescription(item.description);
    setEditVeg(item.veg);
    setEditImage(item.image || "");
    setEditDiscount(item.discount !== undefined ? String(item.discount) : "0");
    setShowEditModal(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editName || !editPrice || !editDescription) return;

    adminEditMenuItem(editId, {
      name: editName,
      price: Number(editPrice),
      category: editCategory,
      description: editDescription,
      veg: editVeg,
      image: editImage || "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=80",
      discount: Number(editDiscount) || 0
    });

    setShowEditModal(false);
    toast.success("Food item details updated successfully!");
  };

  // Security role validation checks
  if (user.role !== "ADMIN" && user.role !== "MANAGER") {
    return (
      <div className="min-h-screen flex flex-col bg-cream-50 dark:bg-neutral-950 font-sans">
        <Navbar />
        <main className="max-w-md mx-auto px-4 py-20 flex-1 flex flex-col items-center justify-center text-center text-xs">
          <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-950/20 text-red-600 flex items-center justify-center mb-4">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="font-serif font-bold text-lg text-neutral-800 dark:text-white">Admin Access Restricted</h2>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
            Your current role is <strong className="text-maroon-700 dark:text-gold-400 uppercase">{user.role}</strong>. Only administrators and managers can write to the menu logs.
          </p>
          <div className="bg-gold-50 dark:bg-gold-950/20 border border-gold-400/30 p-3 rounded-xl mt-6 text-2xs leading-relaxed text-neutral-500 max-w-xs">
            💡 <strong>Staff Portal:</strong> Log in as Admin at the <Link to="/login" className="underline font-bold text-maroon-700 dark:text-gold-400">Login Page</Link> using password <strong className="font-mono">Sahil9090</strong> to unlock access.
          </div>
        </main>
        <Footer />
        <BottomNav />
      </div>
    );
  }

  // New item submit validation check
  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !description) return;

    // Call context menu builder
    adminAddMenuItem({
      name,
      price: Number(price),
      category,
      description,
      veg,
      image: image || "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=80",
      rating: 5.0,
      discount: Number(discount) || 0
    });

    // Reset modals forms parameters
    setName("");
    setPrice("");
    setCategory("Breakfast");
    setDescription("");
    setVeg(true);
    setImage("");
    setDiscount("0");
    setShowAddModal(false);
    toast.success("Food item successfully added to menu registry!");
  };

  // Inline pricing change trigger
  const handlePriceChange = (id, newPrice) => {
    if (isNaN(newPrice) || newPrice <= 0) return;
    adminEditMenuItem(id, { price: Number(newPrice) });
  };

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

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 dark:bg-neutral-950 pb-16 lg:pb-0 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6 overflow-hidden">
        
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap justify-between items-center gap-4 border-b border-cream-200 dark:border-neutral-800 pb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-neutral-800 dark:text-white">Menu Board Management</h1>
            <p className="text-2xs text-neutral-400 mt-1">Add, edit pricing, or toggle availability of fusion items.</p>
          </div>
          
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-maroon-700 hover:bg-maroon-800 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow flex items-center gap-1.5 transition transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <PlusCircle className="w-4.5 h-4.5" /> Add Food Item
          </button>
        </motion.div>

        {/* Menu Items lists table layout */}
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-cream-100/50 dark:bg-neutral-950 border-b border-cream-200 dark:border-neutral-800 text-neutral-500 font-bold">
                  <th className="p-4">Item Details</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Veg/Non-Veg</th>
                  <th className="p-4">Price (₹)</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100 dark:divide-neutral-800 text-xs">
                <AnimatePresence>
                {menu.map((item) => (
                  <motion.tr variants={scaleIn} layout initial="hidden" animate="show" exit={{ opacity: 0, scale: 0.9 }} key={item.id} className="hover:bg-cream-50/30 dark:hover:bg-neutral-800/20 transition-colors">
                    
                    <td className="p-4 flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 rounded-lg object-cover border border-cream-200 dark:border-neutral-700 shrink-0"
                      />
                      <div>
                        <p className="font-bold text-neutral-800 dark:text-white">{item.name}</p>
                        <p className="text-[10px] text-neutral-400 line-clamp-1 max-w-[250px]">{item.description}</p>
                      </div>
                    </td>

                    <td className="p-4 font-medium text-neutral-500">{item.category}</td>

                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold text-white shadow-sm ${
                        item.veg ? "bg-green-600" : "bg-red-600"
                      }`}>
                        {item.veg ? "Veg" : "Non-Veg"}
                      </span>
                    </td>

                    <td className="p-4">
                      <input
                        type="number"
                        value={item.price}
                        onChange={(e) => handlePriceChange(item.id, e.target.value)}
                        className="w-16 bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded px-2 py-1 focus:outline-none focus:border-terracotta-500 font-mono font-bold dark:text-white"
                      />
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => handleEditClick(item)}
                          className="text-maroon-700 dark:text-gold-400 hover:bg-cream-100 dark:hover:bg-neutral-800 p-2 rounded-lg transition cursor-pointer"
                          title="Edit Item"
                        >
                          <Edit className="w-4.5 h-4.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to remove ${item.name} from the active menu?`)) {
                              adminDeleteMenuItem(item.id);
                            }
                          }}
                          className="text-red-600 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 p-2 rounded-lg transition cursor-pointer"
                          title="Delete Item"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    </td>

                  </motion.tr>
                ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* 
          Add Food Item Modal:
          Visible only on clicking "Add Food Item"
        */}
        <AnimatePresence>
        {showAddModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white dark:bg-neutral-900 border border-gold-600/30 rounded-2xl w-[450px] overflow-hidden shadow-2xl text-neutral-800 dark:text-cream-100 text-xs">
              <div className="bg-gradient-to-r from-maroon-800 to-maroon-900 text-white p-4 flex justify-between items-center">
                <h4 className="font-serif font-bold text-sm text-gold-300">Add New Food Item</h4>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-neutral-300 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddSubmit} className="p-5 space-y-4">
                <div>
                  <label className="block text-neutral-500 font-bold mb-1">Food Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g., Gunpowder Litti"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-500 font-bold mb-1">Pricing (₹) *</label>
                    <input
                      type="number"
                      required
                      placeholder="250"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-500 font-bold mb-1">Discount (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="0"
                      value={discount}
                      onChange={(e) => setDiscount(e.target.value)}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-500 font-bold mb-1">Category *</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white font-medium"
                    >
                      {["Breakfast", "Lunch", "Dinner", "Beverages", "Desserts"].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-neutral-500 font-bold mb-1">Diet Classification *</label>
                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setVeg(true)}
                        className={`flex-1 py-1.5 px-3 rounded-lg font-bold border cursor-pointer transition ${
                          veg
                            ? "bg-green-600 border-transparent text-white shadow-sm"
                            : "border-cream-300 dark:border-neutral-800 text-neutral-500"
                        }`}
                      >
                        Veg
                      </button>
                      <button
                        type="button"
                        onClick={() => setVeg(false)}
                        className={`flex-1 py-1.5 px-3 rounded-lg font-bold border cursor-pointer transition ${
                          !veg
                            ? "bg-red-600 border-transparent text-white shadow-sm"
                            : "border-cream-300 dark:border-neutral-800 text-neutral-500"
                        }`}
                      >
                        Non-Veg
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-500 font-bold mb-1">Food Image URL (Optional)</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-neutral-500 font-bold mb-1">Food Description *</label>
                  <textarea
                    required
                    rows="3"
                    placeholder="E.g., Spicy Bihari wheat balls stuffed with sattu roasted in pure ghee and topped with gunpowder masala."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-terracotta-600 to-maroon-600 hover:from-terracotta-700 hover:to-maroon-700 text-white font-bold py-3 rounded-xl transition shadow text-xs font-serif cursor-pointer"
                >
                  Register Food Item
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
        </AnimatePresence>

        <AnimatePresence>
        {showEditModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white dark:bg-neutral-900 border border-gold-600/30 rounded-2xl w-[450px] overflow-hidden shadow-2xl text-neutral-800 dark:text-cream-100 text-xs">
              <div className="bg-gradient-to-r from-maroon-800 to-maroon-900 text-white p-4 flex justify-between items-center">
                <h4 className="font-serif font-bold text-sm text-gold-300">Edit Food Item</h4>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="text-neutral-300 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleEditSubmit} className="p-5 space-y-4">
                <div>
                  <label className="block text-neutral-500 font-bold mb-1">Food Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g., Gunpowder Litti"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-500 font-bold mb-1">Pricing (₹) *</label>
                    <input
                      type="number"
                      required
                      placeholder="250"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-500 font-bold mb-1">Discount (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="0"
                      value={editDiscount}
                      onChange={(e) => setEditDiscount(e.target.value)}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-500 font-bold mb-1">Category *</label>
                    <select
                      value={editCategory}
                      onChange={(e) => setEditCategory(e.target.value)}
                      className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white font-medium"
                    >
                      {["Breakfast", "Lunch", "Dinner", "Beverages", "Desserts"].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-neutral-500 font-bold mb-1">Diet Classification *</label>
                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setEditVeg(true)}
                        className={`flex-1 py-1.5 px-3 rounded-lg font-bold border cursor-pointer transition ${
                          editVeg
                            ? "bg-green-600 border-transparent text-white shadow-sm"
                            : "border-cream-300 dark:border-neutral-800 text-neutral-500"
                        }`}
                      >
                        Veg
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditVeg(false)}
                        className={`flex-1 py-1.5 px-3 rounded-lg font-bold border cursor-pointer transition ${
                          !editVeg
                            ? "bg-red-600 border-transparent text-white shadow-sm"
                            : "border-cream-300 dark:border-neutral-800 text-neutral-500"
                        }`}
                      >
                        Non-Veg
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-500 font-bold mb-1">Food Image URL (Optional)</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={editImage}
                    onChange={(e) => setEditImage(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-neutral-500 font-bold mb-1">Food Description *</label>
                  <textarea
                    required
                    rows="3"
                    placeholder="E.g., Spicy Bihari wheat balls stuffed with sattu roasted in pure ghee and topped with gunpowder masala."
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg px-3 py-2 focus:outline-none focus:border-terracotta-500 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-terracotta-600 to-maroon-600 hover:from-terracotta-700 hover:to-maroon-700 text-white font-bold py-3 rounded-xl transition shadow text-xs font-serif cursor-pointer"
                >
                  Save Changes
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
        </AnimatePresence>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
