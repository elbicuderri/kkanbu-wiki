import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/appStore';
import type { InfoField, ProfileSection } from '../types';
import { ArrowLeft, Plus, Trash2, ChevronUp, ChevronDown, Check } from 'lucide-react';

export default function ProfileEditPage() {
  const { spaceId = 'space-1', userId = '' } = useParams();
  const navigate = useNavigate();
  const currentUserId = useAppStore((s) => s.currentUserId);
  const profile = useAppStore((s) => s.getProfile(userId));
  const saveProfile = useAppStore((s) => s.saveProfile);

  const [activeTab, setActiveTab] = useState<'info' | 'sections'>('info');
  const [fields, setFields] = useState<InfoField[]>(profile?.infoFields ?? []);
  const [sections, setSections] = useState<ProfileSection[]>(profile?.sections ?? []);
  const [saved, setSaved] = useState(false);

  // only owner can edit
  if (currentUserId !== userId) {
    return (
      <div className="app-shell flex flex-col items-center justify-center gap-3 px-6">
        <span className="text-3xl">🔒</span>
        <p className="text-ktextMid text-sm text-center">내 프로필만 편집할 수 있어요</p>
        <button onClick={() => navigate(-1)} className="btn-outline">돌아가기</button>
      </div>
    );
  }

  if (!profile) return null;

  // --- field helpers ---
  const updateField = (id: string, key: keyof InfoField, val: string | boolean) =>
    setFields((prev) => prev.map((f) => (f.id === id ? { ...f, [key]: val } : f)));
  const removeField = (id: string) => setFields((prev) => prev.filter((f) => f.id !== id));
  const addField = () =>
    setFields((prev) => [
      ...prev,
      { id: `f-${Date.now()}`, label: '', value: '', visible: true },
    ]);
  const moveField = (idx: number, dir: -1 | 1) => {
    const next = [...fields];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setFields(next);
  };

  // --- section helpers ---
  const updateSection = (id: string, key: keyof ProfileSection, val: string) =>
    setSections((prev) => prev.map((s) => (s.id === id ? { ...s, [key]: val } : s)));
  const removeSection = (id: string) => setSections((prev) => prev.filter((s) => s.id !== id));
  const addSection = () =>
    setSections((prev) => [
      ...prev,
      { id: `s-${Date.now()}`, title: '새 섹션', content: '', hearts: 0, heartedByMe: false },
    ]);
  const moveSection = (idx: number, dir: -1 | 1) => {
    const next = [...sections];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setSections(next);
  };
  const handleImageUpload = (sectionId: string, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const url = e.target?.result as string;
      setSections((prev) => prev.map((s) => (s.id === sectionId ? { ...s, imageUrl: url } : s)));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    saveProfile(userId, fields, sections);
    setSaved(true);
    setTimeout(() => {
      navigate(`/space/${spaceId}/profile/${userId}`);
    }, 700);
  };

  return (
    <div className="app-shell pb-28">
      {/* top bar */}
      <div className="flex items-center justify-between px-4 pt-12 pb-3">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full active:bg-pinkSoft">
          <ArrowLeft size={20} color="#B59AB5" />
        </button>
        <h1 className="font-gaegu text-xl text-ktext">내 문서 꾸미기</h1>
        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium active:scale-95 transition-all"
          style={{ background: saved ? '#D5F5EF' : '#C9A8E8', color: saved ? '#3D8B7A' : 'white' }}
        >
          {saved ? <><Check size={14} /> 저장됨</> : '저장'}
        </button>
      </div>

      {/* tabs */}
      <div className="flex px-4 gap-2 mb-4">
        {(['info', 'sections'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="px-4 py-2 rounded-xl text-sm font-medium transition-all active:scale-95"
            style={{
              background: activeTab === tab ? '#C9A8E8' : '#F5EEFF',
              color: activeTab === tab ? 'white' : '#9A7ABB',
            }}
          >
            {tab === 'info' ? '기본 정보표' : '섹션 편집'}
          </button>
        ))}
      </div>

      <div className="px-4 space-y-3">
        {activeTab === 'info' && (
          <>
            {fields.map((field, idx) => (
              <div
                key={field.id}
                className="p-3 rounded-2xl space-y-2"
                style={{ background: 'white', border: '1px solid #E8D5E8' }}
              >
                <div className="flex items-center gap-2">
                  <input
                    value={field.label}
                    onChange={(e) => updateField(field.id, 'label', e.target.value)}
                    placeholder="항목명"
                    className="flex-1 text-xs px-2 py-1.5 rounded-lg outline-none"
                    style={{ background: '#F5EEFF', color: '#7A5A7A' }}
                  />
                  <input
                    value={field.value}
                    onChange={(e) => updateField(field.id, 'value', e.target.value)}
                    placeholder="내용"
                    className="flex-1 text-xs px-2 py-1.5 rounded-lg outline-none"
                    style={{ background: '#FAFAFA', color: '#3D2B3D', border: '1px solid #E8D5E8' }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    <button onClick={() => moveField(idx, -1)} disabled={idx === 0} className="p-1 rounded disabled:opacity-30">
                      <ChevronUp size={14} color="#B59AB5" />
                    </button>
                    <button onClick={() => moveField(idx, 1)} disabled={idx === fields.length - 1} className="p-1 rounded disabled:opacity-30">
                      <ChevronDown size={14} color="#B59AB5" />
                    </button>
                  </div>
                  <label className="flex items-center gap-1.5 text-xs text-ktextLight cursor-pointer">
                    <input
                      type="checkbox"
                      checked={field.visible}
                      onChange={(e) => updateField(field.id, 'visible', e.target.checked)}
                      className="accent-lavenderDeep"
                    />
                    표시
                  </label>
                  <button onClick={() => removeField(field.id)} className="p-1 text-ktextLight hover:text-red-400 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
            <button
              onClick={addField}
              className="w-full py-3 rounded-2xl text-sm font-medium flex items-center justify-center gap-2 transition-all active:scale-95"
              style={{ background: '#F5EEFF', color: '#9A7ABB', border: '1px dashed #C9A8E8' }}
            >
              <Plus size={15} /> 항목 추가
            </button>
          </>
        )}

        {activeTab === 'sections' && (
          <>
            {sections.map((section, idx) => (
              <div
                key={section.id}
                className="p-4 rounded-2xl space-y-3"
                style={{ background: 'white', border: '1px solid #E8D5E8' }}
              >
                <div className="flex items-center gap-2">
                  <input
                    value={section.title}
                    onChange={(e) => updateSection(section.id, 'title', e.target.value)}
                    placeholder="섹션 제목"
                    className="flex-1 font-gaegu text-base px-2 py-1 rounded-lg outline-none border-b-2"
                    style={{ borderColor: '#E8D5F5', color: '#3D2B3D', background: 'transparent' }}
                  />
                  <div className="flex gap-0.5">
                    <button onClick={() => moveSection(idx, -1)} disabled={idx === 0} className="p-1 disabled:opacity-30">
                      <ChevronUp size={14} color="#B59AB5" />
                    </button>
                    <button onClick={() => moveSection(idx, 1)} disabled={idx === sections.length - 1} className="p-1 disabled:opacity-30">
                      <ChevronDown size={14} color="#B59AB5" />
                    </button>
                    <button onClick={() => removeSection(section.id)} className="p-1 text-ktextLight hover:text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <textarea
                  value={section.content}
                  onChange={(e) => updateSection(section.id, 'content', e.target.value)}
                  placeholder="이 섹션에 대해 자유롭게 써보세요..."
                  rows={4}
                  className="w-full text-sm px-3 py-2.5 rounded-xl outline-none resize-none leading-relaxed"
                  style={{ background: '#FAFAFA', border: '1px solid #E8D5E8', color: '#3D2B3D' }}
                />
                {/* image upload */}
                <div>
                  {section.imageUrl ? (
                    <div className="relative">
                      <img src={section.imageUrl} alt="section" className="w-full rounded-xl max-h-36 object-cover" />
                      <button
                        onClick={() => setSections((prev) => prev.map((s) => s.id === section.id ? { ...s, imageUrl: undefined } : s))}
                        className="absolute top-2 right-2 bg-white rounded-full p-1 shadow"
                      >
                        <Trash2 size={12} color="#E8829A" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs text-ktextLight cursor-pointer transition-all"
                      style={{ border: '1px dashed #E8D5E8' }}>
                      📷 사진 추가 (1장)
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleImageUpload(section.id, file);
                        }}
                      />
                    </label>
                  )}
                </div>
              </div>
            ))}
            <button
              onClick={addSection}
              className="w-full py-3 rounded-2xl text-sm font-medium flex items-center justify-center gap-2 transition-all active:scale-95"
              style={{ background: '#F5EEFF', color: '#9A7ABB', border: '1px dashed #C9A8E8' }}
            >
              <Plus size={15} /> 섹션 추가
            </button>
          </>
        )}
      </div>
    </div>
  );
}
