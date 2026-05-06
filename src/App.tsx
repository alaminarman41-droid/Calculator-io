/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  History, 
  Settings, 
  Delete, 
  ChevronLeft, 
  ChevronRight,
  Maximize2,
  Minimize2,
  X,
  RotateCcw
} from 'lucide-react';

type Operator = '+' | '-' | '*' | '/' | '^' | null;

interface HistoryItem {
  expression: string;
  result: string;
  timestamp: number;
}

export default function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator>(null);
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isScientific, setIsScientific] = useState(false);

  const calculate = useCallback((first: number, second: number, op: Operator): number => {
    switch (op) {
      case '+': return first + second;
      case '-': return first - second;
      case '*': return first * second;
      case '/': return second !== 0 ? first / second : NaN;
      case '^': return Math.pow(first, second);
      default: return second;
    }
  }, []);

  const handleNumber = (digit: string) => {
    if (shouldResetDisplay) {
      setDisplay(digit);
      setShouldResetDisplay(false);
    } else {
      setDisplay(prev => prev === '0' ? digit : prev + digit);
    }
  };

  const handleOperator = (nextOperator: Operator) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operator) {
      const result = calculate(previousValue, inputValue, operator);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setShouldResetDisplay(true);
    setOperator(nextOperator);
  };

  const handleEqual = () => {
    if (operator === null || previousValue === null) return;

    const inputValue = parseFloat(display);
    const result = calculate(previousValue, inputValue, operator);
    
    const expression = `${previousValue} ${operator} ${inputValue}`;
    setHistory(prev => [{ expression, result: String(result), timestamp: Date.now() }, ...prev].slice(0, 50));
    
    setDisplay(String(result));
    setPreviousValue(null);
    setOperator(null);
    setShouldResetDisplay(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperator(null);
    setShouldResetDisplay(false);
  };

  const handleScientific = (func: string) => {
    const val = parseFloat(display);
    let result = 0;
    let expression = `${func}(${val})`;

    switch (func) {
      case 'sin': result = Math.sin(val); break;
      case 'cos': result = Math.cos(val); break;
      case 'tan': result = Math.tan(val); break;
      case 'sqrt': result = Math.sqrt(val); break;
      case 'log': result = Math.log10(val); break;
      case 'ln': result = Math.log(val); break;
      case 'exp': result = Math.exp(val); break;
      case 'abs': result = Math.abs(val); break;
      case 'pow2': result = Math.pow(val, 2); expression = `${val}²`; break;
      case 'inv': result = 1 / val; expression = `1/${val}`; break;
      default: return;
    }

    setHistory(prev => [{ expression, result: String(result), timestamp: Date.now() }, ...prev].slice(0, 50));
    setDisplay(String(result));
    setShouldResetDisplay(true);
  };

  const handleBackspace = () => {
    if (shouldResetDisplay) return;
    setDisplay(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') handleNumber(e.key);
      if (e.key === '.') handleNumber('.');
      if (e.key === '+') handleOperator('+');
      if (e.key === '-') handleOperator('-');
      if (e.key === '*') handleOperator('*');
      if (e.key === '/') handleOperator('/');
      if (e.key === 'Enter' || e.key === '=') handleEqual();
      if (e.key === 'Escape') handleClear();
      if (e.key === 'Backspace') handleBackspace();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [display, previousValue, operator, shouldResetDisplay]);
  const CalcButton = ({ 
    children, 
    onClick, 
    className = "", 
    variant = "default",
    span = 1
  }: { 
    children: React.ReactNode; 
    onClick: () => void; 
    className?: string;
    variant?: 'default' | 'operator' | 'action' | 'scientific';
    span?: number;
  }) => {
    const variants = {
      default: "btn-surface text-white text-2xl",
      operator: "btn-operator text-2xl",
      action: "btn-surface text-[#8e9299] text-xl font-medium",
      scientific: "btn-surface text-[#ff8c37] text-sm font-mono"
    };

    return (
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        id={`btn-${children?.toString().toLowerCase().replace(/\s+/g, '-')}`}
        style={{ gridColumn: `span ${span}` }}
        className={`
          flex items-center justify-center h-16 rounded-2xl
          transition-all duration-100 active:translate-y-[1px]
          ${variants[variant]}
          ${className}
        `}
      >
        {children}
      </motion.button>
    );
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 font-sans relative overflow-hidden">
      <div className="atmosphere absolute inset-0 z-0" />
      
      <div className="w-full max-w-md relative z-10">
        {/* Main Calculator */}
        <div className="calculator-frame rounded-[56px] overflow-hidden border border-[#2d3139] flex flex-col p-1">
          {/* Header */}
          <div className="px-10 py-8 flex items-center justify-between">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <div className="flex items-center gap-4">
              <span className="text-[10px] tracking-[0.2em] text-[#8e9299] font-semibold uppercase">Titan Precision</span>
              <div className="flex items-center gap-2">
                <button 
                  id="toggle-history"
                  onClick={() => setIsHistoryOpen(prev => !prev)}
                  className="p-2 hover:bg-white/5 rounded-lg transition-colors text-[#8e9299]"
                >
                  <History size={16} />
                </button>
                <button 
                  id="toggle-scientific"
                  onClick={() => setIsScientific(prev => !prev)}
                  className={`p-2 rounded-lg transition-colors ${isScientific ? 'bg-[#ff8c37] text-black' : 'hover:bg-white/5 text-[#8e9299]'}`}
                >
                  {isScientific ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                </button>
              </div>
            </div>
          </div>

          {/* Display */}
          <div className="mx-8 mb-8 px-8 py-6 rounded-3xl display-glass border border-[#2d3139] flex flex-col items-end justify-center min-h-[128px]">
            <AnimatePresence mode="wait">
              {operator && previousValue !== null && (
                <motion.div
                  key="expression"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-[#5a5d63] text-sm font-mono mb-2 tracking-tighter"
                >
                  {previousValue} {operator}
                </motion.div>
              )}
            </AnimatePresence>
            <div 
              id="calc-display"
              className="glow-text text-5xl font-bold tracking-tighter truncate w-full text-right"
            >
              {display}
            </div>
          </div>

          {/* Keypad */}
          <div className="p-8 pt-0 grid grid-cols-4 gap-4">
            {isScientific && (
              <div className="col-span-4 grid grid-cols-4 gap-3 mb-6 animate-in fade-in zoom-in-95 duration-300">
                <CalcButton variant="scientific" onClick={() => handleScientific('sin')}>sin</CalcButton>
                <CalcButton variant="scientific" onClick={() => handleScientific('cos')}>cos</CalcButton>
                <CalcButton variant="scientific" onClick={() => handleScientific('tan')}>tan</CalcButton>
                <CalcButton variant="scientific" onClick={() => handleScientific('pow2')}>x²</CalcButton>
                <CalcButton variant="scientific" onClick={() => handleScientific('sqrt')}>√x</CalcButton>
                <CalcButton variant="scientific" onClick={() => handleScientific('log')}>log</CalcButton>
                <CalcButton variant="scientific" onClick={() => handleScientific('ln')}>ln</CalcButton>
                <CalcButton variant="scientific" onClick={() => handleScientific('exp')}>eˣ</CalcButton>
              </div>
            )}

            <CalcButton variant="action" onClick={handleClear}>AC</CalcButton>
            <CalcButton variant="action" onClick={() => handleScientific('abs')}>±</CalcButton>
            <CalcButton variant="action" onClick={() => handleScientific('inv')}>1/x</CalcButton>
            <CalcButton variant="operator" onClick={() => handleOperator('/')}>÷</CalcButton>

            <CalcButton onClick={() => handleNumber('7')}>7</CalcButton>
            <CalcButton onClick={() => handleNumber('8')}>8</CalcButton>
            <CalcButton onClick={() => handleNumber('9')}>9</CalcButton>
            <CalcButton variant="operator" onClick={() => handleOperator('*')}>×</CalcButton>

            <CalcButton onClick={() => handleNumber('4')}>4</CalcButton>
            <CalcButton onClick={() => handleNumber('5')}>5</CalcButton>
            <CalcButton onClick={() => handleNumber('6')}>6</CalcButton>
            <CalcButton variant="operator" onClick={() => handleOperator('-')}>−</CalcButton>

            <CalcButton onClick={() => handleNumber('1')}>1</CalcButton>
            <CalcButton onClick={() => handleNumber('2')}>2</CalcButton>
            <CalcButton onClick={() => handleNumber('3')}>3</CalcButton>
            <CalcButton variant="operator" onClick={() => handleOperator('+')}>+</CalcButton>

            <CalcButton onClick={() => handleNumber('0')} span={2}>0</CalcButton>
            <CalcButton onClick={() => handleNumber('.')}>.</CalcButton>
            <CalcButton variant="operator" onClick={handleEqual}>=</CalcButton>
          </div>

          <div className="mb-8 flex justify-center">
            <div className="w-32 h-1 bg-[#2d3139] rounded-full opacity-50" />
          </div>
        </div>

        {/* History Panel */}
        <AnimatePresence>
          {isHistoryOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute top-0 -right-4 lg:-right-80 w-72 h-full bg-[#151619] rounded-[40px] shadow-2xl border border-[#2d3139] z-50 flex flex-col p-8 overflow-hidden hidden lg:flex"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold text-white tracking-tight">Access Log</h3>
                <button 
                  onClick={() => setHistory([])}
                  className="p-2 hover:bg-white/5 rounded-lg text-[#5a5d63] transition-colors"
                >
                  <RotateCcw size={16} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar">
                {history.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-[#2d3139] gap-4">
                    <History size={40} strokeWidth={1} />
                    <p className="text-[10px] uppercase tracking-[0.2em] font-bold">Log Empty</p>
                  </div>
                ) : (
                  history.map((item, i) => (
                    <motion.div 
                      key={item.timestamp}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-b border-white/5 pb-4 group"
                    >
                      <div className="text-[10px] text-[#5a5d63] mb-2 flex items-center justify-between uppercase tracking-wider font-semibold">
                        <span>{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        <button 
                          onClick={() => setDisplay(item.result)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-[#ff8c37] hover:scale-110"
                        >
                          RESTORE
                        </button>
                      </div>
                      <div className="text-sm text-[#8e9299] font-mono mb-1 truncate">{item.expression} =</div>
                      <div className="text-xl font-mono text-[#ff8c37] text-right brightness-125">{item.result}</div>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile History Drawer Overlay */}
        <AnimatePresence>
          {isHistoryOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-40 lg:hidden"
              onClick={() => setIsHistoryOpen(false)}
            >
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute bottom-0 left-0 right-0 h-[70vh] bg-[#151619] rounded-t-[3rem] p-10 border-t border-[#2d3139]"
                onClick={e => e.stopPropagation()}
              >
                <div className="w-12 h-1.5 bg-[#2d3139] rounded-full mx-auto mb-8" />
                <div className="flex items-center justify-between mb-8">
                  <h3 className="font-bold text-white text-2xl tracking-tight">Calculation History</h3>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setHistory([])}
                      className="p-3 hover:bg-white/5 rounded-xl text-[#5a5d63] transition-colors"
                    >
                      <RotateCcw size={20} />
                    </button>
                    <button 
                      onClick={() => setIsHistoryOpen(false)}
                      className="p-3 hover:bg-white/5 rounded-xl text-[#5a5d63] transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>
                <div className="overflow-y-auto max-h-[45vh] space-y-8 pr-2 custom-scrollbar">
                  {history.length === 0 ? (
                    <div className="h-40 flex flex-col items-center justify-center text-[#2d3139] gap-4">
                      <History size={56} strokeWidth={1} />
                      <p className="text-sm uppercase tracking-[0.2em] font-bold">No Records Found</p>
                    </div>
                  ) : (
                    history.map((item) => (
                      <div 
                        key={item.timestamp}
                        className="border-b border-white/5 pb-6"
                        onClick={() => {
                          setDisplay(item.result);
                          setIsHistoryOpen(false);
                        }}
                      >
                        <div className="text-xs text-[#5a5d63] mb-2 font-semibold uppercase tracking-widest">{new Date(item.timestamp).toLocaleTimeString()}</div>
                        <div className="text-lg text-[#8e9299] font-mono mb-2">{item.expression} =</div>
                        <div className="text-3xl font-mono text-[#ff8c37] text-right brightness-125">{item.result}</div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Decorative Branding */}
      <div className="absolute bottom-12 right-12 text-right pointer-events-none hidden xl:block z-0">
        <div className="text-[#3a3d42] text-[96px] font-bold leading-none opacity-10 uppercase tracking-tighter italic select-none">
          TITAN<br />PRECISION
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #2d3139;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #3a3d42;
        }
      `}</style>
    </div>
  );
}
