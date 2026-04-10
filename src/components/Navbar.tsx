import { useLocation, useNavigate } from 'react-router-dom';
import { Home, User, Edit3 } from 'lucide-react';

interface NavbarProps {
  spaceId: string;
  currentUserId: string;
}

export default function Navbar({ spaceId, currentUserId }: NavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { icon: Home, label: '홈', path: `/space/${spaceId}` },
    { icon: User, label: '내 프로필', path: `/space/${spaceId}/profile/${currentUserId}` },
    { icon: Edit3, label: '편집', path: `/space/${spaceId}/profile/${currentUserId}/edit` },
  ];

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-mobile z-50"
      style={{ background: 'rgba(255,248,245,0.92)', backdropFilter: 'blur(12px)', borderTop: '1px solid #E8D5E8' }}
    >
      <div className="flex">
        {tabs.map(({ icon: Icon, label, path }) => {
          const active = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex-1 flex flex-col items-center gap-1 py-3 transition-all active:scale-90"
            >
              <Icon size={20} color={active ? '#C9A8E8' : '#B59AB5'} strokeWidth={active ? 2.5 : 1.5} />
              <span className="text-xs" style={{ color: active ? '#C9A8E8' : '#B59AB5', fontWeight: active ? 600 : 400 }}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
