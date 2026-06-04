# 🎯 24_ComponentLifeCycle 초기화 시퀀스 가이드

이 문서는 `24_ComponentLifeCycle.jsx` 파일의 전체 예제가 웹 페이지에 **최초로 렌더링(Mount)될 때** 발생하는 내부 메커니즘과 동작 순서를 시간의 흐름(Sequence)에 따라 상세하게 추적합니다.

특히, 개발 환경(Development Mode)에서 발생하는 **React 18 Strict Mode의 가상 마운트/언마운트 시뮬레이션** 및 **콘솔 중복 출력 현상**을 포함하여 분석합니다.

---

## ⚡ 1. 왜 로그가 이렇게 많이, 중복되어 찍힐까요? (React 18 Strict Mode)

사용자께서 보신 실제 로그에는 컴포넌트가 생겨나고(`마운트`), 지워지고(`언마운트`), 다시 생겨나는(`리마운트`) 일련의 긴 흐름이 포함되어 있습니다.

```text
1. [첫 번째 마운트]
24_ComponentLifeCycle.jsx:30 🔍 검색어 변경됨: ""
24_ComponentLifeCycle.jsx:65 👤 사용자 데이터 로드 시작: 1
24_ComponentLifeCycle.jsx:113 🎨 App 컴포넌트 마운트
24_ComponentLifeCycle.jsx:117 앱 초기화 완료

2. [Strict Mode 강제 언마운트 (정리)]
installHook.js:1 👋 App 컴포넌트 언마운트
installHook.js:1 🧹 이전 사용자 데이터 정리

3. [두 번째 마운트 (재시작)]
installHook.js:1 🔍 검색어 변경됨: ""
installHook.js:1 👤 사용자 데이터 로드 시작: 1
installHook.js:1 🎨 App 컴포넌트 마운트
installHook.js:1 앱 초기화 완료

4. [비동기 완료 후 업데이트 (중복 표시 '2' 발생)]
2  24_ComponentLifeCycle.jsx:92 ✅ 사용자 정보 업데이트됨: Leanne Graham
```

> [!NOTE]
> **React 18 `StrictMode` 란?**
> React 18 개발 모드에서는 컴포넌트에 **메모리 누수(Memory Leak)**나 **클린업 누락**이 있는지 검사하기 위해, **컴포넌트를 렌더링한 후 즉시 언마운트하고 다시 한 번 마운트**하는 특수한 검사 단계를 가집니다.
> 이 과정에서 `useEffect`의 **클린업 함수(return () => { ... })**가 정상 동작하는지 테스트하게 됩니다.

---

## 📊 2. Strict Mode 반영 정밀 시퀀스 다이어그램

아래 다이어그램은 React 18 Strict Mode 환경에서 발생하는 **첫 마운트 ➡️ 클린업(언마운트) ➡️ 재마운트 ➡️ 비동기 완료 및 중복 렌더링**의 전체 순서를 설명합니다.

```mermaid
sequenceDiagram
    autonumber
    participant R as React Core (Strict Mode)
    participant P as ComponentLifeCycle (Parent)
    participant S as SearchComponent (Child)
    participant U as UserProfile (Child)
    participant API as JSONPlaceholder API

    rect rgb(240, 248, 255)
        Note over R, U: 1단계. 첫 번째 마운트 (First Mount)
        R->>P: 1-1. Parent 컴포넌트 가상 DOM 빌드
        P->>S: 1-2. SearchComponent 호출
        P->>U: 1-3. UserProfile 호출
        R->>R: 브라우저 DOM 최초 Paint
        R->>S: 1-4. SearchComponent useEffect 실행
        Note over S: 🔍 검색어 변경됨: "" (1차)
        R->>U: 1-5. UserProfile useEffect(userId) 실행
        Note over U: 👤 사용자 데이터 로드 시작: 1 (1차)
        Note over U: fetchUser() API 요청 전송
        U->>API: GET /users/1 (Req #1)
        R->>P: 1-6. ComponentLifeCycle useEffect 실행
        Note over P: 🎨 App 컴포넌트 마운트 (1차)
        Note over P: 앱 초기화 완료 (1차)
    end

    rect rgb(255, 230, 230)
        Note over R, U: 2단계. Strict Mode 검사용 강제 언마운트 (Cleanup Simulation)
        R->>P: 2-1. ComponentLifeCycle useEffect의 Cleanup 실행
        Note over P: 👋 App 컴포넌트 언마운트 (클린업 실행)
        R->>U: 2-2. UserProfile useEffect(userId)의 Cleanup 실행
        Note over U: 🧹 이전 사용자 데이터 정리 (클린업 실행)
    end

    rect rgb(240, 255, 240)
        Note over R, U: 3단계. 두 번째 마운트 (Second Mount - 리바인딩)
        R->>P: 3-1. Parent 컴포넌트 가상 DOM 다시 빌드
        P->>S: 3-2. SearchComponent 호출
        P->>U: 3-3. UserProfile 호출
        R->>R: 브라우저 DOM 재정렬 및 Paint
        R->>S: 3-4. SearchComponent useEffect 실행 (재호출)
        Note over S: 🔍 검색어 변경됨: "" (2차)
        R->>U: 3-5. UserProfile useEffect(userId) 실행 (재호출)
        Note over U: 👤 사용자 데이터 로드 시작: 1 (2차)
        Note over U: fetchUser() API 두 번째 요청 전송
        U->>API: GET /users/1 (Req #2)
        R->>P: 3-6. ComponentLifeCycle useEffect 실행 (재호출)
        Note over P: 🎨 App 컴포넌트 마운트 (2차)
        Note over P: 앱 초기화 완료 (2차)
    end

    rect rgb(255, 245, 220)
        Note over U, API: 4단계. 비동기 API 수신 및 2회 렌더링 업데이트
        API-->>U: Req #1 응답 완료 (Leanne Graham 데이터)
        Note over U: setUser(data), setLoading(false) 호출 -> 리렌더링 트리거
        R->>U: UserProfile 업데이트 렌더링 (1회차)
        R->>U: UserProfile useEffect(user) 실행
        Note over U: ✅ 사용자 정보 업데이트됨: Leanne Graham

        API-->>U: Req #2 응답 완료 (Leanne Graham 데이터 동일 도착)
        Note over U: setUser(data), setLoading(false) 호출 -> 동일 데이터 갱신
        R->>U: UserProfile 업데이트 렌더링 (2회차)
        R->>U: UserProfile useEffect(user) 실행
        Note over U: ✅ 사용자 정보 업데이트됨: Leanne Graham
        
        Note over R, U: ※ 브라우저 콘솔은 동일한 내용의 로그 2개가 연속 출력되면<br/>좌측에 숫자 배지 '2'를 띄워 하나로 합쳐서 보여줍니다!
    end
```

---

## 📝 3. 로그 기반 타임라인 심층 해설

사용자께서 보신 실제 로그의 세부 상황과 동작 원리를 타임라인별로 해설합니다.

### 1️⃣ 1차 마운트
* **`🔍 검색어 변경됨: ""`** (Line 30)
  * 자식 컴포넌트 `SearchComponent`가 화면에 그려진 뒤 실행된 첫 번째 라이프사이클 로그입니다.
* **`👤 사용자 데이터 로드 시작: 1`** (Line 65)
  * 자식 컴포넌트 `UserProfile`이 화면에 그려진 뒤 첫 번째 `useEffect`가 동작하여 **첫 번째 비동기 API 요청(Req #1)**을 가동합니다.
* **`🎨 App 컴포넌트 마운트`** & **`앱 초기화 완료`** (Line 113, 117)
  * 모든 자식들의 마운트 단계가 끝나고 비로소 부모 컴포넌트 `ComponentLifeCycle`의 마운트 이펙트가 실행되어 앱 초기화 절차를 완료합니다.

---

### 2️⃣ Strict Mode 클린업 (언마운트 시뮬레이션)
React 엔진은 개발 단계에서의 잠재적인 버그를 걸러내기 위해 가상으로 모든 이펙트들을 **회수(Clean up)**합니다.
* **`👋 App 컴포넌트 언마운트`** (installHook.js)
  * 부모 컴포넌트의 이펙트 클린업 함수가 실행됩니다.
* **`🧹 이전 사용자 데이터 정리`** (installHook.js)
  * 자식 컴포넌트 `UserProfile`의 `useEffect` 클린업 함수가 실행되어 이전 상태들의 찌꺼기를 정리합니다.

---

### 3️⃣ 2차 마운트 (리마운트)
정리가 완료되면 곧바로 컴포넌트들을 다시 정상 배치하며 `useEffect`를 완전히 새롭게 바인딩합니다.
* **`🔍 검색어 변경됨: ""`** (installHook.js)
  * `SearchComponent`가 리마운트되며 두 번째 이펙트가 발동합니다.
* **`👤 사용자 데이터 로드 시작: 1`** (installHook.js)
  * `UserProfile`이 리마운트되며 두 번째 `useEffect`가 작동하고, **두 번째 비동기 API 요청(Req #2)**을 서버로 다시 쏘아 올립니다.
* **`🎨 App 컴포넌트 마운트`** & **`앱 초기화 완료`** (installHook.js)
  * 부모 컴포넌트가 다시 이펙트를 바인딩하며 앱 초기화 완료 문구를 출력합니다.

---

### 4️⃣ 비동기 완료 및 중복 렌더링 (숫자 배지 '2'의 비밀)
백그라운드에서 실행되었던 1차 API 요청(Req #1)과 2차 API 요청(Req #2)에 대한 데이터가 차례대로 도착합니다.

1. **Req #1 완료**: 사용자 데이터 `Leanne Graham`이 도착합니다. `UserProfile` 컴포넌트가 업데이트 렌더링을 진행하며 `✅ 사용자 정보 업데이트됨: Leanne Graham`이 **처음으로** 콘솔에 기록됩니다.
2. **Req #2 완료**: 똑같이 두 번째 요청의 응답이 도착합니다. `UserProfile`이 한 번 더 업데이트되고 `✅ 사용자 정보 업데이트됨: Leanne Graham`이 **연속으로** 기록됩니다.
3. **콘솔 머징(Merging)**: 크롬 등 모던 웹 브라우저의 개발자 도구 콘솔은 **동일한 로그가 같은 줄에서 반복하여 출력되면 하나로 축약하고 왼쪽에 숫자 배지 `2`**를 보여줍니다. 그래서 화면에는 `2`가 달린 상태로 나타나게 됩니다.

---

## 💡 요약: Strict Mode는 안전한가요?
네! 이는 리액트 개발 환경에서만 발생하는 **의도적이고 정상적인 현상**이며, 서비스를 프로덕션 빌드(`npm run build`)하여 배포하면 Strict Mode 시뮬레이션이 모두 생략되므로 **정확히 한 번씩만 마운트되고 API 역시 딱 한 번만 깔끔하게 호출**됩니다.
