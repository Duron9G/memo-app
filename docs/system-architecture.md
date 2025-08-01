# 메모 앱 시스템 아키텍처

## 개요

이 다이어그램은 Next.js 기반 메모 애플리케이션의 전체 시스템 아키텍처를 보여줍니다. 클라이언트 사이드 렌더링을 통해 브라우저의 localStorage를 활용한 간단하면서도 효과적인 구조로 설계되었습니다.

## 시스템 아키텍처 다이어그램

```mermaid
graph TB
    subgraph "Browser Environment"
        A[User Interface] --> B[Next.js App Router]
        B --> C[React Components]
        
        subgraph "React Components"
            C1[MemoForm<br/>메모 작성/편집]
            C2[MemoList<br/>메모 목록 표시]
            C3[MemoItem<br/>개별 메모 아이템]
            C4[Layout<br/>앱 레이아웃]
        end
        
        C --> C1
        C --> C2
        C --> C3
        C --> C4
        
        subgraph "State Management"
            D[useMemos Hook<br/>메모 상태 관리]
            D1[useState<br/>로컬 상태]
            D2[useEffect<br/>생명주기 관리]
            D3[useCallback<br/>메모이제이션]
        end
        
        C1 --> D
        C2 --> D
        D --> D1
        D --> D2
        D --> D3
        
        subgraph "Data Layer"
            E[localStorage Utils<br/>데이터 영속성]
            F[Types<br/>타입 정의]
            G[Seed Data<br/>초기 데이터]
        end
        
        D --> E
        D --> F
        E --> G
        
        subgraph "Browser Storage"
            H[localStorage<br/>브라우저 저장소]
        end
        
        E --> H
    end
    
    subgraph "Development Tools"
        I[TypeScript<br/>타입 체크]
        J[Tailwind CSS<br/>스타일링]
        K[Prettier<br/>코드 포맷팅]
        L[ESLint<br/>코드 품질]
        M[Playwright<br/>E2E 테스트]
    end
    
    B --> I
    C --> J
    
    subgraph "Build & Deploy"
        N[Next.js Build<br/>프로덕션 빌드]
        O[Static Export<br/>정적 파일 생성]
    end
    
    B --> N
    N --> O
    
    %% 스타일링
    style A fill:#e3f2fd
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
    style E fill:#fce4ec
    style H fill:#f1f8e9
    style I fill:#e0f2f1
    style J fill:#e0f2f1
    style K fill:#e0f2f1
    style L fill:#e0f2f1
    style M fill:#e0f2f1
    style N fill:#fff8e1
    style O fill:#fff8e1
```

## 아키텍처 구성 요소 설명

### 1. Browser Environment (브라우저 환경)

#### User Interface
- 사용자와 직접 상호작용하는 최상위 인터페이스
- 메모 작성, 편집, 검색, 삭제 등의 사용자 액션을 처리

#### Next.js App Router
- Next.js 15의 App Router를 사용한 라우팅 시스템
- 서버 사이드 렌더링과 클라이언트 사이드 렌더링 지원
- 메타데이터 관리 및 SEO 최적화

#### React Components
- **MemoForm**: 메모 작성 및 편집을 위한 폼 컴포넌트
- **MemoList**: 메모 목록을 표시하고 필터링/검색 기능 제공
- **MemoItem**: 개별 메모를 렌더링하는 컴포넌트
- **Layout**: 전체 앱의 레이아웃과 공통 UI 요소

### 2. State Management (상태 관리)

#### useMemos Hook
- 메모 관련 모든 상태와 로직을 관리하는 커스텀 훅
- CRUD 연산, 검색, 필터링, 통계 등의 비즈니스 로직 포함

#### React Hooks
- **useState**: 메모 목록, 로딩 상태, 검색 쿼리 등의 로컬 상태 관리
- **useEffect**: 컴포넌트 생명주기에 따른 데이터 로딩 및 초기화
- **useCallback**: 함수 메모이제이션을 통한 성능 최적화

### 3. Data Layer (데이터 레이어)

#### localStorage Utils
- 브라우저 localStorage와의 상호작용을 담당하는 유틸리티
- 메모 CRUD 연산, 검색, 필터링 등의 데이터 조작 기능

#### Types
- TypeScript 타입 정의 (`Memo`, `MemoFormData`, `MemoCategory`)
- 타입 안전성과 개발자 경험 향상

#### Seed Data
- 앱 초기 실행 시 샘플 데이터 제공
- 사용자 경험 개선을 위한 초기 데이터 세팅

### 4. Browser Storage (브라우저 저장소)

#### localStorage
- 클라이언트 사이드 데이터 영속성 제공
- 별도의 백엔드 서버 없이 데이터 저장 및 관리

### 5. Development Tools (개발 도구)

- **TypeScript**: 정적 타입 체크 및 개발자 경험 향상
- **Tailwind CSS**: 유틸리티 기반 CSS 프레임워크로 빠른 스타일링
- **Prettier**: 코드 포맷팅 자동화
- **ESLint**: 코드 품질 및 일관성 관리
- **Playwright**: End-to-End 테스트 자동화

### 6. Build & Deploy (빌드 및 배포)

#### Next.js Build
- 프로덕션용 최적화된 빌드 생성
- 코드 분할, 트리 쉐이킹, 압축 등의 최적화 적용

#### Static Export
- 정적 파일로 내보내기 가능
- CDN 배포 및 호스팅 최적화

## 데이터 플로우

1. **사용자 액션** → User Interface에서 시작
2. **컴포넌트 상호작용** → React Components에서 이벤트 처리
3. **상태 업데이트** → useMemos Hook에서 상태 관리
4. **데이터 영속성** → localStorage Utils를 통해 브라우저 저장소에 저장
5. **UI 업데이트** → 상태 변경에 따른 컴포넌트 리렌더링

## 주요 특징

- **클라이언트 사이드 앱**: 별도의 백엔드 서버 없이 브라우저에서 완전히 동작
- **타입 안전성**: TypeScript를 활용한 강타입 시스템
- **반응형 디자인**: Tailwind CSS를 활용한 모바일 친화적 UI
- **성능 최적화**: React Hook을 활용한 메모이제이션 및 최적화
- **테스트 자동화**: Playwright를 통한 E2E 테스트 커버리지
- **개발자 경험**: 코드 포맷팅, 린팅, 타입 체크 등의 개발 도구 통합

## 확장 가능성

이 아키텍처는 다음과 같은 확장이 가능합니다:

1. **백엔드 API 연동**: localStorage 대신 서버 API 연동
2. **실시간 동기화**: WebSocket을 통한 실시간 데이터 동기화
3. **사용자 인증**: 다중 사용자 지원을 위한 인증 시스템
4. **클라우드 저장소**: 파일 업로드 및 클라우드 스토리지 연동
5. **PWA 기능**: 오프라인 지원 및 푸시 알림