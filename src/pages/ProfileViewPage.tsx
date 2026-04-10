import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { MOCK_USERS } from '../data/mockData';
import InfoTable from '../components/InfoTable';
import ProfileSectionComp from '../components/ProfileSection';
import YedamBlock from '../components/YedamBlock';
import FollowButton from '../components/FollowButton';
import Navbar from '../components/Navbar';
import { ArrowLeft, Edit3, MessageSquarePlus } from 'lucide-react';

export default function ProfileViewPage() {
  const { spaceId = 'space-1', userId = '' } = useParams();
  const navigate = useNavigate();

  const currentUserId = useAppStore((s) => s.currentUserId);
  const followStates = useAppStore((s) => s.followStates);
  const toggleFollow = useAppStore((s) => s.toggleFollow);
  const toggleHeart = useAppStore((s) => s.toggleHeart);
  const deleteYedam = useAppStore((s) => s.deleteYedam);
  const profile = useAppStore((s) => s.getProfile(userId));

  const user = MOCK_USERS.find((u) => u.id === userId);
  const isOwner = currentUserId === userId;
  const followState = followStates[userId] ?? 'none';
  const isMutual = followState === 'mutual';

  if (!user || !profile) {
    return (
      <div className="app-shell flex items-center justify-center">
        <p className="text-ktextLight">프로필을 찾을 수 없어요 🥲</p>
      </div>
    );
  }

  return (
    <div className="app-shell pb-28">
      {/* top bar */}
      <div className="flex items-center justify-between px-4 pt-12 pb-3">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full active:bg-pinkSoft transition-colors">
          <ArrowLeft size={20} color="#B59AB5" />
        </button>
        {isOwner && (
          <button
            onClick={() => navigate(`/space/${spaceId}/profile/${userId}/edit`)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium active:scale-95 transition-all"
            style={{ background: '#F5EEFF', color: '#9A7ABB' }}
          >
            <Edit3 size={14} />
            내 문서 꾸미기
          </button>
        )}
      </div>

      {/* profile hero */}
      <div className="text-center px-5 pb-5">
        {/* avatar */}
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center text-5xl mx-auto mb-3 shadow-soft"
          style={{ background: 'linear-gradient(135deg, #F5EEFF, #FFE4EE)' }}
        >
          {user.avatar}
        </div>

        <h2 className="font-gaegu text-2xl text-ktext font-bold">{user.nickname}</h2>
        <p className="text-sm text-ktextMid mt-1 leading-relaxed">{user.bio}</p>

        {/* follow / yedam buttons */}
        {!isOwner && (
          <div className="flex items-center justify-center gap-3 mt-4">
            <FollowButton state={followState} onToggle={() => toggleFollow(userId)} />
            {isMutual && (
              <button
                onClick={() => navigate(`/space/${spaceId}/profile/${userId}/yedam`)}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium active:scale-95 transition-all"
                style={{ background: '#FFE4EE', color: '#E8829A', border: '1px solid #F9B8D0' }}
              >
                <MessageSquarePlus size={14} />
                여담 쓰기
              </button>
            )}
          </div>
        )}

        {/* follow hint */}
        {!isOwner && !isMutual && (
          <p className="text-xs text-ktextLight mt-3">
            {followState === 'following' ? '상대방이 맞팔하면 여담을 쓸 수 있어요 💜' : '팔로우하고 여담을 써보세요!'}
          </p>
        )}
      </div>

      <div className="px-4 space-y-5">
        {/* info table */}
        {profile.infoFields.filter((f) => f.visible && f.value).length > 0 && (
          <section>
            <div className="section-title">기본 정보</div>
            <InfoTable fields={profile.infoFields} />
          </section>
        )}

        {/* sections */}
        {profile.sections.map((section) => (
          <ProfileSectionComp
            key={section.id}
            section={section}
            onHeart={() => toggleHeart(userId, section.id)}
          />
        ))}

        {/* yedam */}
        {(profile.yedam.length > 0 || isMutual) && (
          <section>
            <div className="section-title">여담</div>
            {profile.yedam.length === 0 ? (
              <p className="text-sm text-ktextLight italic text-center py-4">
                아직 여담이 없어요. 맞팔 친구가 글을 남기면 여기에 보여요.
              </p>
            ) : (
              profile.yedam.map((y) => (
                <YedamBlock
                  key={y.id}
                  yedam={y}
                  canDelete={isOwner || y.authorId === currentUserId}
                  onDelete={() => deleteYedam(userId, y.id)}
                />
              ))
            )}
            {isMutual && !isOwner && (
              <button
                onClick={() => navigate(`/space/${spaceId}/profile/${userId}/yedam`)}
                className="w-full mt-2 py-3 rounded-2xl text-sm font-medium transition-all active:scale-95"
                style={{ background: '#F5EEFF', color: '#9A7ABB', border: '1px dashed #C9A8E8' }}
              >
                + 여담 남기기
              </button>
            )}
          </section>
        )}
      </div>

      <Navbar spaceId={spaceId} currentUserId={currentUserId} />
    </div>
  );
}
