import { Memo } from '@/types/memo'
import { localStorageUtils } from './localStorage'

export const sampleMemos: Memo[] = [
  {
    id: '1',
    title: '프로젝트 회의 준비',
    content:
      '다음 주 월요일 오전 10시 프로젝트 킥오프 미팅을 위한 준비사항:\n\n- 프로젝트 범위 정의서 작성\n- 팀원별 역할 분담\n- 일정 계획 수립\n- 필요한 리소스 정리',
    category: 'work',
    tags: ['회의', '프로젝트', '준비'],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2일 전
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'React 18 새로운 기능 학습',
    content:
      '# React 18 새로운 기능들\n\nReact 18에서 새로 추가된 **주요 기능들**을 학습해야 함:\n\n## 📋 학습 목록\n\n1. **Concurrent Features**\n   - Time Slicing\n   - Suspense for Data Fetching\n\n2. **Automatic Batching**\n   - 성능 개선\n   - 리렌더링 최적화\n\n3. **Suspense 개선사항**\n   - 서버사이드 렌더링 지원\n\n4. **새로운 Hooks**\n   - `useId` Hook\n   - `useDeferredValue` Hook\n   - `useTransition` Hook\n\n## 📅 학습 계획\n\n> 이번 주말에 공식 문서를 읽고 간단한 예제를 만들어보자.\n\n```javascript\n// useTransition 예제\nconst [isPending, startTransition] = useTransition();\n\nstartTransition(() => {\n  setSearchTerm(input);\n});\n```\n\n---\n\n**참고 자료:**\n- [React 18 공식 문서](https://react.dev)\n- [React 18 블로그 포스트](https://react.dev/blog)',
    category: 'study',
    tags: ['React', '학습', '개발'],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5일 전
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1일 전
  },
  {
    id: '3',
    title: '새로운 앱 아이디어: 습관 트래커',
    content:
      '매일 실천하고 싶은 습관들을 관리할 수 있는 앱:\n\n핵심 기능:\n- 습관 등록 및 관리\n- 일일 체크인\n- 진행 상황 시각화\n- 목표 달성 알림\n- 통계 분석\n\n기술 스택: React Native + Supabase\n출시 목표: 3개월 후',
    category: 'idea',
    tags: ['앱개발', '습관', 'React Native'],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7일 전
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3일 전
  },
  {
    id: '4',
    title: '주말 여행 계획',
    content:
      '이번 주말 제주도 여행 계획:\n\n토요일:\n- 오전: 한라산 등반\n- 오후: 성산일출봉 관광\n- 저녁: 흑돼지 맛집 방문\n\n일요일:\n- 오전: 우도 관광\n- 오후: 쇼핑 및 기념품 구매\n- 저녁: 공항 이동\n\n준비물: 등산화, 카메라, 선크림',
    category: 'personal',
    tags: ['여행', '제주도', '주말'],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10일 전
    updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(), // 8일 전
  },
  {
    id: '5',
    title: '독서 목록',
    content:
      '올해 읽고 싶은 책들:\n\n개발 관련:\n- 클린 코드 (로버트 C. 마틴)\n- 리팩토링 2판 (마틴 파울러)\n- 시스템 디자인 인터뷰 (알렉스 쉬)\n\n자기계발:\n- 아토믹 해빗 (제임스 클리어)\n- 데일 카네기 인간관계론\n\n소설:\n- 82년생 김지영 (조남주)\n- 미드나잇 라이브러리 (매트 헤이그)',
    category: 'personal',
    tags: ['독서', '책', '자기계발'],
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), // 15일 전
    updatedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '6',
    title: '성능 최적화 아이디어',
    content:
      '# 🚀 웹 애플리케이션 성능 최적화\n\n## 프론트엔드 최적화\n\n### 🖼️ 이미지 최적화\n- **WebP 포맷** 사용\n- **Lazy Loading** 구현\n- 적절한 이미지 크기 설정\n\n### 📦 번들 최적화\n- **코드 스플리팅**으로 초기 로딩 시간 단축\n- **Tree Shaking**으로 불필요한 코드 제거\n- **Dynamic Import** 활용\n\n```javascript\n// 코드 스플리팅 예제\nconst LazyComponent = lazy(() => import("./LazyComponent"));\n```\n\n### 💾 캐싱 전략\n- **Service Worker** 활용\n- **HTTP 캐싱** 헤더 설정\n- **브라우저 캐시** 최적화\n\n## 백엔드 최적화\n\n### 🗄️ 데이터베이스\n- **인덱스** 최적화\n- **쿼리** 성능 튜닝\n- **Connection Pooling**\n\n### 🌐 CDN 및 캐싱\n- **CDN** 활용으로 전세계 배포\n- **Redis** 캐싱\n- **API 응답** 캐싱\n\n## 📊 모니터링\n\n| 지표 | 목표 | 도구 |\n|------|------|------|\n| **LCP** | < 2.5s | Lighthouse |\n| **FID** | < 100ms | Web Vitals |\n| **CLS** | < 0.1 | PageSpeed |\n\n> **중요:** 성능 예산을 설정하고 지속적으로 모니터링하자!\n\n---\n\n**참고 자료:**\n- [Web.dev Performance](https://web.dev/performance/)\n- [Google PageSpeed Insights](https://pagespeed.web.dev/)',
    category: 'idea',
    tags: ['성능', '최적화', '웹개발'],
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(), // 20일 전
    updatedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(), // 12일 전
  },
  {
    id: '7',
    title: '마크다운 문법 가이드',
    content:
      '# 📝 마크다운 문법 가이드\n\n마크다운을 사용하여 **멋진 메모**를 작성해보세요!\n\n## 기본 문법\n\n### 제목 (Headers)\n```markdown\n# H1 제목\n## H2 제목\n### H3 제목\n```\n\n### 텍스트 스타일링\n- **굵은 글씨** (`**텍스트**`)\n- *기울임체* (`*텍스트*`)\n- ~~취소선~~ (`~~텍스트~~`)\n- `인라인 코드` (`` `코드` ``)\n\n### 목록\n#### 순서 없는 목록\n- 첫 번째 항목\n- 두 번째 항목\n  - 하위 항목\n  - 또 다른 하위 항목\n\n#### 순서 있는 목록\n1. 첫 번째 단계\n2. 두 번째 단계\n3. 세 번째 단계\n\n### 링크와 이미지\n- 링크: [Google](https://google.com)\n- 이미지: ![Alt text](image-url)\n\n### 인용문\n> 이것은 인용문입니다.\n> 여러 줄로 작성할 수 있습니다.\n\n### 코드 블록\n```javascript\nfunction hello() {\n  console.log("Hello, Markdown!");\n}\n```\n\n### 표 (Table)\n| 기능 | 설명 | 지원 여부 |\n|------|------|----------|\n| 제목 | H1-H6 지원 | ✅ |\n| 목록 | 순서/무순서 | ✅ |\n| 코드 | 인라인/블록 | ✅ |\n\n### 구분선\n---\n\n## 💡 팁\n\n> **Pro Tip:** 실시간 프리뷰를 보면서 작성하면 더 쉽게 마크다운을 익힐 수 있어요!\n\n**즐거운 마크다운 작성하세요!** 🎉',
    category: 'study',
    tags: ['마크다운', '문법', '가이드'],
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1시간 전
    updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
]

export const seedSampleData = () => {
  // 기존 데이터가 없을 때만 샘플 데이터 추가
  const existingMemos = localStorageUtils.getMemos()
  if (existingMemos.length === 0) {
    localStorageUtils.saveMemos(sampleMemos)
    console.log('Sample data seeded successfully!')
    return true
  }
  return false
}

export const clearAllData = () => {
  localStorageUtils.clearMemos()
  console.log('All data cleared!')
}

export const resetToSampleData = () => {
  localStorageUtils.saveMemos(sampleMemos)
  console.log('Data reset to sample data!')
}
