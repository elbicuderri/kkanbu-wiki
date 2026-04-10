import type { FollowState } from '../types';

interface FollowButtonProps {
  state: FollowState;
  onToggle: () => void;
}

const labels: Record<FollowState, string> = {
  none: '팔로우',
  following: '팔로잉 ✓',
  mutual: '맞팔 💜',
  blocked: '차단됨',
};

export default function FollowButton({ state, onToggle }: FollowButtonProps) {
  if (state === 'blocked') {
    return (
      <button className="btn-outline opacity-50 cursor-not-allowed" disabled>
        차단됨
      </button>
    );
  }

  const isMutual = state === 'mutual';
  const isFollowing = state === 'following';

  return (
    <button
      onClick={onToggle}
      className="px-4 py-1.5 rounded-full text-sm font-medium transition-all active:scale-95"
      style={{
        background: isMutual ? '#E8D5F5' : isFollowing ? '#F5EEFF' : '#C9A8E8',
        color: isMutual ? '#7A5A7A' : isFollowing ? '#9A7ABB' : 'white',
        border: `1px solid ${isMutual ? '#C9A8E8' : isFollowing ? '#C9A8E8' : 'transparent'}`,
      }}
    >
      {labels[state]}
    </button>
  );
}
