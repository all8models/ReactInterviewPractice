// 16_passing_parameters.jsx
import React, { useState, useCallback, useRef } from 'react';

const PassingParametersDemo = () => {
    const [logs, setLogs] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const [performanceMeasure, setPerformanceMeasure] = useState({ renders: 0, lastRender: Date.now() });

    const addLog = (message) => {
        setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
    };

    // ========== 방법 1: 화살표 함수 (가장 간단) ==========
    const handleClickArrow = (param) => {
        addLog(`화살표 함수: ${param}`);
        console.log('화살표 함수 호출됨, 파라미터:', param);
    };

    // ========== 방법 2: bind 메서드 ==========
    const handleClickBind = (param) => {
        addLog(`bind 메서드: ${param}`);
        console.log('bind 호출됨, 파라미터:', param);
    };

    // ========== 방법 3: 래퍼 함수 ==========
    const handleClickWrapper = (param) => {
        addLog(`래퍼 함수: ${param}`);
        console.log('래퍼 함수 호출됨, 파라미터:', param);
    };

    // ========== 방법 4: 커링 함수 ==========
    const handleClickCurry = (param) => (event) => {
        addLog(`커링 함수: ${param}, 이벤트 타입: ${event.type}`);
        console.log('커링 함수 호출됨, 파라미터:', param, '이벤트:', event);
    };

    // ========== 방법 5: useCallback + 팩토리 함수 ==========
    const createHandler = useCallback((param) => {
        return (event) => {
            addLog(`useCallback 팩토리: ${param}`);
            console.log('useCallback 생성 핸들러, 파라미터:', param);
        };
    }, []);

    // ========== 방법 6: 데이터 속성 사용 (성능 최적화) ==========
    const handleDataAttribute = (event) => {
        const userId = event.currentTarget.dataset.userId;
        const action = event.currentTarget.dataset.action;
        addLog(`데이터 속성: userId=${userId}, action=${action}`);
        console.log('데이터 속성에서 파라미터 추출:', userId, action);
    };

    // ========== 방법 7: 이벤트 객체와 함께 전달 ==========
    const handleWithEvent = (param, event) => {
        addLog(`이벤트+파라미터: ${param}, 버튼 위치: (${event.clientX}, ${event.clientY})`);
        console.log('이벤트 객체와 파라미터:', param, event.type);
    };

    // ========== 성능 비교를 위한 컴포넌트 ==========
    const PerformanceTest = () => {
        const [count, setCount] = useState(0);

        // 리렌더링 횟수 추적
        performanceMeasure.renders++;

        // 방법 A: 인라인 화살표 함수 (매 렌더링마다 새 함수 생성)
        const inlineArrowHandler = (id) => {
            console.log(`인라인 화살표: ${id}`);
        };

        // 방법 B: useCallback으로 메모이제이션
        const memoizedHandler = useCallback((id) => {
            console.log(`메모이제이션: ${id}`);
        }, []);

        // 방법 C: 데이터 속성
        const dataAttributeHandler = (e) => {
            console.log(`데이터 속성: ${e.currentTarget.dataset.id}`);
        };

        return (
            <div style={{ border: '1px solid #ccc', padding: '10px', marginTop: '10px' }}>
                <p>리렌더링 횟수: {performanceMeasure.renders}</p>
                <button onClick={() => setCount(c => c + 1)}>부모 리렌더링</button>

                {/* 인라인 화살표 함수 - 새 함수 생성됨 */}
                <button onClick={() => inlineArrowHandler(1)} style={{ marginLeft: '10px' }}>
                    인라인 화살표
                </button>

                {/* useCallback - 함수 재사용 */}
                <button onClick={() => memoizedHandler(2)} style={{ marginLeft: '10px' }}>
                    useCallback
                </button>

                {/* 데이터 속성 - 이벤트 객체에서 파라미터 추출 */}
                <button
                    data-id="3"
                    onClick={dataAttributeHandler}
                    style={{ marginLeft: '10px' }}
                >
                    데이터 속성
                </button>
            </div>
        );
    };

    // ========== 리스트 렌더링에서의 성능 비교 ==========
    const ItemList = () => {
        const [items, setItems] = useState(
            Array.from({ length: 100 }, (_, i) => ({ id: i, name: `항목 ${i}` }))
        );
        const [selectedId, setSelectedIdInList] = useState(null);
        const renderCountRef = useRef(0);

        renderCountRef.current++;

        // ❌ 비효율적: 각 항목마다 화살표 함수 생성
        const handleBadSelect = (id) => {
            setSelectedIdInList(id);
            console.log(`선택됨 (비효율): ${id}`);
        };

        // ✅ 효율적: 데이터 속성 사용
        const handleGoodSelect = (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            setSelectedIdInList(id);
            console.log(`선택됨 (효율): ${id}`);
        };

        return (
            <div>
                <p>ItemList 리렌더링 횟수: {renderCountRef.current}</p>
                <p>선택된 항목: {selectedId}</p>
                <div style={{ maxHeight: '200px', overflow: 'auto' }}>
                    {/* 비효율적 방식 */}
                    <div style={{ marginBottom: '10px' }}>
                        <strong>❌ 비효율적 (각 항목마다 새 함수):</strong>
                        <div>
                            {items.slice(0, 5).map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => handleBadSelect(item.id)}
                                    style={{ margin: '2px' }}
                                >
                                    {item.name}
                                </button>
                            ))}
                            <small> (100개 항목이면 100개의 함수 생성)</small>
                        </div>
                    </div>

                    {/* 효율적 방식 */}
                    <div>
                        <strong>✅ 효율적 (데이터 속성):</strong>
                        <div>
                            {items.slice(0, 5).map(item => (
                                <button
                                    key={item.id}
                                    data-id={item.id}
                                    onClick={handleGoodSelect}
                                    style={{ margin: '2px' }}
                                >
                                    {item.name}
                                </button>
                            ))}
                            <small> (하나의 함수로 모든 항목 처리)</small>
                        </div>
                    </div>
                </div>
                <button onClick={() => setItems([...items])}>리스트 리렌더링</button>
            </div>
        );
    };

    // ========== 폼 입력 필드에서의 파라미터 전달 ==========
    const FormExample = () => {
        const [form, setForm] = useState({
            name: '',
            email: '',
            phone: ''
        });

        // 방법 1: 각 필드별 핸들러 (간단)
        const handleNameChange = (e) => {
            setForm(prev => ({ ...prev, name: e.target.value }));
        };

        // 방법 2: 공통 핸들러 + 필드 이름 전달 (권장)
        const handleFieldChange = (field) => (e) => {
            setForm(prev => ({ ...prev, [field]: e.target.value }));
            addLog(`필드 변경: ${field} = ${e.target.value}`);
        };

        // 방법 3: 데이터 속성 사용
        const handleDataFieldChange = (e) => {
            const field = e.target.dataset.field;
            setForm(prev => ({ ...prev, [field]: e.target.value }));
            addLog(`데이터 속성 필드 변경: ${field} = ${e.target.value}`);
        };

        return (
            <div>
                <div>
                    <label>이름 (커링): </label>
                    <input value={form.name} onChange={handleFieldChange('name')} />
                </div>
                <div>
                    <label>이메일 (데이터 속성): </label>
                    <input
                        data-field="email"
                        value={form.email}
                        onChange={handleDataFieldChange}
                    />
                </div>
                <div>
                    <label>전화번호 (개별 핸들러): </label>
                    <input value={form.phone} onChange={handleNameChange} />
                </div>
                <pre>{JSON.stringify(form, null, 2)}</pre>
            </div>
        );
    };

    // ========== 파라미터 + 이벤트 객체 동시 사용 ==========
    const handleComplex = (id, name, event) => {
        addLog(`복합 파라미터: id=${id}, name=${name}, button position=(${event.clientX}, ${event.clientY})`);
    };

    // ========== 삭제 확인 대화상자 ==========
    const [tasks, setTasks] = useState([
        { id: 1, text: 'React 학습', completed: false },
        { id: 2, text: '면접 준비', completed: false },
        { id: 3, text: '포트폴리오 작성', completed: false }
    ]);

    const deleteTask = (id, taskName) => {
        if (window.confirm(`${taskName}을(를) 삭제하시겠습니까?`)) {
            setTasks(tasks.filter(task => task.id !== id));
            addLog(`태스크 삭제됨: ${taskName} (id: ${id})`);
        }
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <h1>이벤트 핸들러에 파라미터 전달하기</h1>

            {/* 방법별 예제 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>1. 파라미터 전달 방법 6가지</h2>

                <div style={{ display: 'grid', gap: '10px' }}>
                    {/* 방법 1: 화살표 함수 */}
                    <div>
                        <button onClick={() => handleClickArrow('파라미터1')}>
                            방법 1: 화살표 함수
                        </button>
                        <small style={{ marginLeft: '10px' }}>✅ 간단, 직관적</small>
                        <small style={{ marginLeft: '10px', color: '#f44336' }}>⚠️ 매 렌더링 시 새 함수 생성</small>
                    </div>

                    {/* 방법 2: bind */}
                    <div>
                        <button onClick={handleClickBind.bind(null, '파라미터2')}>
                            방법 2: bind 메서드
                        </button>
                        <small style={{ marginLeft: '10px' }}>✅ 렌더링 외부에서 바인딩 가능</small>
                        <small style={{ marginLeft: '10px', color: '#f44336' }}>⚠️ this 바인딩 혼란 가능</small>
                    </div>

                    {/* 방법 3: 래퍼 함수 */}
                    <div>
                        <button onClick={() => { handleClickWrapper('파라미터3'); }}>
                            방법 3: 래퍼 함수
                        </button>
                        <small style={{ marginLeft: '10px' }}>✅ 복잡한 로직 처리 가능</small>
                    </div>

                    {/* 방법 4: 커링 함수 */}
                    <div>
                        <button onClick={handleClickCurry('파라미터4')}>
                            방법 4: 커링 함수
                        </button>
                        <small style={{ marginLeft: '10px' }}>✅ 함수형 프로그래밍 스타일</small>
                    </div>

                    {/* 방법 5: useCallback 팩토리 */}
                    <div>
                        <button onClick={createHandler('파라미터5')}>
                            방법 5: useCallback 팩토리
                        </button>
                        <small style={{ marginLeft: '10px' }}>✅ 성능 최적화</small>
                    </div>

                    {/* 방법 6: 데이터 속성 */}
                    <div>
                        <button data-user-id="123" data-action="delete" onClick={handleDataAttribute}>
                            방법 6: 데이터 속성
                        </button>
                        <small style={{ marginLeft: '10px' }}>✅ 최고의 성능 (하나의 핸들러)</small>
                    </div>
                </div>
            </div>

            {/* 이벤트 객체와 함께 전달 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>2. 이벤트 객체와 함께 파라미터 전달</h2>
                <button onClick={(e) => handleWithEvent('커스텀 데이터', e)}>
                    클릭 (이벤트 객체 + 파라미터)
                </button>
                <p><small>※ 화살표 함수에서 명시적으로 이벤트 객체 전달</small></p>
            </div>

            {/* 성능 비교 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>3. 성능 비교 데모</h2>
                <PerformanceTest />
                <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#fff3e0' }}>
                    <strong>🎯 성능 팁:</strong>
                    <ul>
                        <li>✅ 리스트 항목이 많을 때는 <strong>데이터 속성</strong> 사용</li>
                        <li>✅ useCallback으로 <strong>함수 참조 안정화</strong></li>
                        <li>❌ 인라인 화살표 함수는 <strong>작은 컴포넌트</strong>에서만 사용</li>
                        <li>❌ <strong>대규모 리스트</strong>에서는 각 항목마다 함수 생성 지양</li>
                    </ul>
                </div>
            </div>

            {/* 리스트 렌더링 성능 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>4. 리스트 렌더링에서의 성능 비교</h2>
                <ItemList />
            </div>

            {/* 폼 예제 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>5. 폼 입력 필드에서 파라미터 전달</h2>
                <FormExample />
            </div>

            {/* 실전 예제: Todo 삭제 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>6. 실전 예제: Todo 리스트 (삭제 확인)</h2>
                <ul>
                    {tasks.map(task => (
                        <li key={task.id} style={{ marginBottom: '5px' }}>
                            {task.text}
                            <button
                                onClick={() => deleteTask(task.id, task.text)}
                                style={{ marginLeft: '10px', backgroundColor: '#f44336', color: 'white' }}
                            >
                                삭제
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* 이벤트 로그 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>7. 이벤트 로그</h2>
                <div style={{ maxHeight: '150px', overflow: 'auto', fontSize: '12px', backgroundColor: '#f5f5f5', padding: '10px' }}>
                    {logs.map((log, i) => (
                        <div key={i}>{log}</div>
                    ))}
                </div>
                <button onClick={() => setLogs([])} style={{ marginTop: '10px' }}>로그 초기화</button>
            </div>

            {/* 최종 요약 */}
            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#e8f5e9',
                borderLeft: '4px solid #4caf50'
            }}>
                <strong>📌 파라미터 전달 방법 비교:</strong>
                <table style={{ width: '100%', marginTop: '10px', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#c8e6c9' }}>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>방법</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>장점</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>단점</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>권장 상황</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{ backgroundColor: '#fff' }}>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>화살표 함수</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>간단, 직관적</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>매 렌더링 새 함수</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>소규모, 단순 컴포넌트</td>
                        </tr>
                        <tr style={{ backgroundColor: '#f9f9f9' }}>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>bind</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>사전 바인딩 가능</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>this 혼란, 새 함수 생성</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>클래스 컴포넌트</td>
                        </tr>
                        <tr style={{ backgroundColor: '#fff' }}>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>useCallback</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>메모이제이션</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>코드 복잡도 증가</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>자식 컴포넌트 최적화</td>
                        </tr>
                        <tr style={{ backgroundColor: '#f9f9f9' }}>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>데이터 속성</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>최고 성능 (함수 1개)</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>DOM 속성 의존</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>대규모 리스트</td>
                        </tr>
                    </tbody>
                </table>

                <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#fff3e0', borderRadius: '4px' }}>
                    <strong>💡 면접 답변 포인트:</strong>
                    <p>"이벤트 핸들러에 파라미터를 전달하는 방법은 여러 가지가 있습니다.
                        가장 간단한 방법은 화살표 함수를 사용하는 것이지만, 성능이 중요한 대규모 리스트에서는
                        데이터 속성을 사용하여 하나의 핸들러로 모든 항목을 처리하는 것이 효율적입니다.
                        useCallback을 사용하면 함수 참조를 메모이제이션하여 불필요한 자식 컴포넌트의 리렌더링을 방지할 수 있습니다."</p>
                </div>
            </div>
        </div>
    );
};

export default PassingParametersDemo;