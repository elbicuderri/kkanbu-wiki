import type { Yedam } from '../types';
import { Trash2 } from 'lucide-react';

interface YedamBlockProps {
  yedam: Yedam;
  canDelete: boolean;
  onDelete: () => void;
}

export default function YedamBlock({ yedam, canDelete, onDelete }: YedamBlockProps) {
  return (
    <div
      className="rounded-xl px-4 py-3 mb-3 relative"
      style={{ background: '#F9F0FF', border: '1px solid #E8D5F5' }}
    >
      <p className="text-sm leading-relaxed text-ktext italic mb-2">"{yedam.content}"</p>
      <div className="flex items-center justify-between">
        <span className="text-xs text-ktextLight">— {yedam.authorNickname} · {yedam.createdAt}</span>
        {canDelete && (
          <button
            onClick={onDelete}
            className="text-ktextLight hover:text-red-400 transition-colors p-1"
          >
            <Trash2 size={12} />
          </button>
        )}
      </div>
    </div>
  );
}
