import { useParams } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { MOCK_USERS, MOCK_SPACE } from '../data/mockData';
import MemberCard from '../components/MemberCard';
import Navbar from '../components/Navbar';
import { Users, Link2 } from 'lucide-react';
import { useState } from 'react';

export default function SpaceHomePage() {
  const { spaceId = 'space-1' } = useParams();
  const profiles = useAppStore((s) => s.profiles);
  const currentUserId = useAppStore((s) => s.currentUserId);
  const [copied, setCopied] = useState(false);

  const spaceProfiles = profiles.filter((p) => p.spaceId === spaceId);
  const members = MOCK_USERS.filter((u) => MOCK_SPACE.memberIds.includes(u.id));

  const handleCopyInvite = () => {
    navigator.clipboard.writeText(MOCK_SPACE.inviteCode).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // recent hearts across all sections
  const hotSections = spaceProfiles
    .flatMap((p) =>
      p.sections.map((s) => ({
        ...s,
        ownerNickname: MOCK_USERS.find((u) => u.id === p.userId)?.nickname ?? '',
        ownerAvatar: MOCK_USERS.find((u) => u.id === p.userId)?.avatar ?? '🌸',
        userId: p.userId,
        spaceId,
      }))
    )
    .sort((a, b) => b.hearts - a.hearts)
    .slice(0, 3);

  return (
    <div className="app-shell pb-24">
      {/* header */}
      <div
        className="px-5 pt-12 pb-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #F5EEFF 0%, #FFE4EE 100%)' }}
      >
        <div className="absolute top-2 right-2 text-3xl opacity-20 pointer-events-none select-none">✨</div>
        <div className="absolute bottom-2 left-4 text-2xl opacity-15 pointer-events-none select-none">💜</div>
        <p className="text-xs text-lavenderDeep font-medium mb-1 tracking-wide uppercase">Private Space</p>
        <h1 className="font-gaegu text-2xl text-ktext font-bold mb-1">{MOCK_SPACE.name}</h1>
        <p className="text-sm text-ktextMid mb-4">{MOCK_SPACE.description}</p>
        <button
          onClick={handleCopyInvite}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all active:scale-95"
          style={{ background: 'white', color: '#9A7ABB', border: '1px solid #E8D5F5' }}
        >
          <Link2 size={12} />
          {copied ? '복사됨 ✓' : `초대 코드: ${MOCK_SPACE.inviteCode}`}
        </button>
      </div>

      <div className="px-4 py-5 space-y-6">
        {/* members */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Users size={14} color="#C9A8E8" />
            <span className="text-sm font-medium text-ktextMid">
              멤버 · {members.length}명
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {members.map((user) => {
              const profile = spaceProfiles.find((p) => p.userId === user.id);
              if (!profile) return null;
              return (
                <MemberCard key={user.id} user={user} profile={profile} spaceId={spaceId} />
              );
            })}
          </div>
        </section>

        {/* hot sections */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm">🔥</span>
            <span className="text-sm font-medium text-ktextMid">인기 섹션</span>
          </div>
          <div className="space-y-2">
            {hotSections.map((section) => (
              <div
                key={section.id}
                className="flex items-start gap-3 p-3 rounded-xl"
                style={{ background: 'white', border: '1px solid #E8D5E8' }}
              >
                <span className="text-lg mt-0.5">{section.ownerAvatar}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-xs font-medium text-lavenderDeep">{section.ownerNickname}</span>
                    <span className="text-xs text-ktextLight">·</span>
                    <span className="text-xs text-ktextLight">{section.title}</span>
                  </div>
                  <p className="text-xs text-ktextMid line-clamp-2 leading-relaxed">
                    {section.content}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="text-xs">💜</span>
                  <span className="text-xs text-ktextLight">{section.hearts}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Navbar spaceId={spaceId} currentUserId={currentUserId} />
    </div>
  );
}
