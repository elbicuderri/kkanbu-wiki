import { Heart } from 'lucide-react';
import { useState } from 'react';

interface HeartButtonProps {
  count: number;
  hearted: boolean;
  onToggle: () => void;
}

export default function HeartButton({ count, hearted, onToggle }: HeartButtonProps) {
  const [anim, setAnim] = useState(false);

  const handleClick = () => {
    setAnim(true);
    setTimeout(() => setAnim(false), 350);
    onToggle();
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-1 px-3 py-1.5 rounded-full transition-all active:scale-90"
      style={{
        background: hearted ? '#FFE4EE' : '#F5F0FA',
        border: `1px solid ${hearted ? '#F9B8D0' : '#E8D5E8'}`,
      }}
    >
      <Heart
        size={14}
        className={anim ? 'heart-pop' : ''}
        fill={hearted ? '#F9B8D0' : 'none'}
        stroke={hearted ? '#E8829A' : '#B59AB5'}
      />
      <span className="text-xs font-medium" style={{ color: hearted ? '#E8829A' : '#B59AB5' }}>
        {count}
      </span>
    </button>
  );
}
