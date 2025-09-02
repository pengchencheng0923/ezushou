import React, { useState, useRef, useEffect } from 'react';
import type { ReminderTargetRole } from '../../types';

interface MultiSelectDropdownProps {
  options: ReminderTargetRole[];
  selectedOptions: string[];
  setSelectedOptions: (selected: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
}

const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({ options, selectedOptions, setSelectedOptions, placeholder = 'Select...', disabled = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [wrapperRef]);

  const handleToggleOption = (optionName: string) => {
    if (selectedOptions.includes(optionName)) {
      setSelectedOptions(selectedOptions.filter(item => item !== optionName));
    } else {
      setSelectedOptions([...selectedOptions, optionName]);
    }
  };

  const displayValue = selectedOptions.length > 0
    ? options.filter(o => selectedOptions.includes(o.name)).map(o => o.name).join(', ')
    : placeholder;

  return (
    <div className={`relative ${disabled ? 'opacity-50' : ''}`} ref={wrapperRef}>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`w-full bg-white border border-slate-300 rounded-md shadow-sm pl-3 pr-10 py-2 text-left sm:text-base ${disabled ? 'cursor-not-allowed bg-slate-50' : 'cursor-default focus:outline-none focus:ring-2 focus:ring-red-500'}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={`block truncate ${selectedOptions.length === 0 ? 'text-slate-400' : 'text-slate-800'}`}>{displayValue}</span>
        <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
          <i className="fas fa-sort text-slate-400"></i>
        </span>
      </button>

      {isOpen && !disabled && (
        <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
          {options.map((option) => (
            <div
              key={option.id}
              onClick={() => handleToggleOption(option.name)}
              className="cursor-pointer select-none relative py-2 pl-10 pr-4 text-slate-900 hover:bg-red-100 hover:text-red-900"
            >
              <span className={`absolute inset-y-0 left-0 flex items-center pl-3 ${selectedOptions.includes(option.name) ? 'text-red-600' : 'text-transparent'}`}>
                <i className="fas fa-check"></i>
              </span>
              <span className={`font-normal block truncate ${selectedOptions.includes(option.name) ? 'font-semibold' : 'font-normal'}`}>
                {option.name}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;
