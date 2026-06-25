import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from "lucide-react";

export function ToastItem({ toast, onRemove }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  const getIcon = () => {
    switch (toast.type) {
      case "success":
        return <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500 shrink-0" />;
      case "error":
        return <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 shrink-0" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 shrink-0" />;
      case "info":
      default:
        return <Info className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 shrink-0" />;
    }
  };

  const getStyles = () => {
    switch (toast.type) {
      case "success":
        return "border-l-4 border-emerald-500 bg-white/95 dark:bg-neutral-900/95 shadow-emerald-500/5";
      case "error":
        return "border-l-4 border-red-500 bg-white/95 dark:bg-neutral-900/95 shadow-red-500/5";
      case "warning":
        return "border-l-4 border-amber-500 bg-white/95 dark:bg-neutral-900/95 shadow-amber-500/5";
      case "info":
      default:
        return "border-l-4 border-blue-500 bg-white/95 dark:bg-neutral-900/95 shadow-blue-500/5";
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 50, y: -10, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 30, scale: 0.95, transition: { duration: 0.2 } }}
      className={`pointer-events-auto flex items-start gap-3 p-3.5 sm:p-4 rounded-xl shadow-lg border border-cream-200 dark:border-neutral-800/80 backdrop-blur-md w-72 sm:w-96 text-2xs overflow-hidden relative ${getStyles()}`}
    >
      {getIcon()}
      <div className="flex-1 space-y-0.5 pr-2">
        <p className="font-bold text-neutral-850 dark:text-neutral-100 capitalize text-[11px] sm:text-xs">
          {toast.type}
        </p>
        <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed font-semibold">
          {toast.message}
        </p>
      </div>
      <button
        onClick={() => onRemove(toast.id)}
        className="text-neutral-450 hover:text-neutral-700 dark:hover:text-neutral-200 transition cursor-pointer p-0.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 shrink-0"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      {/* Progress Bar Animation */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-neutral-100 dark:bg-neutral-800/60">
        <motion.div
          initial={{ width: "100%" }}
          animate={{ width: "0%" }}
          transition={{ duration: 4, ease: "linear" }}
          className={`h-full ${
            toast.type === "success"
              ? "bg-emerald-500"
              : toast.type === "error"
              ? "bg-red-500"
              : toast.type === "warning"
              ? "bg-amber-500"
              : "bg-blue-500"
          }`}
        />
      </div>
    </motion.div>
  );
}
