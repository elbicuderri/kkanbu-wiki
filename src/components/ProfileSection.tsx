import type { ProfileSection as SectionType } from '../types';
import HeartButton from './HeartButton';

interface ProfileSectionProps {
  section: SectionType;
  onHeart: () => void;
}

export default function ProfileSection({ section, onHeart }: ProfileSectionProps) {
  return (
    <div className="mb-6">
      <div className="section-title">{section.title}</div>
      {section.imageUrl && (
        <img
          src={section.imageUrl}
          alt={section.title}
          className="w-full rounded-xl mb-3 object-cover max-h-48"
        />
      )}
      <p className="text-sm leading-relaxed text-ktext whitespace-pre-wrap mb-3">
        {section.content}
      </p>
      <div className="flex justify-end">
        <HeartButton count={section.hearts} hearted={section.heartedByMe} onToggle={onHeart} />
      </div>
    </div>
  );
}
