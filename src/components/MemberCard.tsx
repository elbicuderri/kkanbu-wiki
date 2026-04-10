import { useNavigate } from 'react-router-dom';
import type { User, Profile } from '../types';

interface MemberCardProps {
  user: User;
  profile: Profile;
  spaceId: string;
}

export default function MemberCard({ user, profile, spaceId }: MemberCardProps) {
  const navigate = useNavigate();
  const totalHearts = profile.sections.reduce((sum, s) => sum + s.hearts, 0);

  return (
    <button
      onClick={() => navigate(`/space/${spaceId}/profile/${user.id}`)}
      className="flex flex-col items-center gap-2 p-4 rounded-2xl transition-all active:scale-95"
      style={{ background: 'white', border: '1px solid #E8D5E8', boxShadow: '0 2px 12px rgba(180,130,180,0.10)' }}
    >
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
        style={{ background: '#F5EEFF' }}
      >
        {user.avatar}
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-ktext leading-tight">{user.nickname}</p>
        <p className="text-xs text-ktextLight mt-0.5">💜 {totalHearts}</p>
      </div>
      {profile.sections[0] && (
        <p className="text-xs text-ktextMid text-center line-clamp-2 leading-snug">
          {profile.sections[0].content}
        </p>
      )}
    </button>
  );
}
