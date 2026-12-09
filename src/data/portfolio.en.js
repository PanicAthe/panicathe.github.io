// 영어 페이지(/en)에서 portfolio.js 위에 덮어쓰는 번역 — id가 같은 항목의 글자 필드만 적는다.
// 여기 없는 필드(이미지, 링크, 기술 스택 등)는 한국어 원본 값을 그대로 쓴다.
// 주의: 프로젝트 이름은 "제목 - 부제" 형식을 유지하고, 수상 문장에는 수상 label(이모지 제외)을 그대로 넣어야
// 모달·상세 페이지에서 수상 카드와 중복되지 않는다 (utils/project.js의 getProjectView 참고).

export const profileEn = {
  name: 'Eunjin Choi',
  docs: {
    headline: 'I design and run real-time\nservices that stay connected',
    lead: 'The easier building gets, the more it matters to ask what to build and why.',
    facts: [
      { label: 'AI·SW Maestro, 17th', value: 'Excellent Trainee · Top 10%' },
      { label: 'Focopia', value: '11K+ downloads · #26 on iPhone' },
      { label: 'Core stack', value: 'Spring Boot · AWS · Terraform' },
      { label: 'Education', value: 'B.S. Computer Science, INU' },
    ],
    skills: [
      { title: 'Problem framing', projectIds: [6], description: 'Narrowed 18 candidate features to 8 with a spec and IA before building' },
      { title: 'Real-time', projectIds: [6], description: 'P2P → TURN → SSE three-tier transport, only 1% through the server' },
      { title: 'Infra · Cost', projectIds: [6], description: 'Ran AWS with Terraform and halved server size based on measurements' },
      { title: 'DB · Performance', projectIds: [3, 6], description: 'Comment API 0.271s → 0.033s with indexes and caching' },
    ],
  },
};

export const awardsEn = {
  'swm-excellent-project': {
    name: 'AI·SW Maestro Busan, 17th cohort',
    label: '🏅 Certified Excellent Project',
    project: 'Focopia',
    description: 'Focopia was certified as an excellent project in the final program evaluation',
  },
  'swm-excellent-trainee': {
    name: 'AI·SW Maestro Busan, 17th cohort',
    label: '🏅 Certified Excellent Trainee',
    project: 'Top 10% of the cohort',
    description: 'Certified as a top-10% trainee based on project results and program evaluation',
  },
  'shinhan-best': {
    name: 'Shinhan DS Finance SW Academy',
    label: '🥇 Top Prize',
    project: 'Penglobe',
    description: 'Recognized for technical quality and service implementation in the team project',
  },
  'inu-encouragement': {
    name: 'Incheon National University Capstone Competition',
    label: '🥉 Honorable Mention',
    project: 'commINUty',
    description: 'Awarded for a GPS-based community app',
  },
};

export const educationEn = {
  'ai-sw-maestro-busan-17': {
    name: 'AI·SW Maestro Busan, 17th cohort',
    label: 'Completed · Excellent Trainee',
    date: '2026.05 ~ 2026.12',
    description: 'Built, launched, and now operating Focopia as a team project',
  },
  'shinhan-ds-finance-sw-academy': {
    name: 'Shinhan DS Finance SW Academy',
    label: 'Completed · 976 hours',
    description: 'Completed a finance-domain software development program and built full-stack experience',
  },
  'inu-computer-science': {
    name: 'Incheon National University, Computer Science & Engineering',
    label: 'B.S.',
    description: 'Bachelor’s degree in Computer Science & Engineering',
  },
};

export const certificationsEn = {
  'info-proc': {
    name: 'Engineer Information Processing',
  },
};

export const projectsEn = {
  5: {
    name: 'TypeCat - Typing sounds and a tiny desktop friend',
    period: '2026.10 ~ Present',
    summary: 'A macOS menu bar app with typing sounds and a reactive character',
    websiteUrl: '/typecat/en/',
    overview:
      'A native macOS menu bar app where typing sounds and a desktop character react to your keystrokes. It comes with 12 built-in sounds, 4 characters, your own imported images and audio, and a timer with Pomodoro, and is getting ready for the Mac App Store.',
    role: [
      'Built the Swift/SwiftUI menu bar UI, the desktop character, the timer, and the custom library',
      'Used a listen-only global event tap that briefly handles only the key type and the time between events — typed text is never extracted, stored, or sent',
      'Set up the sandboxed App Store archive, Intel and Apple Silicon builds, and the signing and public-resource verification flow',
      'Published the Korean/English product page, support guide, and privacy policy on GitHub Pages',
    ],
    learnings: [
      'Built a five-keypress check that tells the system permission switch apart from real global input delivery',
      'Kept custom files and settings on the device, and kept development and personal resources out of the release package',
      'Preparing the Mac App Store submission while testing the free character lineup, the custom library, and distribution policies',
    ],
  },
  6: {
    name: 'Focopia - A 3D online study café for focusing together',
    period: '2026.07 ~ Present',
    highlight: '#26 on iPhone · #21 on iPad in App Store Free Productivity',
    shortName: 'Focopia',
    summary: 'Led backend and infrastructure, built the Web, iOS, and Android clients',
    caseStudy: {
      problem: 'Device-to-device connections were often blocked, raising server relay cost and load',
      solution: 'Unified a P2P → TURN → SSE three-tier transport across three platforms',
      result: 'Only 1% of real-time traffic through the server, fallback traffic cut to 1/50',
    },
    overview:
      'Starting from the problem that focus fades when you study alone, this 3D online study café app builds on body doubling — people stay focused longer when someone is beside them. Friends gather as avatars to focus on their own tasks; avatars show each other’s focus status, and focus time turns into records and customization rewards. It started as an AI·SW Maestro team project and launched on iOS and Android in October 2026, where it is in live operation.',
    role: [
      'Led backend and infrastructure: Wrote 88% of the server commits on a three-person team and also built the clients — 213 merged backend PRs and 189 merged Web/iOS/Android client PRs',
      'Questioning before building: When the team felt "AI makes building easy, so let’s just build," proposed writing the feature spec and IA first, then narrowed 18 candidate features to 8 core ones by our core value, derived the APIs from the spec, and shipped the MVP in two weeks without reworking the structure',
      'Validating against users: When accuracy gains on AI focus-state detection stalled, used App Store reviews and interviews with 10 users to find where complaints clustered (reading with your head down judged as drowsy), and worked with the team to fix that case first',
      'Real-time study rooms: Unified a three-tier transport across three platforms — direct WebRTC between devices first, Cloudflare TURN relay when that is blocked, and server SSE relay as the last resort',
      'Minimal server relay: Relayed state through the server only for the peer pairs that failed to connect directly, cutting fallback traffic to about 1/50',
      'TURN cost control: Aggregated connection paths and usage every 15 minutes, with a cost guard that alerts near the monthly cap and then stops issuing new credentials',
      'Payments: Built atomic purchases with two in-app currencies, Apple/Google in-app purchase settlement, and refund offsetting',
      'Database: Cut the SQL statements on hot paths such as joining a room and ending a session by more than half',
      'Production infrastructure: Managed the AWS production environment (ECS, RDS, Valkey) with Terraform, and set up CircleCI deployment and Datadog monitoring and alerts',
      'Cost optimization: Halved production server size based on measured CPU usage, and ran the test server only 15 hours a day',
      'Clients: Built iOS, Android, and Web screens integrated with the Unity 3D study room, and reused caches to cut duplicate API calls',
    ],
    learnings: [
      'An estimated 11K+ downloads since the October 2026 launch (as of 2026.12.8)',
      'Only 1% of real-time messages go through the app server — the other 99% go over WebRTC (P2P/TURN)',
      'Peaked at #26 on iPhone and #21 on iPad in the App Store free Productivity chart (Korea, 2026.11.30)',
      '4.9 App Store rating (15 ratings)',
    ],
  },
  4: {
    name: 'RAIM Visitor Check-in System',
    highlight: 'Built the check-in, stats, and backup flow on-site staff use, solo',
    shortName: 'RAIM Check-in',
    summary: 'Science museum visitor check-in · Solo project',
    overview:
      'An operations web system that collects and backs up on-site visitor entry data at the Seoul Robot & AI Museum. It combines AI face-based gender and age-group detection with manual input, and backs up Firestore data to Google Sheets automatically.',
    role: [
      'Built it solo, end to end — from requirements analysis and specs to deployment and operations',
      'Listened to the on-site staff and chose a simple setup they can check right away in Google Sheets over a complex admin structure',
      'Added localStorage-based daily stats and a per-gallery status view so on-site staff can check entries at a glance',
      'Designed paginated reads, 500-item batch deletes, and retry logic so it runs reliably within the Firestore free tier',
      'Gave operators a PIN-protected admin dashboard and manual backup so they can handle failures themselves',
      'Reduced the risk of missing data with backup-failure email alerts and a retry strategy',
      'Set up GitHub-connected Vercel deployment so every push goes live right away',
    ],
    learnings: [
      'Built a real check-in, statistics, and backup workflow used by on-site staff',
      'Automated a serverless data pipeline from collection all the way to backup',
      'Designed batching, retries, and failure handling around free-tier quotas and execution-time limits',
    ],
  },
  1: {
    name: '🐧 Penglobe - Eco-conscious consumption platform',
    highlight: '94.4% of pilot users said it helped build green habits',
    shortName: 'Penglobe',
    summary: 'Turns walking and eating habits into carbon savings',
    overview:
      'A mobile platform that converts walking and eating habits into carbon savings, and links the rewards to eco-friendly purchases and donations. It turns what users do into visual feedback and rewards so green habits stick.',
    role: [
      'Full-stack Peng-Walk feature: Designed and built the full flow that turns movement data collected in the app into carbon savings and stores it on the server',
      'Fake-movement prevention: Stops data collection automatically when abnormally fast movement is detected, keeping the reward system trustworthy',
      'Battery optimization: Ends location tracking automatically once the user is close enough to the destination',
      'Docker-based deployment: Led the Spring Boot + MariaDB container setup and deployment pipeline',
      'Resolved Expo SDK compatibility issues and owned the Android build and release',
      'Improved loading states on data-heavy screens such as rankings and My Page to ease the wait',
    ],
    learnings: [
      'In the pilot, 94.4% of users said it helped them build eco-friendly habits',
      'Won the Top Prize at the Shinhan DS Finance SW Academy — recognized for service quality and technical skill',
      'Went through the whole cycle with the team — planning, server and app development, and real deployment and operations',
    ],
  },
  2: {
    name: 'Takku – Funding platform for small businesses',
    highlight: 'Split the AI features into a FastAPI module connected to the Spring server',
    shortName: 'Takku',
    summary: 'Small-business funding with LLM promo copy and review summaries',
    overview:
      'A marketing platform where small business owners list funding products and use LLM-powered promo copy, review summaries, and recommendations.',
    role: [
      'Split the AI module out into FastAPI and connected it to the Spring server as microservices',
      'Recommendation system: Applied a hybrid algorithm combining TF-IDF and cosine similarity',
      'Fed the dashboard with review summarization (TextRank) and positive/negative keyword extraction',
      'Stabilized LLM response parsing with context injection, output formatting, regex validation, and retries',
      'Built core APIs on Spring Legacy + Oracle and documented them with Swagger to speed up frontend collaboration',
      'Built a JSP + Chart.js dashboard and deployed and ran it myself on AWS EC2',
    ],
    learnings: [
      'Separated FastAPI from the Spring server to run AI features as an independent module',
      'Designed prompts and post-processing that improve LLM response quality and parsing stability',
      'Delivered end-to-end features that carry recommendation, summary, and keyword results through to the dashboard',
    ],
  },
  3: {
    name: 'commINUty – Location-based social networking app',
    highlight: 'Comment API response 0.271s → 0.033s',
    summary: 'Location-verified campus community · Team lead',
    overview: 'A mobile community service that uses GPS-based location verification to help nearby users talk and share information.',
    role: [
      'As team lead, managed schedules and issues and drove key technical decisions',
      'Designed Spring Security + JWT authentication and authorization for a stateless security model',
      'Owned the ERD and core APIs, and led feature specs and data modeling',
      'Analyzed execution plans with EXPLAIN and designed indexes for filtered and sorted queries — comment lists, map markers, notifications — to reduce full-scan risk',
      'Used Redis for verification codes with TTL, a popular-post cache, and refresh tokens to cut repeated DB access and prepare for multiple instances',
      'Built a reporting process to sanction abusive users and keep the community healthy',
      'Deployed on AWS EC2 + RDS (MySQL) for a real production environment',
    ],
    learnings: [
      'Won an Honorable Mention at the Incheon National University Capstone Competition',
      'Cut the comment list API response time (0.271s → 0.033s) to improve DB read performance',
      'Eased read bottlenecks as data grows with index design and Redis caching',
      'Led the project as team lead, gaining experience in requirements management, scheduling, and technical decisions',
      'Designed the backend end to end — auth, data modeling, performance tuning, and deployment',
    ],
  },
};
