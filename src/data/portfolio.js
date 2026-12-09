// 포트폴리오 콘텐츠 데이터 — 화면 코드와 분리해 두고, 내용을 고칠 때는 이 파일만 수정한다
// 영어 번역은 portfolio.en.js에 id별로 있고, 화면에서는 getPortfolio(lang)로 언어에 맞춘 데이터를 받는다
import { awardsEn, certificationsEn, educationEn, profileEn, projectsEn } from './portfolio.en';

export const profile = {
  name: '최은진',
  email: 'panicatheworks@gmail.com',
  githubUrl: 'https://github.com/PanicAthe',
  // 문서형 디자인 첫 화면 — 수치는 아래 프로젝트·수상 데이터와 같은 값을 쓸 것
  docs: {
    headline: '끊기지 않는 실시간 서비스를\n설계하고 운영합니다',
    lead: '구현이 쉬워질수록 무엇을, 왜 만드는지가 더 중요하다고 믿습니다.',
    facts: [
      { label: 'AI·SW마에스트로 17기', value: '우수자 인증 · 상위 10%' },
      { label: '포코피아 성과', value: '다운로드 1.1만+ · iPhone 26위' },
      { label: '주력', value: 'Spring Boot · AWS · Terraform' },
      { label: '학력', value: '인천대 컴퓨터공학부 졸업' },
    ],
    // projectIds로 근거 프로젝트 이름을 붙인다
    skills: [
      { title: '문제 정의', projectIds: [6], description: '구현 전에 명세·IA로 18개 후보 기능을 핵심 8개로 좁힘' },
      { title: '실시간 통신', projectIds: [6], description: 'P2P → TURN → SSE 3단계 전송으로 서버 경유 1%' },
      { title: '인프라 · 비용', projectIds: [6], description: 'Terraform으로 AWS 운영, 실측 근거로 서버 사양 절반' },
      { title: 'DB · 성능', projectIds: [3, 6], description: '인덱스·캐시로 댓글 API 0.271s → 0.033s' },
    ],
  },
};

// 히어로 아래 기술 띠에 흐르는 순서
export const marqueeSkills = ['Spring Boot', 'Spring Legacy', 'REST API', 'Docker', 'AWS', 'Java', 'Python', 'JavaScript', 'MySQL', 'Oracle', 'Git'];

export const awards = [
  {
    id: 'swm-excellent-project',
    name: 'AI·SW마에스트로 부산 17기',
    label: '🏅 우수 인증 프로젝트',
    date: '2026.12',
    project: '포코피아 (Focopia)',
    projectId: 6, // Focopia 프로젝트 ID
    description: '연수 과정 최종 평가를 거쳐 포코피아가 우수 인증 프로젝트로 선정'
  },
  {
    id: 'swm-excellent-trainee',
    name: 'AI·SW마에스트로 부산 17기',
    label: '🏅 우수자 인증',
    date: '2026.12',
    project: '기수 상위 10%',
    description: '프로젝트 성과와 연수 활동 평가를 거쳐 기수 상위 10% 우수자로 인증'
  },
  {
    id: 'shinhan-best',
    name: '신한DS 금융 SW 아카데미',
    label: '🥇 최우수상',
    date: '2025.10',
    project: '펭글로브 (Penglobe)',
    projectId: 1, // Penglobe 프로젝트 ID
    description: '팀 프로젝트에서 기술 완성도와 서비스 구현력에서 높은 평가를 받아 수상'
  },
  {
    id: 'inu-encouragement',
    name: '인천대학교 졸업작품 경진대회',
    label: '🥉 장려상',
    date: '2024.05',
    project: 'commINUty',
    projectId: 3, // commINUty 프로젝트 ID
    description: 'GPS 기반 커뮤니티 앱 서비스 개발 프로젝트로 수상'
  },
];

export const education = [
  {
    id: 'ai-sw-maestro-busan-17',
    name: 'AI·SW마에스트로 부산 17기',
    label: '수료 · 우수자 인증',
    date: '2026.05 ~ 2026.12',
    linkUrl: 'https://www.swmaestro.ai/busan/sw/main/main.do',
    description: '팀 프로젝트로 포코피아(Focopia)를 개발해 출시·운영 중'
  },
  {
    id: 'shinhan-ds-finance-sw-academy',
    name: '신한DS 금융 SW 아카데미',
    label: '수료 · 총 976시간',
    date: '2025.04 ~ 2025.10',
    description: '금융 도메인 기반 SW 개발 교육 과정을 수료하며 풀스택 경험 축적'
  },
  {
    id: 'inu-computer-science',
    name: '인천대학교 컴퓨터공학부',
    label: '학사 졸업',
    date: '2021.03 ~ 2025.02',
    description: '컴퓨터공학 전공 학사 과정 졸업'
  },
];

export const certifications = [
  {
    id: 'topcit',
    name: 'TOPCIT',
    label: 'Level 4 (700)',
    date: '2026.11',
  },
  {
    id: 'aws-saa',
    name: 'AWS Certified Solutions Architect – Associate',
    label: 'Pass',
    date: '2026.01',
    linkUrl: 'https://www.credly.com/badges/2e996661-2393-4397-99f5-49fb2f83b5ce/public_url',
  },
  {
    id: 'toeic-speaking',
    name: 'TOEIC Speaking',
    label: 'IH (150)',
    date: '2025.12',
  },
  {
    id: 'toeic',
    name: 'TOEIC',
    label: '900',
    date: '2025.11',
  },
  {
    id: 'info-proc',
    name: '정보처리기사',
    label: 'Pass',
    date: '2025.09',
  },
  {
    id: 'sqld',
    name: 'SQLD',
    label: 'Pass',
    date: '2025.09',
  },
];

const projectEntries = [
  {
    id: 5,
    hidden: true, // 포트폴리오에서 임시 숨김. 다시 공개할 때 false로 변경
    name: 'TypeCat - 타건음과 작은 데스크톱 친구',
    period: '2026.10 ~ 현재',
    shortName: 'TypeCat', // 문서형 목차·근거 표시용 짧은 이름
    summary: '타건음과 캐릭터가 반응하는 macOS 메뉴바 앱', // 문서형 목록의 한 줄 소개
    thumbnailUrl: '/typecat/assets/preview.png?v=2026-10',
    cardImageUrl: '/images/projects/cards/typecat.webp', // 메인 카드용 경량 썸네일
    galleryImageUrls: [],
    galleryVideoUrls: [],
    websiteUrl: '/typecat/',
    overview: '키보드 입력에 맞춰 타건음과 데스크톱 캐릭터가 반응하는 네이티브 macOS 메뉴바 앱입니다. 기본 소리 12종과 캐릭터 4종, 직접 가져온 이미지·음원, 타이머와 뽀모도로를 제공하며 Mac App Store 출시를 준비하고 있습니다.',
    role: [
      'Swift·SwiftUI 기반 메뉴바 UI와 데스크톱 캐릭터, 타이머 및 커스텀 라이브러리 구현',
      '수신 전용 글로벌 이벤트 탭으로 키 종류와 이벤트 간 시간만 일시 처리하고 입력 문장은 추출·저장·전송하지 않도록 구성',
      '샌드박스 Store 아카이브와 Intel·Apple Silicon 빌드, 서명·공개 리소스 검증 흐름 구성',
      '한국어·영어 제품 소개, 사용 안내, 개인정보처리방침을 GitHub Pages로 제공'
    ],
    learnings: [
      '시스템 권한 스위치와 실제 글로벌 입력 전달을 구분하는 다섯 번 키 누름 검증 흐름 구현',
      '커스텀 파일과 설정을 로컬에 보관하고, 배포 패키지에서 개발용·개인 리소스를 제외하는 구조 구성',
      '무료 캐릭터 구성과 커스텀 라이브러리, 배포 정책을 테스트하며 Mac App Store 제출 준비 중'
    ],
    technologies: ['Swift', 'SwiftUI', 'AppKit', 'Core Graphics', 'AVFoundation', 'Xcode', 'GitHub Pages']
  },
  {
    id: 6,
    name: '포코피아(Focopia) - 함께 집중하는 3D 온라인 스터디 카페',
    period: '2026.07 ~ 현재',
    highlight: 'App Store 생산성 무료 iPhone 26위 · iPad 21위', // 메인 카드에 보여줄 대표 성과 한 줄
    shortName: '포코피아',
    summary: '백엔드·인프라 주도, Web·iOS·Android 클라이언트 개발',
    // 문서형 디자인에서 크게 보여줄 문제 → 해결 → 결과
    caseStudy: {
      problem: '기기 간 연결이 자주 막혀 서버 중계 비용·부하 증가',
      solution: 'P2P → TURN → SSE 3단계 전송을 세 플랫폼에 통일',
      result: '서버 경유 전송 1%, 대체 전송량 1/50',
    },
    cardTheme: 'white', // 메인 카드 색 (klein·ink·white·stone 중 하나, 없으면 순서대로 순환)
    thumbnailUrl: '/images/projects/focopia/cover.webp',
    cardImageUrl: '/images/projects/cards/focopia.webp', // 메인 카드용 경량 썸네일
    galleryImageUrls: [],
    galleryVideoUrls: [],
    websiteUrl: 'https://www.focopia.com/',
    overview: '혼자 공부하면 집중이 오래가지 않는다는 문제에서 출발해, 곁에 누군가 있으면 더 오래 집중하게 되는 \'바디 더블링\'을 담은 3D 온라인 스터디 카페 앱입니다. 친구와 아바타로 서로의 집중 상태를 나누고, 쌓인 집중 시간은 기록과 꾸미기 보상으로 돌려줍니다. AI·SW마에스트로 팀 프로젝트로 시작해 2026년 10월 iOS·Android로 출시하고 운영하고 있습니다.',
    role: [
      '백엔드·인프라 주도: 3인 팀에서 서버 커밋의 88%를 맡고 클라이언트까지 개발 — 백엔드 PR 213건, Web·iOS·Android 클라이언트 PR 189건 머지',
      '기획부터 질문: "AI로 구현이 쉬워졌으니 일단 만들자"는 분위기에서 기능 명세서와 IA를 먼저 쓰자고 제안해 18개 후보 기능을 핵심 가치 기준으로 8개로 좁히고, 명세에서 API를 도출해 구조 변경 없이 2주 만에 MVP 완성',
      '사용자 기준 검증: AI 집중 상태 추정의 정확도 개선이 정체되자 App Store 리뷰와 사용자 10명 인터뷰로 불만이 몰린 오판(책 읽는 자세를 졸음으로 판정)을 찾아 팀과 함께 그 유형부터 보완',
      '실시간 스터디룸: 기기 간 WebRTC 직접 연결을 기본으로, 막히면 Cloudflare TURN 중계, 그래도 안 되면 서버 SSE 중계로 넘어가는 3단계 전송을 세 플랫폼에 통일',
      '서버 중계 최소화: 직접 연결에 실패한 쌍에게만 서버가 상태를 중계하도록 바꿔 대체 전송량을 약 1/50로 축소',
      'TURN 비용 관리: 연결 경로와 사용량을 15분 단위로 집계하고, 월 사용량이 상한에 가까워지면 경보 후 신규 발급을 막는 비용 가드 구성',
      '결제·재화: 두 가지 재화의 원자적 구매와 Apple·Google 인앱 결제 정산, 환불 상계 처리 구현',
      'DB 최적화: 방 입장·세션 종료 등 핵심 경로의 SQL 수를 절반 이하로 줄여 DB 왕복 축소',
      '운영 인프라: Terraform으로 AWS 운영 환경(ECS, RDS, Valkey)을 관리하고 CircleCI 자동 배포와 Datadog 관측·경보 구성',
      '비용 최적화: 실측 CPU 사용률을 근거로 운영 서버 사양을 절반으로 줄이고, 테스트 서버는 하루 15시간만 가동',
      '클라이언트: iOS·Android·Web 화면과 Unity 3D 스터디룸 연동, 캐시 재사용으로 중복 API 조회 축소'
    ],
    learnings: [
      '2026년 10월 출시 후 추정 다운로드 1.1만+ (2026.12.8 기준)',
      '앱 서버를 거치는 실시간 전송은 1%뿐, 나머지 99%는 WebRTC(P2P·TURN)로 전달',
      'App Store 생산성 무료 차트 iPhone 26위 · iPad 21위 (2026.11.30, 한국)',
      'App Store 평점 4.9 (15개)'
    ],
    technologies: ['Java', 'Spring Boot', 'AWS', 'Terraform', 'PostgreSQL', 'Valkey', 'WebRTC', 'SSE', 'Swift', 'Kotlin', 'React', 'Unity', 'CircleCI', 'Datadog', 'Cloudflare', 'Firebase']
  },
  {
    id: 4,
    name: 'RAIM 방문자 입장 등록 시스템',
    period: '2026.01 ~ 2026.02',
    highlight: '현장 운영자가 쓰는 입장 등록·통계·백업 흐름 1인 구축',
    shortName: 'RAIM 입장 등록',
    summary: '과학관 방문자 입장 시스템 · 1인 개발',
    thumbnailUrl: '/images/projects/raim/entry.png',
    cardImageUrl: '/images/projects/cards/raim.webp', // 메인 카드용 경량 썸네일
    galleryImageUrls: [
      '/images/projects/raim/entry.png',
      '/images/projects/raim/checkin.png',
    ],
    galleryVideoUrls: [],
    overview: '서울로봇인공지능과학관 현장 방문자 입장 데이터를 수집·백업하는 운영용 웹 시스템입니다. AI 얼굴 인식 기반 성별·연령대 감지와 수동 입력을 함께 제공하고, Firestore 데이터를 Google Sheets로 자동 백업하도록 구성했습니다.',
    role: [
      '1인 개발로 요구사항 분석·명세서 작성부터 배포·운영까지 전 과정 진행',
      '현장 선생님들의 고충을 듣고 복잡한 관리 구조 대신 Google Sheets로 바로 확인하는 단순한 방식을 선택',
      'localStorage 기반 일일 통계와 관람실별 현황 화면을 구성해 현장 운영자가 입장 현황을 즉시 확인할 수 있도록 개선',
      '페이지네이션 조회, 500건 단위 배치 삭제, 재시도 로직을 적용해 Firestore 무료 한도 내에서 안정적으로 운영 가능한 구조 설계',
      'PIN 기반 관리자 대시보드와 수동 백업 기능을 제공해 운영자가 장애 상황에 직접 대응할 수 있는 범위 확장',
      '백업 실패 이메일 알림과 재시도 전략을 적용해 데이터 누락 리스크 완화',
      'GitHub 연동 Vercel 자동 배포로 코드 push 시 즉시 반영되는 배포 파이프라인 구성'
    ],
    learnings: [
      '현장 운영자가 사용하는 실제 입장 등록·통계·백업 워크플로우 구축',
      '서버리스 환경에서 수집부터 백업까지 이어지는 데이터 파이프라인 자동화',
      '무료 한도와 실행 시간 제약을 고려한 배치 처리·재시도·장애 대응 구조 설계'
    ],
    technologies: ['React', 'Vite', 'Firebase Firestore', 'Google Apps Script', 'Google Sheets', 'face-api.js', 'Vercel'],
    githubUrls: {
      repository: 'https://github.com/PanicAthe/RAIM-CheckIn'
    }
  },
  {
    id: 1,
    name: '🐧 Penglobe - 친환경 가치 소비 플랫폼',
    period: '2025.08 ~ 2025.09',
    highlight: '시범 운영 사용자 94.4% "친환경 습관에 도움"',
    shortName: '펭글로브',
    summary: '걷기·식습관을 탄소 절감량으로 바꾸는 플랫폼',
    thumbnailUrl: '/images/projects/penglobe/8.jpg',
    cardImageUrl: '/images/projects/cards/penglobe.webp', // 메인 카드용 경량 썸네일
    galleryImageUrls: [
      '/images/projects/penglobe/10.jpg',
      '/images/projects/penglobe/13.jpg',
      '/images/projects/penglobe/14.jpg',
      '/images/projects/penglobe/15.jpg',
      '/images/projects/penglobe/16.jpg',
      '/images/projects/penglobe/17.jpg',
      '/images/projects/penglobe/18.jpg',
      '/images/projects/penglobe/19.jpg',
      '/images/projects/penglobe/20.jpg',
      '/images/projects/penglobe/22.jpg',
      '/images/projects/penglobe/24.jpg',
      '/images/projects/penglobe/26.jpg',
      '/images/projects/penglobe/28.jpg',
    ],
    galleryVideoUrls: [
      'https://panicathe.github.io/images/projects/penglobe/Penglobe_Demo.mp4',
      'https://panicathe.github.io/images/projects/penglobe/Penglobe_Interview.mp4'
    ],
    overview: '걷기·식습관 데이터를 탄소 절감량으로 환산하고, 리워드를 친환경 소비와 기부로 연결하는 모바일 플랫폼입니다. 사용자의 실천 데이터를 시각적 피드백과 보상 구조로 연결해 친환경 행동을 지속하도록 설계했습니다.',
    role: [
      '펭걸음 기능 풀스택 개발: 앱에서 수집한 이동 데이터를 탄소 절감량으로 계산해 서버에 저장하는 전체 흐름 설계 및 구현',
      '허위 이동 입력 방지: 이동 중 비정상적으로 빠른 속도가 감지되면 데이터 수집을 자동 중단해 보상 시스템의 신뢰도 확보',
      '배터리 최적화: 목적지에 충분히 가까워지면 위치 추적을 자동 종료해 불필요한 배터리 소모 최소화',
      'Docker 기반 배포: Spring Boot + MariaDB 컨테이너 구성 및 배포 파이프라인 주도',
      'Expo SDK 호환성 이슈를 해결하고 Android 빌드·배포 과정 전담',
      '랭킹·마이페이지 등 데이터 로딩 화면의 상태 처리를 개선해 사용자 대기 경험 보완'
    ],
    learnings: [
      '시범 운영 결과, 사용자 94.4%가 친환경 습관 형성에 도움이 됐다고 응답',
      '신한DS 금융 SW 아카데미 최우수상 수상 — 서비스 완성도와 기술력을 인정받음',
      '기획부터 서버·앱 개발, 실제 배포·운영까지 전 과정을 팀과 함께 경험'
    ],
    technologies: ['Java', 'Spring Boot', 'JPA', 'Swagger', 'React Native', 'Expo', 'Postman', 'TailwindCSS', 'MariaDB', 'Groq AI', 'FoodLens SDK', 'Ubuntu', 'Docker', 'GitHub', 'Figma', 'Notion', 'Slack', 'Git', 'REST API', 'JavaScript'],
    githubUrls: {
      organization: 'https://github.com/Penglobe',
      backend: 'https://github.com/Penglobe/server',
      frontend: 'https://github.com/Penglobe/front'
    }
  },
  {
    id: 2,
    name: '딱쿠(Takku) – 소상공인 펀딩 플랫폼',
    period: '2025.06 ~ 2025.07',
    highlight: 'FastAPI AI 모듈을 분리해 Spring 서버와 연동',
    shortName: '딱쿠',
    summary: 'LLM 홍보글·리뷰 요약을 갖춘 소상공인 펀딩',
    thumbnailUrl: '/images/projects/takku/takku_1.gif',
    cardImageUrl: '/images/projects/cards/takku.webp', // 메인 카드용 경량 썸네일
    galleryImageUrls: [
      '/images/projects/takku/takku_1.gif',
      '/images/projects/takku/takku_2.gif',
    ],
    galleryVideoUrls: [
      'https://panicathe.github.io/images/projects/takku/Takku_Demo.mp4'
    ],
    overview: '소상공인이 펀딩 상품을 등록하고, LLM 기반 홍보글 생성·리뷰 요약·추천 기능을 활용할 수 있는 마케팅 플랫폼입니다.',
    role: [
      'FastAPI 기반 AI 모듈 분리 후 Spring 서버와 MSA 구조로 연동',
      '추천 시스템 구현: TF-IDF + 코사인 유사도 결합한 하이브리드 알고리즘 적용',
      '리뷰 요약(TextRank) 및 긍·부정 키워드 추출로 대시보드 데이터 제공',
      'Context Injection, Output Formatting, Regex 검증, Retry를 적용해 LLM 응답 파싱 안정화',
      'Spring Legacy + Oracle 기반 핵심 API 개발 및 Swagger 문서화로 프론트엔드 협업 효율 개선',
      'JSP + Chart.js 기반 대시보드를 구현하고 AWS EC2 환경에서 직접 배포·운영'
    ],
    learnings: [
      'FastAPI와 Spring 서버를 분리해 AI 기능을 독립 모듈로 연동',
      'LLM 응답 품질과 파싱 안정성을 높이는 프롬프트·후처리 구조 설계',
      '추천·요약·키워드 분석 결과를 대시보드까지 연결하는 엔드투엔드 기능 구현'
    ],
    technologies: ['Spring Legacy', 'Servlet', 'MyBatis', 'OracleDB', 'Tomcat', 'Postman', 'AWS', 'JSP', 'HTML', 'CSS', 'JavaScript', 'jQuery', 'Groq AI', 'Iamport', 'SOLAPI', 'GitHub', 'Notion','Figma',  'Slack', 'Swagger', 'Python', 'Java', 'Git', 'Oracle', 'Docker', 'Chart.js'],
    githubUrls: {
      organization: 'https://github.com/takku-project',
      backend: 'https://github.com/takku-project/takku',
      aiApi: 'https://github.com/takku-project/takku-ai-api'
    }
  },
  {
    id: 3,
    name: 'commINUty – 위치 기반 소셜 네트워킹 앱',
    period: '2023.09 ~ 2024.05',
    highlight: '댓글 조회 API 응답 0.271s → 0.033s',
    shortName: 'commINUty',
    summary: '위치 인증 기반 캠퍼스 커뮤니티 · 팀장',
    thumbnailUrl: 'https://panicathe.github.io/images/projects/comminuty/comINUty_Demo.mp4',
    cardImageUrl: '/images/projects/cards/comminuty.webp', // 메인 카드용 경량 썸네일
    galleryImageUrls: [],
    galleryVideoUrls: [
      'https://panicathe.github.io/images/projects/comminuty/comINUty_Demo.mp4',
      '/images/projects/comminuty/1.PNG',
    ],
    overview: 'GPS 기반 위치 인증을 통해 주변 사용자 간 소통과 정보 공유를 지원하는 모바일 커뮤니티 서비스입니다.',
    role: [
      '팀장으로 일정/이슈 관리 및 핵심 기술 의사결정 주도',
      'Spring Security + JWT 기반 인증/인가 설계로 Stateless 보안 체계 구축',
      'ERD 설계 및 핵심 API 전담, 기능 명세·데이터 모델링 주도',
      'EXPLAIN 기반 실행계획 분석 후 댓글 목록·마커 조회·알림 조회 등 조건 조회/정렬 쿼리에 인덱스를 설계해 Full Scan 위험 완화',
      'Redis 기반 인증번호 TTL 저장, 인기 게시글 캐시, refresh token 저장 구조를 적용해 반복 DB 접근을 줄이고 다중 인스턴스 확장성을 고려',
      '신고 프로세스 구축으로 악성 사용자 제재 및 커뮤니티 안정성 강화',
      'AWS EC2 + RDS(MySQL) 배포로 실제 서비스 운영 환경 구성'
    ],
    learnings: [
      '인천대학교 졸업작품 경진대회 장려상 수상',
      '댓글 목록 API 기준 응답시간 0.271s → 0.033s로 단축해 DB 조회 성능 개선',
      '인덱스 설계와 Redis 캐시 적용으로 데이터 증가 상황에서의 조회 병목 완화',
      '팀장으로 프로젝트를 리딩하며 요구사항 관리, 일정 조율, 기술 의사결정 경험 축적',
      '인증·인가, 데이터 모델링, 성능 개선, 배포까지 포함한 백엔드 전반 설계'
    ],
    technologies: ['Spring Boot', 'JPA', 'Java', 'Spring Security', 'GitHub', 'Postman', 'Git', 'Notion', 'MySQL', 'Redis', 'JWT', 'AWS', 'AWS EC2', 'AWS RDS'],
    githubUrls: {
      organization: 'https://github.com/INU-ATLANTIS',
      backend: 'https://github.com/INU-ATLANTIS/ATLANTIS-SERVER'
    }
  },
];

// id가 같은 항목에 번역 필드를 덮어쓴다 (번역이 없으면 한국어 원본 그대로)
const localize = (items, translations = {}) => items.map((item) => ({ ...item, ...translations[item.id] }));

function buildPortfolio(lang) {
  const isEnglish = lang === 'en';
  const localizedAwards = isEnglish ? localize(awards, awardsEn) : awards;
  const localizedProjects = isEnglish ? localize(projectEntries, projectsEn) : projectEntries;

  return {
    profile: isEnglish ? { ...profile, ...profileEn } : profile,
    marqueeSkills,
    awards: localizedAwards,
    education: isEnglish ? localize(education, educationEn) : education,
    certifications: isEnglish ? localize(certifications, certificationsEn) : certifications,
    // 수상 정보를 프로젝트에 미리 붙여 카드·모달·상세 페이지가 각자 찾지 않게 한다
    projects: localizedProjects.filter((project) => !project.hidden).map((project) => ({
      ...project,
      award: localizedAwards.find((award) => award.projectId === project.id) ?? null,
    })),
  };
}

// 언어별로 한 번만 만들어 두고 같은 객체를 돌려준다
const portfolioCache = {};

export function getPortfolio(lang = 'ko') {
  portfolioCache[lang] ??= buildPortfolio(lang);
  return portfolioCache[lang];
}
