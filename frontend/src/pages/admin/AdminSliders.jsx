import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Image, Edit, Save, X } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function AdminSliders() {
  const { sliders, setSliders, toast } = useApp();
  const [isEditing, setIsEditing] = useState(null);
  const [formData, setFormData] = useState({ title: "", description: "", image: "" });
  const [isCreating, setIsCreating] = useState(false);

  const handleEdit = (slider) => {
    setIsEditing(slider.id);
    setFormData({ title: slider.title, description: slider.description, image: slider.image });
    setIsCreating(false);
  };

  const handleCreate = () => {
    setIsCreating(true);
    setIsEditing(null);
    setFormData({ title: "", description: "", image: "" });
  };

  const handleCancel = () => {
    setIsEditing(null);
    setIsCreating(false);
    setFormData({ title: "", description: "", image: "" });
  };

  const handleSave = async () => {
    try {
      if (isCreating) {
        const response = await fetch("http://localhost:8080/api/sliders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });
        if (response.ok) {
          const newSlider = await response.json();
          setSliders([...sliders, newSlider]);
          toast.success("Slider created successfully!");
        }
      } else if (isEditing) {
        const response = await fetch(`http://localhost:8080/api/sliders/${isEditing}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });
        if (response.ok) {
          const updatedSlider = await response.json();
          setSliders(sliders.map(s => s.id === isEditing ? updatedSlider : s));
          toast.success("Slider updated successfully!");
        }
      }
      handleCancel();
    } catch (error) {
      toast.error("Failed to save slider to backend.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this slider?")) return;
    try {
      const response = await fetch(`http://localhost:8080/api/sliders/${id}`, {
        method: "DELETE"
      });
      if (response.ok) {
        setSliders(sliders.filter(s => s.id !== id));
        toast.info("Slider deleted successfully.");
      }
    } catch (error) {
      toast.error("Failed to delete slider.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-serif font-bold text-neutral-800 dark:text-white">Home Screen Sliders</h2>
          <p className="text-neutral-500 text-sm">Manage the dynamic hero slides shown on the home page.</p>
        </div>
        <button
          onClick={handleCreate}
          className="bg-maroon-700 hover:bg-maroon-800 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow"
        >
          <Plus className="w-4 h-4" /> Add New Slider
        </button>
      </div>

      {(isEditing !== null || isCreating) && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-neutral-900 border border-gold-500 rounded-xl p-6 shadow-md mb-6">
          <h3 className="text-lg font-bold text-neutral-800 dark:text-white mb-4">
            {isCreating ? "Create New Slider" : "Edit Slider"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-neutral-600 dark:text-neutral-400 mb-1">Title (Use \n for line breaks)</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg p-2 text-sm focus:border-terracotta-500 focus:outline-none dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-600 dark:text-neutral-400 mb-1">Image URL</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg p-2 text-sm focus:border-terracotta-500 focus:outline-none dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-600 dark:text-neutral-400 mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="3"
                  className="w-full bg-cream-50 dark:bg-neutral-950 border border-cream-300 dark:border-neutral-800 rounded-lg p-2 text-sm focus:border-terracotta-500 focus:outline-none dark:text-white"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={handleSave} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1 shadow">
                  <Save className="w-3.5 h-3.5" /> Save Slider
                </button>
                <button onClick={handleCancel} className="bg-neutral-200 hover:bg-neutral-300 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1">
                  <X className="w-3.5 h-3.5" /> Cancel
                </button>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center border-2 border-dashed border-cream-300 dark:border-neutral-800 rounded-xl p-4 bg-cream-50 dark:bg-neutral-950 overflow-hidden relative">
              {formData.image ? (
                <img src={formData.image} alt="Preview" className="max-h-full max-w-full object-contain rounded-lg" />
              ) : (
                <div className="text-neutral-400 flex flex-col items-center">
                  <Image className="w-12 h-12 mb-2 opacity-50" />
                  <span className="text-xs font-medium">Image Preview</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sliders.map((slider) => (
          <motion.div key={slider.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-neutral-900 border border-cream-200 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-sm flex flex-col">
            <div className="h-40 relative overflow-hidden bg-neutral-100 dark:bg-neutral-800">
              <img src={slider.image} alt={slider.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <h4 className="font-serif font-bold text-lg mb-1 whitespace-pre-line text-neutral-800 dark:text-white leading-tight">{slider.title}</h4>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-3 mb-4">{slider.description}</p>
              <div className="mt-auto flex justify-end gap-2 border-t border-cream-100 dark:border-neutral-800 pt-3">
                <button
                  onClick={() => handleEdit(slider)}
                  className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition"
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(slider.id)}
                  className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
        {sliders.length === 0 && !isCreating && (
          <div className="col-span-full py-12 text-center text-neutral-500 bg-cream-50 dark:bg-neutral-900 rounded-xl border border-dashed border-cream-300 dark:border-neutral-800">
            <Image className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>No sliders found. Click 'Add New Slider' to create one.</p>
          </div>
        )}
      </div>
    </div>
  );
}
