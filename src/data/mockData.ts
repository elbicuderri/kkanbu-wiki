import type { User, Space, Profile, Yedam } from '../types';

export const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    nickname: '캐럿하늘',
    avatar: '🌸',
    bio: '세븐틴 좋아하는 중2 🌙 ISFP • 세상을 좋아하는 사람',
  },
  {
    id: 'user-2',
    nickname: '밍구리',
    avatar: '🍓',
    bio: '아이돌은 인생이야 🩷 덕질하면서 살아요',
  },
  {
    id: 'user-3',
    nickname: '별하',
    avatar: '⭐',
    bio: '댄스부 1년차 🕺 좋아하는 거 생기면 파고드는 타입',
  },
  {
    id: 'user-4',
    nickname: '토리',
    avatar: '🐰',
    bio: '내성적인데 친해지면 시끄러움 😂',
  },
];

export const MOCK_SPACE: Space = {
  id: 'space-1',
  name: 'OO중학교 2학년 3반',
  description: '우리끼리만 보는 비공개 위키 ✨ 초대받은 사람만 입장 가능',
  inviteCode: 'KKANBU2024',
  memberIds: ['user-1', 'user-2', 'user-3', 'user-4'],
};

export const MOCK_YEDAM: Yedam[] = [
  {
    id: 'y-1',
    authorId: 'user-2',
    authorNickname: '밍구리',
    content: '처음엔 조용한데 친해지면 진짜 웃김. 리액션도 크고 에너지 넘침',
    createdAt: '2024.03.12',
  },
  {
    id: 'y-2',
    authorId: 'user-3',
    authorNickname: '별하',
    content: '세븐틴 얘기 나오면 발표 모드 됨. 갑자기 목소리 커지고 눈 빛남',
    createdAt: '2024.03.15',
  },
  {
    id: 'y-3',
    authorId: 'user-4',
    authorNickname: '토리',
    content: '사진 고를 때 진지함 진짜. 5분 동안 같은 사진 보는 거 봤음',
    createdAt: '2024.03.20',
  },
];

export const MOCK_PROFILES: Profile[] = [
  {
    userId: 'user-1',
    spaceId: 'space-1',
    coverImage: undefined,
    infoFields: [
      { id: 'f1', label: '본명', value: '강하늘 (가명)', visible: true },
      { id: 'f2', label: '활동명', value: '캐럿하늘', visible: true },
      { id: 'f3', label: '출생', value: '2009년 5월 27일 (만 14세)', visible: true },
      { id: 'f4', label: '출신', value: '서울특별시', visible: true },
      { id: 'f5', label: '학력', value: 'OO중학교 2학년', visible: true },
      { id: 'f6', label: 'MBTI', value: 'ISFP', visible: true },
      { id: 'f7', label: '최애 그룹', value: '세븐틴 (SEVENTEEN)', visible: true },
      { id: 'f8', label: '최애 멤버', value: '호시', visible: true },
      { id: 'f9', label: '별명', value: '하늘이, 캐럿하늘, 세븐틴 박사', visible: true },
      { id: 'f10', label: '팬덤명', value: '캐럿 🥕', visible: true },
      { id: 'f11', label: '대표색', value: '라벤더 보라색', visible: true },
      { id: 'f12', label: '취미', value: '세븐틴 영상 정주행, 사진 꾸미기', visible: true },
      { id: 'f13', label: '롤모델', value: '호시 선생님 🌟', visible: true },
      { id: 'f14', label: '좌우명', value: '좋아하는 거 생기면 끝까지 파기', visible: true },
      { id: 'f15', label: '신체', value: '162cm', visible: true },
    ],
    sections: [
      {
        id: 's1',
        title: '개요',
        content:
          '세븐틴을 좋아하는 중2 여학생. 조용해 보이지만 친해지면 웃기고 리액션이 크다. 좋아하는 게 생기면 끝까지 파는 타입으로, 현재 세븐틴 관련 지식은 반에서 1위다.',
        hearts: 24,
        heartedByMe: false,
      },
      {
        id: 's2',
        title: '데뷔 전',
        content:
          '초등학생 때부터 좋아하는 게 생기면 끝까지 파는 타입이었다. 3학년 때는 마인크래프트, 5학년 때는 그림 그리기에 빠졌다. 그리고 중학교 올라와서 세븐틴에 입덕하게 된다.',
        hearts: 11,
        heartedByMe: true,
      },
      {
        id: 's3',
        title: '캐럿이 된 계기',
        content:
          '친구가 보내준 세븐틴 Performance Team 무대 영상 하나 보고 바로 입덕함. "이 사람들 뭐야..." 하고 그날 밤을 새워서 모든 무대를 찾아봤다고 한다.',
        hearts: 31,
        heartedByMe: false,
      },
      {
        id: 's4',
        title: 'TMI',
        content:
          '시험기간만 되면 방 청소하고 싶어짐. 세븐틴 공식 굿즈는 모두 비닐 포장 그대로 보관 중. 최애 사진은 잠금화면·홈화면·배경화면 모두 호시. 급식 중에도 세븐틴 얘기 나오면 숟가락 내려놓고 설명 시작함.',
        hearts: 18,
        heartedByMe: false,
      },
    ],
    yedam: MOCK_YEDAM,
  },
  {
    userId: 'user-2',
    spaceId: 'space-1',
    infoFields: [
      { id: 'f1', label: '본명', value: '이민주 (가명)', visible: true },
      { id: 'f2', label: '활동명', value: '밍구리', visible: true },
      { id: 'f3', label: '출생', value: '2009년 9월 3일', visible: true },
      { id: 'f4', label: 'MBTI', value: 'ENFP', visible: true },
      { id: 'f5', label: '최애 그룹', value: 'BTS', visible: true },
      { id: 'f6', label: '별명', value: '밍구, 민주야', visible: true },
    ],
    sections: [
      {
        id: 's1',
        title: '개요',
        content: '덕질로 인생을 보내는 ENFP. 항상 에너지가 넘치고 친구들 사이에서 분위기 메이커다.',
        hearts: 15,
        heartedByMe: false,
      },
    ],
    yedam: [],
  },
  {
    userId: 'user-3',
    spaceId: 'space-1',
    infoFields: [
      { id: 'f1', label: '활동명', value: '별하', visible: true },
      { id: 'f2', label: 'MBTI', value: 'INFJ', visible: true },
      { id: 'f3', label: '취미', value: '댄스, 음악 듣기', visible: true },
    ],
    sections: [
      {
        id: 's1',
        title: '개요',
        content: '댄스부 1년차. 춤추는 걸 좋아하고 공연 영상 찾아보는 걸 즐긴다.',
        hearts: 9,
        heartedByMe: false,
      },
    ],
    yedam: [],
  },
  {
    userId: 'user-4',
    spaceId: 'space-1',
    infoFields: [
      { id: 'f1', label: '활동명', value: '토리', visible: true },
      { id: 'f2', label: 'MBTI', value: 'INTP', visible: true },
      { id: 'f3', label: '별명', value: '토끼, 토리야', visible: true },
    ],
    sections: [
      {
        id: 's1',
        title: '개요',
        content: '겉으로는 조용하지만 친해지면 제일 시끄러운 사람. 게임이랑 만화를 좋아한다.',
        hearts: 7,
        heartedByMe: false,
      },
    ],
    yedam: [],
  },
];
