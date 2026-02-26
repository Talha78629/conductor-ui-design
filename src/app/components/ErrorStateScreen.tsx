import { AlertTriangle, Printer, XCircle, RotateCw } from 'lucide-react';
import { motion } from 'motion/react';

type ErrorType = 'printer' | 'payment';

interface ErrorStateScreenProps {
  errorType: ErrorType;
  deficit?: number;
  onRetry: () => void;
  onCancel: () => void;
  onPayDeficit?: () => void;
}

export function ErrorStateScreen({
  errorType,
  deficit = 0,
  onRetry,
  onCancel,
  onPayDeficit,
}: ErrorStateScreenProps) {
  const isPrinterError = errorType === 'printer';
  const isPaymentError = errorType === 'payment';

  return (
    <div className="h-full flex flex-col bg-[#F4F4F4]">
      {/* Top Section - Route */}
      <div className="px-4 py-3 bg-gradient-to-b from-red-500 to-red-600 border-b-[5px] border-red-700 shadow-lg">
        <h1 className="text-xl font-black text-white tracking-tight">ROUTE 102</h1>
      </div>

      {/* Error Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-6">
        {/* Error Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="mb-6"
        >
          {isPrinterError ? (
            <div className="w-32 h-32 rounded-full bg-gradient-to-b from-red-500 to-red-600 flex items-center justify-center border-[6px] border-red-700 shadow-2xl">
              <XCircle className="w-20 h-20 text-white" strokeWidth={3} />
            </div>
          ) : (
            <div className="w-32 h-32 rounded-full bg-gradient-to-b from-orange-500 to-orange-600 flex items-center justify-center border-[6px] border-orange-700 shadow-2xl">
              <AlertTriangle className="w-20 h-20 text-white" strokeWidth={3} />
            </div>
          )}
        </motion.div>

        {/* Error Alert Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`w-full max-w-md rounded-2xl p-6 mb-6 shadow-xl ${
            isPrinterError
              ? 'bg-red-50 border-[4px] border-red-500'
              : 'bg-orange-50 border-[4px] border-orange-500'
          }`}
        >
          {isPrinterError ? (
            <>
              <div className="flex items-center gap-3 mb-4">
                <Printer className="w-8 h-8 text-red-700" strokeWidth={3} />
                <h2 className="text-2xl font-black text-red-700">PRINTER ERROR</h2>
              </div>
              <p className="text-lg font-bold text-zinc-800 leading-relaxed">
                Check connection and retry
              </p>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-black text-orange-700 mb-6">PAYMENT ERROR</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b-[3px] border-orange-300">
                  <span className="text-base font-bold text-zinc-700">Required</span>
                  <span className="text-2xl font-black text-black">₹50</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b-[3px] border-orange-300">
                  <span className="text-base font-bold text-zinc-700">Received</span>
                  <span className="text-2xl font-black text-black">₹{50 - deficit}</span>
                </div>
                <div className="pt-3 text-center">
                  <div className="text-lg font-black text-orange-700 mb-1">DEFICIT</div>
                  <div className="text-[80px] leading-none font-black text-orange-600 drop-shadow-md">₹{deficit}</div>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>

      {/* Bottom Action Buttons - Thumb Zone */}
      <div className="px-4 py-4 bg-gradient-to-t from-zinc-200 to-[#F4F4F4] border-t-[5px] border-zinc-400 space-y-3">
        {isPrinterError ? (
          <>
            <motion.button
              onClick={onRetry}
              whileTap={{ scale: 0.98 }}
              className="w-full h-16 rounded-full bg-gradient-to-b from-amber-400 to-amber-500 border-[5px] border-amber-600 text-black font-black text-2xl flex items-center justify-center gap-3 active:bg-amber-500 shadow-2xl"
              style={{ minHeight: '64px' }}
            >
              <RotateCw className="w-6 h-6" strokeWidth={4} />
              RETRY
            </motion.button>
            
            <motion.button
              onClick={onCancel}
              whileTap={{ scale: 0.98 }}
              className="w-full h-16 rounded-full bg-white border-[5px] border-zinc-500 text-black font-black text-2xl active:border-zinc-700 shadow-lg"
              style={{ minHeight: '64px' }}
            >
              CANCEL
            </motion.button>
          </>
        ) : (
          <>
            <motion.button
              onClick={onPayDeficit}
              whileTap={{ scale: 0.98 }}
              className="w-full h-16 rounded-full bg-gradient-to-b from-orange-500 to-orange-600 border-[5px] border-orange-700 text-white font-black text-2xl active:bg-orange-600 shadow-2xl"
              style={{ minHeight: '64px' }}
            >
              COLLECT ₹{deficit} MORE
            </motion.button>
            
            <div className="flex gap-3">
              <motion.button
                onClick={onRetry}
                whileTap={{ scale: 0.98 }}
                className="flex-1 h-16 rounded-full bg-gradient-to-b from-amber-400 to-amber-500 border-[5px] border-amber-600 text-black font-black text-xl active:bg-amber-500 shadow-xl"
                style={{ minHeight: '64px' }}
              >
                RETRY
              </motion.button>
              
              <motion.button
                onClick={onCancel}
                whileTap={{ scale: 0.98 }}
                className="flex-1 h-16 rounded-full bg-white border-[5px] border-zinc-500 text-black font-black text-xl active:border-zinc-700 shadow-lg"
                style={{ minHeight: '64px' }}
              >
                CANCEL
              </motion.button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}