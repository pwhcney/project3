import React from 'react';

interface SliderControlProps {
  label: string;
  value: number;
  isEnabled: boolean;
  onToggle: () => void;
  onChange: (val: number) => void;
  colorClass: string;
  icon: React.ReactNode;
}

const SliderControl: React.FC<SliderControlProps> = ({ 
  label, 
  value, 
  isEnabled, 
  onToggle, 
  onChange, 
  colorClass, 
  icon 
}) => {
  return (
    <div className={`p-4 rounded-lg border transition-all duration-300 ${
      isEnabled 
        ? 'bg-[#1f1f1f] border-zinc-800 hover:border-zinc-700 opacity-100' 
        : 'bg-[#151515] border-transparent opacity-60 grayscale'
    }`}>
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-3">
          {/* Custom Toggle Switch */}
          <button 
            onClick={onToggle}
            className={`w-10 h-5 rounded-full relative transition-colors duration-200 focus:outline-none ${
              isEnabled ? 'bg-zinc-600' : 'bg-zinc-800'
            }`}
          >
            <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-transform duration-200 shadow-sm ${
              isEnabled ? 'left-6' : 'left-1'
            }`} />
          </button>

          <div className={`flex items-center gap-2 font-medium transition-colors ${isEnabled ? 'text-zinc-200' : 'text-zinc-500'}`}>
            {icon}
            <span>{label}</span>
          </div>
        </div>
        <span className={`text-xl font-bold transition-colors ${isEnabled ? colorClass : 'text-zinc-600'}`}>
          {value}
        </span>
      </div>
      
      <input
        type="range"
        min="0"
        max="10"
        step="0.5"
        disabled={!isEnabled}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className={`w-full h-2 rounded-lg appearance-none cursor-pointer accent-white ${
          isEnabled ? 'bg-zinc-700' : 'bg-zinc-800 cursor-not-allowed'
        }`}
        style={{ accentColor: isEnabled ? 'white' : '#555' }} 
      />
      
      <div className={`flex justify-between mt-2 text-xs font-mono transition-colors ${isEnabled ? 'text-zinc-500' : 'text-zinc-700'}`}>
        <span>Low</span>
        <span>High</span>
      </div>
    </div>
  );
};

export default SliderControl;