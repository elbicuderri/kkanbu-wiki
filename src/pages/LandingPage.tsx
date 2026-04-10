import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import { MOCK_SPACE } from '../data/mockData';
import { Sparkles, Lock } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  const setJoined = useAppStore((s) => s.setJoined);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleJoin = () => {
    setError('');
    if (code.trim().toUpperCase() === MOCK_SPACE.inviteCode) {
      setLoading(true);
      setTimeout(() => {
        setJoined(true);
        navigate(`/space/${MOCK_SPACE.id}`);
      }, 900);
    } else {
      setError('초대 코드가 올바르지 않아요 🥲');
    }
  };

  const handleDemo = () => {
    setLoading(true);
    setTimeout(() => {
      setJoined(true);
      navigate(`/space/${MOCK_SPACE.id}`);
    }, 700);
  };

  return (
    <div className="app-shell min-h-dvh flex flex-col relative overflow-hidden">
      {/* background blobs */}
      <div
        className="absolute top-[-60px] right-[-60px] w-64 h-64 rounded-full opacity-40 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #E8D5F5 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[120px] left-[-80px] w-72 h-72 rounded-full opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FFE4EE 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[35%] left-[30%] w-48 h-48 rounded-full opacity-25 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #D5E8F5 0%, transparent 70%)' }}
      />

      <div className="flex-1 flex flex-col justify-center px-6 pt-16 pb-8 gap-10">
        {/* hero */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6"
            style={{ background: '#F5EEFF', color: '#9A7ABB', border: '1px solid #E8D5F5' }}>
            <Lock size={11} />
            초대받은 사람만 입장 가능
          </div>

          <h1 className="font-gaegu text-4xl text-ktext leading-tight mb-3">
            깐부위키
          </h1>
          <p className="text-ktextMid text-base leading-relaxed font-noto mb-2">
            나를 아이돌 나무위키처럼<br />
            꾸미는 가장 쉬운 방법
          </p>
          <p className="text-ktextLight text-sm">
            우리끼리만 보는 아이돌 프로필 위키 ✨
          </p>
        </div>

        {/* features */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { emoji: '📋', text: '아이돌형 기본 정보표' },
            { emoji: '✏️', text: '자유로운 섹션 편집' },
            { emoji: '💜', text: '하트 반응' },
            { emoji: '🔒', text: '우리끼리만 공간' },
          ].map(({ emoji, text }) => (
            <div
              key={text}
              className="flex items-center gap-2 px-3 py-3 rounded-xl text-sm text-ktextMid"
              style={{ background: 'white', border: '1px solid #E8D5E8' }}
            >
              <span className="text-lg">{emoji}</span>
              <span className="leading-tight text-xs">{text}</span>
            </div>
          ))}
        </div>

        {/* invite form */}
        <div className="flex flex-col gap-3">
          <div className="relative">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
              placeholder="초대 코드를 입력하세요"
              className="w-full px-4 py-3.5 rounded-2xl text-sm outline-none font-noto"
              style={{
                background: 'white',
                border: '1px solid #E8D5E8',
                color: '#3D2B3D',
              }}
            />
            {error && <p className="text-xs text-red-400 mt-1.5 pl-1">{error}</p>}
          </div>

          <button
            onClick={handleJoin}
            disabled={loading || !code.trim()}
            className="w-full py-3.5 rounded-2xl text-white font-medium text-sm transition-all active:scale-95 disabled:opacity-50"
            style={{ background: '#C9A8E8' }}
          >
            {loading ? '입장 중...' : '초대 코드로 입장하기'}
          </button>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px" style={{ background: '#E8D5E8' }} />
            <span className="text-xs text-ktextLight">또는</span>
            <div className="flex-1 h-px" style={{ background: '#E8D5E8' }} />
          </div>

          <button
            onClick={handleDemo}
            disabled={loading}
            className="w-full py-3.5 rounded-2xl text-sm font-medium transition-all active:scale-95 flex items-center justify-center gap-2"
            style={{ background: '#F5EEFF', color: '#9A7ABB', border: '1px solid #E8D5F5' }}
          >
            <Sparkles size={14} />
            샘플 공간 체험하기
          </button>

          <p className="text-center text-xs text-ktextLight mt-1">
            힌트: 초대 코드는 <span className="font-medium text-lavenderDeep">KKANBU2024</span>
          </p>
        </div>
      </div>
    </div>
  );
}
