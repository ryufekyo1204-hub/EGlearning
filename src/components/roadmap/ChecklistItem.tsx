import { Check } from 'lucide-react';

interface ChecklistItemProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
}

export function ChecklistItem({ label, checked, onToggle }: ChecklistItemProps) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-3 w-full text-left py-2 group"
    >
      <div
        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${
          checked
            ? 'bg-emerald-500 border-emerald-500'
            : 'border-gray-300 group-hover:border-emerald-400'
        }`}
      >
        {checked && <Check size={14} className="text-white" />}
      </div>
      <span
        className={`text-sm transition-colors ${
          checked ? 'text-gray-400 line-through' : 'text-gray-700'
        }`}
      >
        {label}
      </span>
    </button>
  );
}
