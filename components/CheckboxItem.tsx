import React from 'react';
import { Check } from 'lucide-react';

interface CheckboxItemProps {
  label: string;
  checked: boolean;
  onChange: () => void;
  isCustom?: boolean;
}

export const CheckboxItem: React.FC<CheckboxItemProps> = ({ label, checked, onChange, isCustom }) => {
  return (
    <div 
      onClick={onChange}
      className={`
        flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all duration-200 select-none
        ${checked 
          ? 'bg-primary-50 border-primary-500 shadow-sm' 
          : 'bg-white border-gray-200 hover:border-gray-300'}
      `}
    >
      <div className={`
        flex-shrink-0 w-6 h-6 rounded border flex items-center justify-center transition-colors mt-0.5
        ${checked ? 'bg-primary-500 border-primary-500' : 'bg-white border-gray-300'}
      `}>
        {checked && <Check size={16} className="text-white" />}
      </div>
      <span className={`text-sm md:text-base ${checked ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>
        {label}
      </span>
    </div>
  );
};
