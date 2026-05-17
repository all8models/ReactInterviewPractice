# addItemSlow 실행 흐름 분석

`addItemSlow` 함수가 호출되었을 때 일어나는 일련의 과정과 React의 배치 처리 방식과의 차이점을 정리한 문서입니다.

## 1. 이벤트 트리거 (Event Trigger)
- 사용자가 "직접 DOM 조작 (비효율적)" 버튼을 클릭합니다.
- 브라우저가 `addItemSlow` 함수를 직접 호출합니다.

## 2. `addItemSlow` 함수 실행 (직접 DOM 조작)
React의 Virtual DOM을 거치지 않고 브라우저 API를 사용하여 즉시 실행됩니다:
1.  **DOM 접근**: `document.getElementById('demo-list')`를 통해 실제 HTML 요소(ul)를 찾습니다.
2.  **요소 생성**: `document.createElement('li')`로 새로운 리스트 항목을 메모리에 생성합니다.
3.  **텍스트 설정**: 생성된 `<li>`에 `textContent`를 할당합니다.
4.  **DOM 삽입**: `list.appendChild(newItem)`를 호출하여 **실제 브라우저 DOM 트리에 즉시 추가**합니다.

## 3. 브라우저 렌더링 (Reflow/Repaint)
- `appendChild`가 호출되는 순간, 브라우저는 즉시 레이아웃을 다시 계산(Reflow)하고 화면을 다시 그립니다(Repaint).
- 이는 React가 여러 변경사항을 모아서 처리하는 것과 대조적으로, 호출될 때마다 즉각적인 계산 비용이 발생합니다.

## 4. 부수 효과 및 상태 미동기화
1.  **Ref 업데이트**: `actualDomCountRef.current++`가 실행되어 조작 횟수를 기록합니다. (이는 React Ref이므로 리렌더링을 일으키지 않습니다.)
2.  **MutationObserver 호출**: 실제 DOM이 변경되었으므로, `useEffect`에서 설정한 Observer가 이를 감지하고 콜백을 실행합니다.
    - 결과적으로 `actualDomCountRef`가 한 번 더 증가하고 콘솔에 로그가 찍힙니다.
3.  **Virtual DOM 불일치 (위험!)**: 
    - 실제 DOM에는 항목이 추가되었지만, React의 상태(`items`)는 변하지 않았습니다. 
    - **결과**: 나중에 다른 이유로 React 리렌더링이 발생하면, React는 자신의 상태(`items`)를 기준으로 DOM을 다시 그리기 때문에 직접 추가한 항목들은 **사라지게 됩니다.**

---

## 시퀀스 다이어그램

```mermaid
sequenceDiagram
    participant User as 사용자
    participant Handler as addItemSlow()
    participant DOM as 실제 브라우저 DOM
    participant React as React (State/V-DOM)
    participant Obs as MutationObserver

    User->>Handler: 버튼 클릭
    Handler->>DOM: getElementById / createElement
    Handler->>DOM: appendChild (직접 삽입)
    Note over DOM: 브라우저가 즉시 화면 갱신 (Reflow)
    
    Handler->>Handler: actualDomCountRef 증가
    Note over React: React 상태는 전혀 변하지 않음 (Sync 깨짐)
    
    DOM->>Obs: DOM 변경 감지
    Obs->>Obs: actualDomCountRef 증가 및 콘솔 출력
```

---

## addItemBatch vs addItemSlow 비교

| 비교 항목 | addItemBatch (React 방식) | addItemSlow (직접 조작 방식) |
| :--- | :--- | :--- |
| **조작 대상** | Virtual DOM | Actual DOM |
| **업데이트 시점** | 이벤트 종료 후 배치(Batch) 처리 | 코드 실행 즉시 |
| **렌더링 효율** | 여러 변경을 한 번의 DOM 업데이트로 처리 | 매 호출마다 DOM 업데이트 및 Reflow 발생 |
| **데이터 일관성** | 항상 상태(State)와 화면이 일치함 | 상태와 화면의 불일치 발생 가능성 높음 |
