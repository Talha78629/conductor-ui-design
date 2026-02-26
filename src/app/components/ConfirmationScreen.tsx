import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface ConfirmationScreenProps {
  passengerCount: number;
  destination: string;
  totalFare: number;
  onContinue: () => void;
}

export function ConfirmationScreen({
  passengerCount,
  destination,
  totalFare,
  onContinue,
}: ConfirmationScreenProps) {
  return (
    <div className="h-full flex flex-col bg-[#F4F4F4] items-center justify-center px-6">
      {/* Success Icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="mb-6"
      >
        <div className="w-32 h-32 rounded-full bg-gradient-to-b from-green-500 to-green-600 flex items-center justify-center border-[6px] border-green-700 shadow-2xl">
          <CheckCircle2 className="w-20 h-20 text-white" strokeWidth={3} />
        </div>
      </motion.div>

      {/* Ticket Issued Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-black mb-2 text-green-700 drop-shadow-md">TICKET ISSUED</h1>
        <p className="text-lg font-bold text-zinc-600">Printing in progress...</p>
      </motion.div>

      {/* Fare Display - THE HERO */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="mb-8"
      >
        <div className="text-center">
          <div className="text-xs font-black text-zinc-500 mb-1 tracking-widest">TOTAL FARE</div>
          <div className="text-[100px] leading-none font-black text-black tracking-tighter drop-shadow-lg">
            ₹{totalFare}
          </div>
        </div>
      </motion.div>

      {/* Ticket Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-md bg-white rounded-2xl border-[4px] border-zinc-400 p-5 mb-8 shadow-xl"
      >
        <div className="space-y-3">
          <div className="flex justify-between items-center pb-2.5 border-b-[3px] border-zinc-300">
            <span className="text-base font-bold text-zinc-600">Route</span>
            <span className="text-xl font-black text-black">Route 102</span>
          </div>
          
          <div className="flex justify-between items-center pb-2.5 border-b-[3px] border-zinc-300">
            <span className="text-base font-bold text-zinc-600">Destination</span>
            <span className="text-xl font-black text-black">{destination}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-base font-bold text-zinc-600">Passengers</span>
            <span className="text-xl font-black text-black">{passengerCount}</span>
          </div>
        </div>
      </motion.div>

      {/* Continue Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={onContinue}
        whileTap={{ scale: 0.98 }}
        className="w-full max-w-md h-16 rounded-full bg-gradient-to-b from-amber-400 to-amber-500 border-[5px] border-amber-600 text-black font-black text-2xl active:bg-amber-500 shadow-2xl"
        style={{ minHeight: '64px' }}
      >
        NEXT PASSENGER →
      </motion.button>
    </div>
  );
}