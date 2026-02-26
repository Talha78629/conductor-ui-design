import { Printer, ChevronRight, Sun, Battery } from 'lucide-react';
import { motion, useMotionValue, useTransform, PanInfo } from 'motion/react';
import { useState, useEffect } from 'react';

interface MainTicketingScreenProps {
  selectedDestination: string | null;
  passengerCount: number;
  totalFare: number;
  onDestinationSelect: (destination: string) => void;
  onPassengerSelect: (count: number) => void;
  onIssueTicket: () => void;
  sunlightBoost: boolean;
  onToggleSunlightBoost: () => void;
  lastTicket?: {
    destination: string;
    passengers: number;
    fare: number;
  } | null;
  onRepeatTicket?: () => void;
}

const destinations = [
  { id: 'mg-road', name: 'MG Road', fare: 20 },
  { id: 'majestic', name: 'Majestic', fare: 25 },
  { id: 'koramangala', name: 'Koramangala', fare: 30 },
  { id: 'jayanagar', name: 'Jayanagar', fare: 22 },
  { id: 'whitefield', name: 'Whitefield', fare: 35 },
  { id: 'banashankari', name: 'Banashankari', fare: 28 },
];

const passengerOptions = [1, 2, 3, 4, 5];

export function MainTicketingScreen({
  selectedDestination,
  passengerCount,
  totalFare,
  onDestinationSelect,
  onPassengerSelect,
  onIssueTicket,
  sunlightBoost,
  onToggleSunlightBoost,
  lastTicket,
  onRepeatTicket,
}: MainTicketingScreenProps) {
  const [isSwipeComplete, setIsSwipeComplete] = useState(false);
  const x = useMotionValue(0);
  const maxDrag = 260;
  
  const backgroundColor = useTransform(
    x,
    [0, maxDrag],
    ['rgb(252, 211, 77)', 'rgb(34, 197, 94)']
  );

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > maxDrag * 0.8) {
      setIsSwipeComplete(true);
      onIssueTicket();
      setTimeout(() => {
        x.set(0);
        setIsSwipeComplete(false);
      }, 300);
    } else {
      x.set(0);
    }
  };

  const canIssueTicket = selectedDestination && passengerCount > 0;

  // Enhanced styles for sunlight boost
  const bgColor = sunlightBoost ? 'bg-white' : 'bg-[#F4F4F4]';
  const cardBg = sunlightBoost ? 'bg-white' : 'bg-white';
  const borderThickness = sunlightBoost ? 'border-[6px]' : 'border-[4px]';
  const textSize = sunlightBoost ? 'text-[110px]' : 'text-[96px]';
  const shadowStyle = sunlightBoost ? '' : 'shadow-lg';

  return (
    <div className={`h-full flex flex-col ${bgColor}`}>
      {/* Top Section - Route, Battery & Status */}
      <div className={`px-4 py-3 bg-gradient-to-b from-amber-400 to-amber-500 border-b-[5px] border-amber-600 ${shadowStyle}`}>
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-xl font-black text-black tracking-tight">ROUTE 102</h1>
          
          {/* Battery & Sunlight Boost Toggle */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-black/10 px-2 py-1 rounded-lg">
              <Battery className="w-4 h-4 text-black" strokeWidth={3} fill="currentColor" />
              <span className="text-xs font-black text-black">68%</span>
            </div>
            
            <button
              onClick={onToggleSunlightBoost}
              className={`flex items-center gap-1.5 px-2 py-1 rounded-lg transition-all ${
                sunlightBoost
                  ? 'bg-white text-black border-2 border-black'
                  : 'bg-black/10 text-black'
              }`}
            >
              <Sun className="w-4 h-4" strokeWidth={3} />
              <span className="text-xs font-black">☀</span>
            </button>
          </div>
        </div>
        
        {/* Shift Summary */}
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-green-600 rounded-full shadow-md"></div>
          <Printer className="w-3.5 h-3.5 text-green-700" strokeWidth={3} />
          <span className="text-xs font-bold text-green-900">124 Today | ₹7,240</span>
        </div>
      </div>

      {/* Destination Grid - No Scroll, Big Touch Areas */}
      <div className="px-4 py-3">
        <div className="grid grid-cols-2 gap-2.5">
          {destinations.map((dest) => (
            <motion.button
              key={dest.id}
              onClick={() => onDestinationSelect(dest.name)}
              whileTap={{ scale: 0.97 }}
              className={`relative rounded-xl p-3 flex flex-col justify-center transition-all ${
                selectedDestination === dest.name
                  ? `bg-amber-400 ${borderThickness} border-amber-600 shadow-xl`
                  : `${cardBg} ${borderThickness} border-zinc-400 active:border-zinc-600 ${shadowStyle}`
              }`}
              style={{ minHeight: '72px' }}
            >
              <div className={`${sunlightBoost ? 'text-xl' : 'text-lg'} font-black leading-tight ${
                selectedDestination === dest.name ? 'text-black' : 'text-zinc-900'
              }`}>
                {dest.name}
              </div>
              <div className={`text-xs font-bold mt-0.5 ${
                selectedDestination === dest.name ? 'text-zinc-900' : 'text-zinc-500'
              }`}>
                ₹{dest.fare}
              </div>
            </motion.button>
          ))}
        </div>
        
        {/* All Stops Button - Secondary */}
        <button
          className="w-full mt-2.5 py-2.5 rounded-lg bg-zinc-300 border-[3px] border-zinc-400 text-zinc-700 font-bold text-xs active:bg-zinc-400"
        >
          All Stops →
        </button>
      </div>

      {/* Passenger Quick Chips */}
      <div className="px-4 py-2.5">
        <div className="flex gap-2 justify-between">
          {passengerOptions.map((count) => (
            <motion.button
              key={count}
              onClick={() => onPassengerSelect(count)}
              whileTap={{ scale: 0.95 }}
              className={`flex-1 h-14 rounded-xl font-black ${sunlightBoost ? 'text-2xl' : 'text-xl'} transition-all ${
                passengerCount === count
                  ? `bg-black text-white ${borderThickness} border-zinc-900 shadow-xl`
                  : `${cardBg} text-zinc-900 ${borderThickness} border-zinc-400 active:border-zinc-600 ${shadowStyle}`
              }`}
              style={{ minHeight: '56px' }}
            >
              {count === 5 ? '5+' : count}
            </motion.button>
          ))}
        </div>
      </div>

      {/* FARE - THE HERO - Massive and Central */}
      <div className="flex-1 flex items-center justify-center px-4 py-3">
        <div className="text-center">
          <div className={`text-xs font-black ${sunlightBoost ? 'text-black' : 'text-zinc-500'} mb-1 tracking-widest`}>
            TOTAL FARE
          </div>
          <motion.div
            key={totalFare}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className={`${textSize} leading-none font-black text-black tracking-tighter ${sunlightBoost ? '' : 'drop-shadow-lg'}`}
            style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
          >
            ₹{totalFare}
          </motion.div>
          <div className={`${sunlightBoost ? 'text-base' : 'text-sm'} font-bold text-zinc-600 mt-1`}>
            {passengerCount} {passengerCount === 1 ? 'Passenger' : 'Passengers'}
          </div>
        </div>
      </div>

      {/* Bottom Section - Repeat Ticket + Swipe to Issue */}
      <div className={`px-4 py-4 bg-gradient-to-t from-zinc-200 to-${sunlightBoost ? 'white' : '[#F4F4F4]'} border-t-[5px] border-zinc-400`}>
        {/* Repeat Ticket Button - If Available */}
        {lastTicket && onRepeatTicket && (
          <motion.button
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={onRepeatTicket}
            className={`w-full p-3 rounded-xl bg-green-500 ${borderThickness} border-green-700 ${shadowStyle} active:bg-green-600 transition-all mb-3`}
          >
            <div className="flex items-center justify-between">
              <div className="text-left">
                <div className="text-xs font-black text-white">REPEAT LAST TICKET</div>
                <div className="text-lg font-black text-white">
                  ₹{lastTicket.fare} • {lastTicket.destination} • {lastTicket.passengers}P
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-white" strokeWidth={4} />
            </div>
          </motion.button>
        )}

        {/* Swipe to Issue - Mechanical Lever */}
        <div className={`relative w-full h-20 bg-gradient-to-b ${
          canIssueTicket ? 'from-amber-400 to-amber-500' : 'from-zinc-300 to-zinc-400'
        } rounded-full border-[5px] ${
          canIssueTicket ? 'border-amber-600' : 'border-zinc-500'
        } overflow-hidden shadow-2xl ${canIssueTicket ? '' : 'opacity-50'}`}>
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ backgroundColor: canIssueTicket ? backgroundColor : 'rgb(212, 212, 216)' }}
          />
          
          {canIssueTicket && (
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: maxDrag }}
              dragElastic={0.1}
              onDragEnd={handleDragEnd}
              style={{ x }}
              className="absolute left-1 top-1 bottom-1 w-[72px] bg-gradient-to-b from-white to-zinc-100 rounded-full shadow-2xl cursor-grab active:cursor-grabbing flex items-center justify-center border-[5px] border-zinc-800 z-10"
            >
              <ChevronRight className="w-10 h-10 text-black" strokeWidth={4} />
            </motion.div>
          )}
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className={`${sunlightBoost ? 'text-3xl' : 'text-2xl'} font-black ${
              canIssueTicket ? 'text-black' : 'text-zinc-600'
            } tracking-wide`}>
              {isSwipeComplete ? 'ISSUING...' : canIssueTicket ? 'SWIPE TO ISSUE' : 'SELECT DETAILS'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}