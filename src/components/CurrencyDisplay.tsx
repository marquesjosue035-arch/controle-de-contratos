import React, { useState } from 'react';
import { formatCurrency, formatCompactCurrency, cn } from '../lib/utils';

interface CurrencyDisplayProps {
  value: number;
  className?: string;
  labelClassName?: string;
  compactThreshold?: number;
  allowToggle?: boolean;
}

export function CurrencyDisplay({ 
  value, 
  className, 
  labelClassName,
  compactThreshold = 100000,
  allowToggle = true 
}: CurrencyDisplayProps) {
  const [isCompact, setIsCompact] = useState(value >= compactThreshold);

  const toggleMode = () => {
    if (allowToggle) {
      setIsCompact(!isCompact);
    }
  };

  const displayValue = isCompact ? formatCompactCurrency(value) : formatCurrency(value);
  
  // Split the value to allow breaking after R$
  const parts = displayValue.split(' ');
  const currencySymbol = parts[0]; // R$
  const amount = parts.slice(1).join(' ');

  return (
    <div 
      className={cn(
        "flex flex-col items-center justify-center w-full overflow-hidden text-center",
        allowToggle && "cursor-pointer select-none",
        className
      )}
      onClick={toggleMode}
      title={allowToggle ? "Clique para alternar entre formato completo e resumido" : undefined}
    >
      <div 
        className={cn(
          "font-black tracking-tighter leading-tight w-full break-words overflow-wrap-anywhere",
          labelClassName
        )}
        style={{
          fontSize: 'clamp(1.25rem, 5vw, 2.5rem)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        <span className="whitespace-nowrap">{currencySymbol}</span>
        <span className="inline-block ml-1">{amount}</span>
      </div>
    </div>
  );
}
