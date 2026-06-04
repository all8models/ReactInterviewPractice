# React 함수 컴포넌트 생명주기 (Lifecycle)

React의 함수 컴포넌트 생명주기(Lifecycle)는 크게 **3가지 단계(마운트 → 업데이트 → 언마운트)**로 나눌 수 있습니다. 클래스 컴포넌트처럼 이름이 정해진 메서드(`componentDidMount` 등)가 있는 것은 아니지만, 컴포넌트 함수 자체가 실행되는 과정과 **`useEffect` 훅(Hook)**을 통해 생명주기의 흐름을 관리합니다.

---

## 1. 마운트 (Mount) 🌱 : 컴포넌트가 처음 화면에 나타날 때

컴포넌트가 애플리케이션에 처음 불려 나와 브라우저 화면에 그려지는 과정입니다.

1. **컴포넌트 함수 호출**: React가 컴포넌트 함수를 위에서부터 아래로 쭉 실행합니다.
2. **상태(State) 초기화**: `useState` 등을 통해 선언된 초기 상태값들이 메모리에 등록됩니다.
3. **JSX 반환(Render)**: 컴포넌트가 화면에 어떻게 보여질지 정의한 HTML 모양의 코드(JSX)를 반환(return)합니다.
4. **DOM 업데이트 (Commit)**: React가 반환된 JSX를 실제 브라우저 DOM에 반영합니다.
5. **브라우저 페인트**: 브라우저가 화면에 실제 UI를 시각적으로 그립니다. **(이 시점에 사용자는 화면을 봅니다)**
6. **Effect 실행**: `useEffect` 안에 정의된 콜백 함수가 실행됩니다.
   - *💡 API 서버에서 데이터를 가져오거나, 타이머를 설정하는 등의 작업은 화면이 그려진 직후인 이때 진행하는 것이 좋습니다.*

## 2. 업데이트 (Update) 🔄 : 컴포넌트의 정보가 변경될 때

부모 컴포넌트가 전달하는 `Props`가 바뀌거나, 컴포넌트 내부에 있는 `State`(상태)가 변경되어 **화면을 다시 그리는(리렌더링)** 과정입니다.

1. **상태 또는 Props 변경**: 버튼 클릭 등으로 `setState`가 호출되거나 새로운 Props를 받습니다.
2. **컴포넌트 함수 재호출**: 변경된 값을 바탕으로 컴포넌트 함수가 **처음부터 다시 실행**됩니다. (단, 상태는 초기화되지 않고 현재 유지된 값을 가져옵니다.)
3. **새로운 JSX 반환(Render)**: 변경된 데이터가 적용된 새로운 JSX를 반환합니다.
4. **DOM 업데이트 (Commit)**: React가 이전 화면의 가상 DOM과 새로운 가상 DOM을 비교하여 **변경된 부분만** 실제 브라우저 DOM에 재빠르게 덮어씌웁니다.
5. **브라우저 페인트**: 브라우저가 변경된 부분의 화면을 다시 그립니다.
6. **이전 Effect 정리 (Cleanup)**: 이전 렌더링에서 실행되었던 `useEffect` 내부의 `return` 함수(클린업 함수)가 먼저 실행되어, 이전 상태와 관련된 찌꺼기를 정리합니다.
7. **새로운 Effect 실행**: 변경된 값에 맞추어 새로운 `useEffect` 함수가 다시 실행됩니다. (의존성 배열 `[deps]`에 있는 값이 변했을 때만 실행됩니다.)

## 3. 언마운트 (Unmount) 🍂 : 컴포넌트가 화면에서 사라질 때

다른 페이지로 이동하거나, 조건부 렌더링(예: `isOpen && <Modal />`)에 의해 컴포넌트가 더 이상 화면에 필요 없어질 때의 과정입니다.

1. **컴포넌트 제거 결정**: React가 해당 컴포넌트를 화면에서 지우기로 판단합니다.
2. **마지막 Effect 정리 (Cleanup)**: 컴포넌트가 완전히 사라지기 직전에 `useEffect`의 `return` 함수가 **마지막으로 한 번** 실행됩니다.
   - *💡 실행시켜 둔 타이머를 끄거나(`clearInterval`), 등록해 둔 이벤트 리스너를 제거하는 등의 "마무리 청소"를 여기서 해야 메모리 누수가 발생하지 않습니다.*
3. **DOM에서 제거**: 실제 브라우저 화면(DOM)에서 컴포넌트가 흔적도 없이 삭제됩니다.

---

## 📊 한눈에 보는 흐름도

```mermaid
sequenceDiagram
    participant React as React
    participant Component as 컴포넌트 함수
    participant Browser as 브라우저 화면
    participant Effect as useEffect

    Note over React, Effect: 1. 마운트 (Mount) - 처음 렌더링
    React->>Component: 함수 호출 (State 초기화)
    Component-->>React: UI 구조 (JSX) 반환
    React->>Browser: 실제 DOM에 적용
    Browser->>Browser: 화면 그리기 (Paint)
    React->>Effect: Effect 콜백 실행 (API 요청 등)

    Note over React, Effect: 2. 업데이트 (Update) - 상태(State)/Props 변경
    React->>Component: 함수 재호출 (변경된 State 반영)
    Component-->>React: 새로운 UI 구조 (JSX) 반환
    React->>Browser: 달라진 부분만 실제 DOM에 적용
    Browser->>Browser: 화면 다시 그리기 (Repaint)
    React->>Effect: 이전 Effect의 Cleanup (정리) 함수 실행
    React->>Effect: 새로운 Effect 콜백 실행

    Note over React, Effect: 3. 언마운트 (Unmount) - 컴포넌트 삭제
    React->>Effect: 마지막 Cleanup (정리) 함수 실행
    React->>Browser: DOM에서 완전히 제거됨
```

> **가장 중요한 핵심 요약:**
> 함수 컴포넌트의 렌더링은 **"단순히 함수를 다시 한 번 위에서부터 아래로 실행하는 것"**입니다. 이 과정 속에서 '화면 그리기'와 무관한 외부 작업(API 통신, 구독 등 부수 효과)을 원하는 타이밍에 안전하게 끼워 넣기 위해 **`useEffect`**를 사용한다고 이해하시면 좋습니다!

---

## 🌐 번외: 생명주기(Lifecycle)를 가지는 다른 객체들

컴포넌트의 **생성(Mount) ➡️ 업데이트(Update) ➡️ 소멸(Unmount/Destroy)** 흐름은 React에만 국한되지 않고, 소프트웨어 공학의 다양한 분야에서 널리 쓰이는 핵심 패러다임입니다. 대표적인 예시들은 다음과 같습니다.

### 1. 모바일 앱 화면 (Android & iOS)
모바일 앱의 화면 단위 객체들은 사용자의 조작과 시스템 환경에 대응하기 위해 매우 정교하고 엄격한 생명주기를 따릅니다.
* **Android (Activity / Fragment)**
  * **마운트**: `onCreate()` (생성) ➡️ `onStart()` ➡️ `onResume()` (화면 활성화)
  * **업데이트**: 포그라운드에서 실행되며 사용자 상호작용 및 UI 데이터 갱신
  * **언마운트**: `onPause()` ➡️ `onStop()` ➡️ `onDestroy()` (메모리 해제 및 소멸)
* **iOS (UIViewController)**
  * `viewDidLoad()` (화면 로드) ➡️ `viewWillAppear()` ➡️ `viewDidDisappear()` (화면 사라짐) ➡️ `deinit` (메모리 소멸)

### 2. 게임 엔진의 오브젝트 (Unity & Unreal Engine)
게임 내 캐릭터, 장애물, 총알, UI 요소 등 게임상의 모든 물리적/논리적 객체도 수명 주기를 가집니다.
* **Unity (MonoBehaviour)**
  * **마운트**: `Awake()` (객체 인스턴스화) ➡️ `Start()` (첫 프레임 실행 직전 초기화)
  * **업데이트**: `Update()` / `FixedUpdate()` (초당 수십 번씩 호출되며 실시간 움직임이나 물리 연산 처리)
  * **언마운트**: `OnDisable()` (비활성화) ➡️ `OnDestroy()` (오브젝트 영구 제거)

### 3. 브라우저의 실제 DOM 엘리먼트 (HTML Custom Elements)
React 같은 라이브러리를 쓰지 않는 웹 표준 기술(Web Components API)에서도 컴포넌트의 생명주기와 완벽히 매핑되는 메서드들을 기본 제공합니다.
* `connectedCallback()`: 엘리먼트가 브라우저 DOM에 처음 삽입될 때 **(Mount)**
* `attributeChangedCallback()`: 엘리먼트의 속성(Attribute)이 변경되거나 갱신될 때 **(Update)**
* `disconnectedCallback()`: 엘리먼트가 DOM에서 완전히 제거될 때 **(Unmount)**

### 4. 다른 프론트엔드 프레임워크의 컴포넌트
대부분의 현대 UI 프레임워크 역시 동일한 개념의 라이프사이클 메서드를 제공합니다.
* **Svelte**: `onMount` ➡️ `beforeUpdate` / `afterUpdate` ➡️ `onDestroy`
* **Vue.js**: `mounted` ➡️ `updated` ➡️ `unmounted` (또는 Vue 2의 `destroyed`)

### 5. 백엔드 및 시스템 리소스 관리
메모리와 네트워크 커넥션을 효율적으로 관리하고 성능 누수(Leak)를 방지하기 위해 백엔드 분야에서도 생명주기 관리가 필수적입니다.
* **데이터베이스 커넥션 풀 (Connection Pool)**
  * **생성 (마운트)**: 데이터베이스와의 세션 채널을 미리 일정량 생성하여 메모리에 적재
  * **사용/갱신 (업데이트)**: 클라이언트 API 요청 시 커넥션을 임대해주고 상태를 관리
  * **소멸 (언마운트)**: 사용하지 않는 연결을 끊거나(`Close`), 서버 종료 시 안전하게 리소스 반환

