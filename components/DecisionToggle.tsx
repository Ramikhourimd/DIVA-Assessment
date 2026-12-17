import React from 'react';

interface DecisionToggleProps {
  label: string;
  value: boolean | null;
  onChange: (val: boolean) => void;
}

export const DecisionToggle: React.FC<DecisionToggleProps> = ({ label, value, onChange }) => {
  return (
    <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
      <p className="font-bold text-gray-800 mb-3 text-center">{label}</p>
      <div className="flex gap-3">
        <button
          onClick={() => onChange(true)}
          className={`flex-1 py-3 px-4 rounded-lg font-bold transition-all ${
            value === true
              ? 'bg-red-500 text-white shadow-md transform scale-105'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          Yes
        </button>
        <button
          onClick={() => onChange(false)}
          className={`flex-1 py-3 px-4 rounded-lg font-bold transition-all ${
            value === false
              ? 'bg-green-600 text-white shadow-md transform scale-105'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          No
        </button>
      </div>
    </div>
  );
};
