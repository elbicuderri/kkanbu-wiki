import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { MOCK_USERS } from '../data/mockData';
import { ArrowLeft, Send } from 'lucide-react';

export default function WriteYedamPage() {
  const { spaceId = 'space-1', userId = '' } = useParams();
  const navigate = useNavigate();
  const currentUserId = useAppStore((s) => s.currentUserId);
  const followState = useAppStore((s) => s.followStates[userId] ?? 'none');
  const addYedam = useAppStore((s) => s.addYedam);
  const currentUser = MOCK_USERS.find((u) => u.id === currentUserId);
  const targetUser = MOCK_USERS.find((u) => u.id === userId);
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isMutual = followState === 'mutual';

  if (!isMutual) {
    return (
      <div className="app-shell flex flex-col items-center justify-center gap-4 px-6">
        <span className="text-4xl">🔒</span>
        <p className="font-gaegu text-xl text-ktext">여담은 맞팔 친구만 쓸 수 있어요</p>
        <p className="text-sm text-ktextLight text-center">
          {targetUser?.nickname}님과 서로 팔로우하면 여담을 남길 수 있어요
        </p>
        <button onClick={() => navigate(-1)} className="btn-outline mt-2">돌아가기</button>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="app-shell flex flex-col items-center justify-center gap-4 px-6">
        <span className="text-4xl">💜</span>
        <p className="font-gaegu text-2xl text-ktext">여담이 등록됐어요!</p>
        <p className="text-sm text-ktextLight">{targetUser?.nickname}님의 문서에 추가됐어요</p>
        <button
          onClick={() => navigate(`/space/${spaceId}/profile/${userId}`)}
          className="btn-primary mt-2"
        >
          프로필로 돌아가기
        </button>
      </div>
    );
  }

  const handleSubmit = () => {
    if (!text.trim()) return;
    addYedam(userId, {
      id: `y-${Date.now()}`,
      authorId: currentUserId,
      authorNickname: currentUser?.nickname ?? '익명',
      content: text.trim(),
      createdAt: new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\. /g, '.').replace('.', '').slice(0, -1),
    });
    setSubmitted(true);
  };

  return (
    <div className="app-shell">
      {/* top bar */}
      <div className="flex items-center gap-3 px-4 pt-12 pb-3">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full active:bg-pinkSoft">
          <ArrowLeft size={20} color="#B59AB5" />
        </button>
        <h1 className="font-gaegu text-xl text-ktext">여담 쓰기</h1>
      </div>

      <div className="px-5 pt-6 flex flex-col gap-6">
        {/* target profile header */}
        <div
          className="flex items-center gap-3 p-4 rounded-2xl"
          style={{ background: 'linear-gradient(135deg, #F5EEFF, #FFE4EE)', border: '1px solid #E8D5F5' }}
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-2xl shrink-0"
            style={{ background: 'white' }}
          >
            {targetUser?.avatar}
          </div>
          <div>
            <p className="text-sm font-medium text-ktext">{targetUser?.nickname}</p>
            <p className="text-xs text-ktextLight">님에 대한 여담을 남겨보세요</p>
          </div>
        </div>

        {/* hint examples */}
        <div>
          <p className="text-xs text-ktextLight mb-2">이런 것들을 써보세요 💜</p>
          <div className="flex flex-wrap gap-2">
            {['친해지면 이런 모습이 있어요', '이럴 때 진짜 귀여워요', '이것만큼은 인정해요', '의외의 모습'].map((hint) => (
              <button
                key={hint}
                onClick={() => setText((prev) => prev ? prev + ' ' + hint : hint)}
                className="text-xs px-3 py-1.5 rounded-full"
                style={{ background: '#F5EEFF', color: '#9A7ABB', border: '1px solid #E8D5F5' }}
              >
                {hint}
              </button>
            ))}
          </div>
        </div>

        {/* text input */}
        <div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`${targetUser?.nickname}님에 대해 솔직하게 써보세요.\n문서의 일부로 남게 될 거예요 ✨`}
            rows={5}
            maxLength={200}
            className="w-full text-sm px-4 py-3.5 rounded-2xl outline-none resize-none leading-relaxed"
            style={{ background: 'white', border: '1px solid #E8D5E8', color: '#3D2B3D' }}
          />
          <p className="text-right text-xs text-ktextLight mt-1">{text.length}/200</p>
        </div>

        {/* preview */}
        {text.trim() && (
          <div>
            <p className="text-xs text-ktextLight mb-2">미리보기</p>
            <div
              className="px-4 py-3 rounded-xl italic text-sm"
              style={{ background: '#F9F0FF', border: '1px solid #E8D5F5' }}
            >
              <p className="text-ktext leading-relaxed">"{text}"</p>
              <p className="text-xs text-ktextLight mt-2">— {currentUser?.nickname}</p>
            </div>
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={!text.trim()}
          className="w-full py-3.5 rounded-2xl text-white font-medium flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-40"
          style={{ background: '#C9A8E8' }}
        >
          <Send size={15} />
          여담 등록하기
        </button>
      </div>
    </div>
  );
}
