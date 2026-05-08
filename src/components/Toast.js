'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

let toastId = 0;

const toastStore = {
  listeners: new Set(),
  toasts: [],
  add(toast) {
    const id = ++toastId;
    const newToast = { id, ...toast };
    this.toasts = [...this.toasts, newToast];
    this.notify();
    setTimeout(() => this.remove(id), toast.duration || 3000);
    return id;
  },
  remove(id) {
    this.toasts = this.toasts.filter((t) => t.id !== id);
    this.notify();
  },
  notify() {
    this.listeners.forEach((fn) => fn([...this.toasts]));
  },
  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  },
};

export function toast(message, type = 'info', duration = 3000) {
  return toastStore.add({ message, type, duration });
}

const typeStyles = {
  success: 'border-neon-green/50 bg-neon-green/10 text-neon-green',
  error: 'border-red-500/50 bg-red-500/10 text-red-400',
  info: 'border-neon-cyan/50 bg-neon-cyan/10 text-neon-cyan',
  warning: 'border-neon-yellow/50 bg-neon-yellow/10 text-neon-yellow',
};

const typeIcons = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
  warning: '⚠',
};

export default function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    return toastStore.subscribe(setToasts);
  }, []);

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm" id="toast-container">
      <AnimatePresence mode="popLayout">
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className={`px-4 py-3 rounded-lg border backdrop-blur-md flex items-center gap-3 cursor-pointer ${typeStyles[t.type]}`}
            onClick={() => toastStore.remove(t.id)}
          >
            <span className="text-lg">{typeIcons[t.type]}</span>
            <span className="text-sm font-medium">{t.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
