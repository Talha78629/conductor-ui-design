import { useState } from 'react';
import { MainTicketingScreen } from './components/MainTicketingScreen';
import { ConfirmationScreen } from './components/ConfirmationScreen';
import { ErrorStateScreen } from './components/ErrorStateScreen';
import { UndoSnackbar } from './components/UndoSnackbar';

type ScreenType = 'main' | 'confirmation' | 'printer-error' | 'payment-error';

// Destination data with fares
const destinations = [
  { id: 'mg-road', name: 'MG Road', fare: 20 },
  { id: 'majestic', name: 'Majestic', fare: 25 },
  { id: 'koramangala', name: 'Koramangala', fare: 30 },
  { id: 'jayanagar', name: 'Jayanagar', fare: 22 },
  { id: 'whitefield', name: 'Whitefield', fare: 35 },
  { id: 'banashankari', name: 'Banashankari', fare: 28 },
];

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenType>('main');
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const [passengerCount, setPassengerCount] = useState(1);
  const [sunlightBoost, setSunlightBoost] = useState(false);
  const [showUndoSnackbar, setShowUndoSnackbar] = useState(false);
  const [lastTicket, setLastTicket] = useState<{
    destination: string;
    passengers: number;
    fare: number;
  } | null>(null);

  // Calculate total fare based on selected destination and passenger count
  const getDestinationFare = () => {
    if (!selectedDestination) return 0;
    const dest = destinations.find(d => d.name === selectedDestination);
    return dest ? dest.fare : 0;
  };

  const totalFare = getDestinationFare() * passengerCount;

  const handleDestinationSelect = (destination: string) => {
    setSelectedDestination(destination);
  };

  const handlePassengerSelect = (count: number) => {
    setPassengerCount(count);
  };

  const handleIssueTicket = () => {
    // Save ticket info before issuing
    setLastTicket({
      destination: selectedDestination!,
      passengers: passengerCount,
      fare: totalFare,
    });
    
    setActiveScreen('confirmation');
    setShowUndoSnackbar(true);
  };

  const handleUndoTicket = () => {
    setShowUndoSnackbar(false);
    setActiveScreen('main');
  };

  const handleDismissUndo = () => {
    setShowUndoSnackbar(false);
  };

  const handleRepeatTicket = () => {
    if (lastTicket) {
      setSelectedDestination(lastTicket.destination);
      setPassengerCount(lastTicket.passengers);
      // Auto-issue after a brief delay to show selection
      setTimeout(() => {
        handleIssueTicket();
      }, 300);
    }
  };

  const handleContinue = () => {
    setSelectedDestination(null);
    setPassengerCount(1);
    setActiveScreen('main');
  };

  const handleRetry = () => {
    setActiveScreen('main');
  };

  const handleCancel = () => {
    setActiveScreen('main');
  };

  const handlePayDeficit = () => {
    setActiveScreen('main');
  };

  return (
    <div className="size-full bg-zinc-200 flex items-center justify-center p-4 md:p-8">
      {/* Three Screens Side by Side */}
      <div className="w-full max-w-7xl flex flex-col md:flex-row gap-4 md:gap-6 items-center justify-center">
        {/* Screen 1: Main Ticketing */}
        <div className="w-full md:w-auto flex flex-col items-center">
          <div className="mb-3 text-center">
            <h2 className="text-black text-lg font-bold">Main Ticketing Screen</h2>
            <p className="text-zinc-600 text-sm mt-1">
              {sunlightBoost ? '☀ Sunlight Boost Active' : 'Normal Mode'}
            </p>
          </div>
          <div 
            className="bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-zinc-300 relative"
            style={{ width: '390px', height: '844px' }}
          >
            <MainTicketingScreen
              selectedDestination={selectedDestination}
              passengerCount={passengerCount}
              totalFare={totalFare}
              onDestinationSelect={handleDestinationSelect}
              onPassengerSelect={handlePassengerSelect}
              onIssueTicket={handleIssueTicket}
              sunlightBoost={sunlightBoost}
              onToggleSunlightBoost={() => setSunlightBoost(!sunlightBoost)}
              lastTicket={lastTicket}
              onRepeatTicket={handleRepeatTicket}
            />
            
            {/* Show Undo Snackbar on Main Screen after issuing */}
            {activeScreen === 'main' && showUndoSnackbar && (
              <UndoSnackbar
                visible={showUndoSnackbar}
                onUndo={handleUndoTicket}
                onDismiss={handleDismissUndo}
                duration={5000}
              />
            )}
          </div>
        </div>

        {/* Screen 2: Confirmation with Undo */}
        <div className="w-full md:w-auto flex flex-col items-center">
          <div className="mb-3 text-center">
            <h2 className="text-black text-lg font-bold">Confirmation Screen</h2>
            <p className="text-zinc-600 text-sm mt-1">With Undo Snackbar (5s)</p>
          </div>
          <div 
            className="bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-zinc-300 relative"
            style={{ width: '390px', height: '844px' }}
          >
            <ConfirmationScreen
              passengerCount={lastTicket?.passengers || 3}
              destination={lastTicket?.destination || "MG Road"}
              totalFare={lastTicket?.fare || 60}
              onContinue={handleContinue}
            />
            
            {/* Show Undo Snackbar on Confirmation Screen after issuing */}
            {activeScreen === 'confirmation' && showUndoSnackbar && (
              <UndoSnackbar
                visible={showUndoSnackbar}
                onUndo={handleUndoTicket}
                onDismiss={handleDismissUndo}
                duration={5000}
              />
            )}
          </div>
        </div>

        {/* Screen 3: Error State (Toggle between printer and payment) */}
        <div className="w-full md:w-auto flex flex-col items-center">
          <div className="mb-3 text-center">
            <h2 className="text-black text-lg font-bold">Error State Screen</h2>
            <div className="flex gap-2 justify-center mt-2">
              <button
                onClick={() => setActiveScreen('printer-error')}
                className={`px-3 py-1 rounded text-sm font-semibold ${
                  activeScreen === 'printer-error'
                    ? 'bg-red-500 text-white'
                    : 'bg-zinc-400 text-black'
                }`}
              >
                Printer
              </button>
              <button
                onClick={() => setActiveScreen('payment-error')}
                className={`px-3 py-1 rounded text-sm font-semibold ${
                  activeScreen === 'payment-error'
                    ? 'bg-orange-500 text-white'
                    : 'bg-zinc-400 text-black'
                }`}
              >
                Payment
              </button>
            </div>
          </div>
          <div 
            className="bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-zinc-300"
            style={{ width: '390px', height: '844px' }}
          >
            <ErrorStateScreen
              errorType={activeScreen === 'printer-error' ? 'printer' : 'payment'}
              deficit={15}
              onRetry={handleRetry}
              onCancel={handleCancel}
              onPayDeficit={handlePayDeficit}
            />
          </div>
        </div>
      </div>
    </div>
  );
}