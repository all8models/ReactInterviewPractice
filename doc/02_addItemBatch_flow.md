# addItemBatch 실행 흐름 분석

`addItemBatch` 함수가 실행되었을 때 일어나는 일련의 흐름(함수 호출 및 React 내부 동작)을 정리한 문서입니다.

## 1. 이벤트 트리거 (Event Trigger)
- 사용자가 "React 방식 (배치 처리) - 항목 3개 추가" 버튼을 클릭합니다.
- 브라우저의 클릭 이벤트가 발생하고, React의 이벤트 시스템이 이를 캡처하여 `addItemBatch` 함수를 호출합니다.

## 2. `addItemBatch` 함수 실행 (Execution)
함수 내부에서 다음과 같은 상태 변경 함수들이 순차적으로 호출됩니다:
1.  **`setItems(prev => [...prev, prev.length + 1])`** 호출 (1회차)
2.  **`setItems(prev => [...prev, prev.length + 1])`** 호출 (2회차)
3.  **`setItems(prev => [...prev, prev.length + 1])`** 호출 (3회차)
4.  **`setUpdateCount(prev => prev + 1)`** 호출

> [!IMPORTANT]
> **React의 배치(Batching) 처리**: 
> 이 시점에서 React는 상태가 변경되었다는 것을 인지하지만, 성능 최적화를 위해 즉시 리렌더링을 수행하지 않습니다. 대신 이 호출들을 큐(Queue)에 쌓아두고 이벤트 핸들러가 종료될 때까지 기다립니다.

## 3. 리렌더링 단계 (Re-render Phase)
`addItemBatch` 함수 실행이 완료되면 React가 스케줄링된 업데이트를 수행합니다:
1.  **`VirtualDomDemo()` 함수 재호출**: 컴포넌트 함수 자체가 다시 실행됩니다. 이때 `items`와 `updateCount`는 업데이트된 최종 값을 가집니다.
2.  **Virtual DOM 생성**: 함수의 반환값(JSX)을 기반으로 새로운 가상 DOM 트리를 생성합니다.
3.  **Diffing (비교)**: React가 이전 가상 DOM 트리와 현재 새 트리를 비교하여 바뀐 부분(새로 추가된 `<li>` 태그 3개)을 찾아냅니다.

## 4. 커밋 단계 (Commit Phase)
1.  **실제 DOM 업데이트**: 계산된 차이점(Patch)을 실제 브라우저 DOM(`ul#demo-list`)에 한 번에 적용합니다.
    - 이때 실제 DOM 조작은 3번의 `setItems` 호출에도 불구하고 **단 1번**만 발생합니다.

## 5. 부수 효과 (Side Effects)
1.  **`MutationObserver` 콜백 호출**: 설정된 Observer가 실제 DOM의 변화를 감지합니다.
2.  **익명 함수 실행 (Observer Callback)**:
    - `actualDomCountRef.current++` 실행
    - `console.log(`실제 DOM 조작 횟수: ...`)` 실행

---

## 시퀀스 다이어그램

```mermaid
sequenceDiagram
    participant User as 사용자
    participant Handler as addItemBatch()
    participant React as React Engine (V-DOM)
    participant DOM as 실제 DOM
    participant Obs as MutationObserver

    User->>Handler: 버튼 클릭
    Handler->>React: 1. setItems (업데이트 예약)
    Handler->>React: 2. setItems (업데이트 예약)
    Handler->>React: 3. setItems (업데이트 예약)
    Handler->>React: 4. setUpdateCount (업데이트 예약)
    Note over Handler: 함수 종료 (Batch 완료)
    
    React->>React: 컴포넌트 함수 재실행 (Re-render)
    React->>React: V-DOM Diffing
    React->>DOM: 최소한의 변경사항 적용 (Commit)
    
    DOM->>Obs: DOM 변경 감지
    Obs->>Obs: actualDomCountRef 증가 및 콘솔 출력
```
