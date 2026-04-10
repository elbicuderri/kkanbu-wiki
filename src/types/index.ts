export interface User {
  id: string;
  nickname: string;
  avatar: string; // emoji or image url
  bio: string;
}

export interface Space {
  id: string;
  name: string;
  description: string;
  inviteCode: string;
  memberIds: string[];
}

export interface InfoField {
  id: string;
  label: string;
  value: string;
  visible: boolean;
}

export interface ProfileSection {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  hearts: number;
  heartedByMe: boolean;
}

export interface Yedam {
  id: string;
  authorId: string;
  authorNickname: string;
  content: string;
  createdAt: string;
}

export interface Profile {
  userId: string;
  spaceId: string;
  coverImage?: string;
  infoFields: InfoField[];
  sections: ProfileSection[];
  yedam: Yedam[];
}

export type FollowState = 'none' | 'following' | 'mutual' | 'blocked';
