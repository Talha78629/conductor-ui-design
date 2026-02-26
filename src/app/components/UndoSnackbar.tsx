import { X, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface UndoSnackbarProps {
  visible: boolean;
  onUndo: () => void;
  onDismiss: () => void;
  duration?: number;
}

export function UndoSnackbar({
  visible,
  onUndo,
  onDismiss,
  duration = 5000,
}: UndoSnackbarProps) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (!visible) {
      setProgress(100);
      return;
    }

    const interval = 50; // Update every 50ms
    const decrement = (interval / duration) * 100;
    
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev - decrement;
        if (next <= 0) {
          clearInterval(timer);
          onDismiss();
          return 0;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [visible, duration, onDismiss]);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-6 left-4 right-4 z-50"
    >
      <div className="bg-zinc-900 rounded-2xl border-[5px] border-zinc-800 shadow-2xl overflow-hidden">
        {/* Progress Bar */}
        <div className="h-1.5 bg-zinc-700">
          <motion.div
            className="h-full bg-amber-400"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.05, ease: 'linear' }}
          />
        </div>
        
        {/* Content */}
        <div className="p-4 flex items-center justify-between">
          <div className="flex-1">
            <div className="text-white font-black text-lg mb-0.5">Ticket Issued</div>
            <div className="text-zinc-400 font-bold text-sm">
              Undo in {Math.ceil((progress / 100) * (duration / 1000))}s
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onUndo}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-amber-400 border-[4px] border-amber-600 active:bg-amber-500 transition-all"
            >
              <RotateCcw className="w-5 h-5 text-black" strokeWidth={3} />
              <span className="text-black font-black text-lg">UNDO</span>
            </button>
            
            <button
              onClick={onDismiss}
              className="p-3 rounded-xl bg-zinc-700 border-[4px] border-zinc-600 active:bg-zinc-600 transition-all"
            >
              <X className="w-5 h-5 text-white" strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
