// 17_usestate_deep_dive.jsx
import React, { useState } from 'react';

const UseStateDeepDive = () => {
    // ========== 기본 사용법 ==========
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');
    const [isVisible, setIsVisible] = useState(true);

    // ========== 초기값이 함수인 경우 (Lazy Initialization) ==========
    // 무거운 계산이 필요한 경우
    const [expensiveValue, setExpensiveValue] = useState(() => {
        console.log('무거운 계산 실행 (최초 1회)');
        let result = 0;
        for (let i = 0; i < 1000000; i++) {
            result += i;
        }
        return result;
    });

    // localStorage에서 초기값 로드
    const [savedData, setSavedData] = useState(() => {
        const stored = localStorage.getItem('myData');
        console.log('localStorage에서 데이터 로드');
        return stored ? JSON.parse(stored) : { name: '', count: 0 };
    });

    // ========== 객체 State 업데이트 ==========
    const [user, setUser] = useState({
        name: '',
        age: 0,
        email: '',
        address: {
            city: '',
            street: ''
        }
    });

    // ✅ 올바른 객체 업데이트 방법
    const updateUserName = (name) => {
        setUser(prev => ({ ...prev, name }));
    };

    const updateUserAge = (age) => {
        setUser(prev => ({ ...prev, age }));
    };

    const updateUserAddress = (field, value) => {
        setUser(prev => ({
            ...prev,
            address: { ...prev.address, [field]: value }
        }));
    };

    // ❌ 잘못된 방법 (직접 수정)
    // const wrongUpdate = () => {
    //   user.name = 'New Name'; // 직접 수정 - 리렌더링 안 됨
    //   setUser(user); // 참조가 같아서 React가 변경 감지 못함
    // };

    // ========== 배열 State 업데이트 ==========
    const [todos, setTodos] = useState([
        { id: 1, text: 'React 학습', completed: false },
        { id: 2, text: '면접 준비', completed: false }
    ]);

    // 추가
    const addTodo = (text) => {
        setTodos(prev => [...prev, { id: Date.now(), text, completed: false }]);
    };

    // 수정 (특정 항목)
    const toggleTodo = (id) => {
        setTodos(prev => prev.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    // 삭제
    const removeTodo = (id) => {
        setTodos(prev => prev.filter(todo => todo.id !== id));
    };

    // 수정 (조건부 업데이트)
    const updateTodoText = (id, newText) => {
        setTodos(prev => prev.map(todo =>
            todo.id === id ? { ...todo, text: newText } : todo
        ));
    };

    // 전체 업데이트
    const completeAll = () => {
        setTodos(prev => prev.map(todo => ({ ...todo, completed: true })));
    };

    // 조건부 필터링
    const removeCompleted = () => {
        setTodos(prev => prev.filter(todo => !todo.completed));
    };

    // ========== 함수형 업데이트 (이전 상태 참조) ==========
    const [counter, setCounter] = useState(0);

    // ❌ 문제가 있는 업데이트
    const badIncrement = () => {
        setCounter(counter + 1);
        setCounter(counter + 1); // 같은 값으로 두 번 덮어쓰기 (1만 증가)
    };

    // ✅ 함수형 업데이트
    const goodIncrement = () => {
        setCounter(prev => prev + 1);
        setCounter(prev => prev + 1); // prev가 정확히 전달되어 2 증가
    };

    // 비동기 상황에서의 함수형 업데이트
    const asyncIncrement = () => {
        setTimeout(() => {
            // ❌ 클로저 문제: 오래된 counter 값을 참조
            setCounter(counter + 1);
        }, 1000);
    };

    const asyncGoodIncrement = () => {
        setTimeout(() => {
            // ✅ 함수형 업데이트: 항상 최신 상태 참조
            setCounter(prev => prev + 1);
        }, 1000);
    };

    // ========== 여러 State vs 하나의 State 객체 ==========
    // 방법 1: 여러 개의 useState (권장: 독립적인 값)
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [age, setAge] = useState(0);

    // 방법 2: 하나의 객체 (권장: 관련된 값)
    const [person, setPerson] = useState({
        firstName: '',
        lastName: '',
        age: 0
    });

    // ========== State로 파생된 값 계산 ==========
    const [numbers, setNumbers] = useState([1, 2, 3, 4, 5]);

    // ❌ 나쁜 예: State에 파생값 저장
    // const [sum, setSum] = useState(0);
    // useEffect(() => {
    //   setSum(numbers.reduce((a, b) => a + b, 0));
    // }, [numbers]);

    // ✅ 좋은 예: 렌더링 시 직접 계산
    const sum = numbers.reduce((a, b) => a + b, 0);
    const average = sum / numbers.length;
    const filtered = numbers.filter(n => n > 3);

    // ========== State 업데이트의 배치 처리 ==========
    const [batchCount, setBatchCount] = useState(0);
    const [batchMessage, setBatchMessage] = useState('');

    const handleBatchUpdate = () => {
        // React는 이벤트 핸들러 내의 여러 setState를 배치 처리
        setBatchCount(prev => prev + 1);
        setBatchCount(prev => prev + 1);
        setBatchCount(prev => prev + 1);
        setBatchMessage('배치 처리됨 (한 번의 리렌더링)');
        // 최종적으로 3 증가, 리렌더링은 1번만 발생
    };

    const handleAsyncBatch = async () => {
        // 비동기 코드에서는 배치 처리가 다름
        setBatchCount(prev => prev + 1);
        await new Promise(resolve => setTimeout(resolve, 0));
        setBatchCount(prev => prev + 1);
        // React 18부터는 createRoot 사용 시 비동기 코드도 배치 처리
        setBatchMessage('React 18+에서는 비동기도 배치 처리');
    };

    // ========== State 리셋 패턴 ==========
    const [form, setForm] = useState({
        username: '',
        password: '',
        email: ''
    });

    const resetForm = () => {
        setForm({ username: '', password: '', email: '' });
    };

    const partialReset = () => {
        setForm(prev => ({ ...prev, username: '', password: '' }));
    };

    // ========== 조건부 State 업데이트 ==========
    const [status, setStatus] = useState('idle');

    const fetchData = () => {
        setStatus('loading');

        // API 호출 시뮬레이션
        setTimeout(() => {
            // 조건부 업데이트
            setStatus(prev => prev === 'loading' ? 'success' : prev);
        }, 1000);
    };

    // ========== State로 UI 상태 관리 ==========
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalData, setModalData] = useState(null);

    const openModal = (data) => {
        setModalData(data);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setModalData(null);
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <h1>useState 훅 심층 가이드</h1>

            {/* 기본 사용법 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>1. 기본 사용법</h2>
                <p>카운트: {count}</p>
                <button onClick={() => setCount(count + 1)}>증가</button>
                <button onClick={() => setCount(count - 1)}>감소</button>
                <button onClick={() => setCount(0)}>초기화</button>

                <p style={{ marginTop: '10px' }}>텍스트: {text}</p>
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="텍스트 입력"
                />

                <p>
                    <button onClick={() => setIsVisible(!isVisible)}>토글</button>
                    {isVisible && <span> 🟢 보이는 상태</span>}
                </p>
            </div>

            {/* 지연 초기화 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px', backgroundColor: '#e8f5e9' }}>
                <h2>2. 지연 초기화 (Lazy Initialization)</h2>
                <p>무거운 계산 결과: {expensiveValue}</p>
                <button onClick={() => setExpensiveValue(prev => prev + 1)}>증가</button>
                <p>저장된 데이터: {savedData.name}, {savedData.count}</p>
                <button onClick={() => {
                    const newData = { name: 'New Data', count: savedData.count + 1 };
                    setSavedData(newData);
                    localStorage.setItem('myData', JSON.stringify(newData));
                }}>데이터 저장</button>
                <small>※ 초기값이 함수면 최초 1회만 실행됨</small>
            </div>

            {/* 객체 State */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>3. 객체 State 업데이트</h2>
                <div>
                    <input
                        placeholder="이름"
                        value={user.name}
                        onChange={(e) => updateUserName(e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="나이"
                        value={user.age}
                        onChange={(e) => updateUserAge(Number(e.target.value))}
                    />
                    <input
                        placeholder="이메일"
                        value={user.email}
                        onChange={(e) => setUser(prev => ({ ...prev, email: e.target.value }))}
                    />
                </div>
                <div style={{ marginTop: '10px' }}>
                    <input
                        placeholder="도시"
                        value={user.address.city}
                        onChange={(e) => updateUserAddress('city', e.target.value)}
                    />
                    <input
                        placeholder="거리"
                        value={user.address.street}
                        onChange={(e) => updateUserAddress('street', e.target.value)}
                    />
                </div>
                <pre>{JSON.stringify(user, null, 2)}</pre>
                <small>※ 객체 업데이트는 항상 스프레드 연산자로 새 객체 생성</small>
            </div>

            {/* 배열 State */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>4. 배열 State 업데이트</h2>
                <div style={{ marginBottom: '10px' }}>
                    <input
                        id="todo-input"
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                addTodo(e.target.value);
                                e.target.value = '';
                            }
                        }}
                        placeholder="할 일 입력 후 Enter"
                    />
                    <button onClick={completeAll} style={{ marginLeft: '10px' }}>모두 완료</button>
                    <button onClick={removeCompleted} style={{ marginLeft: '5px' }}>완료 항목 삭제</button>
                </div>
                <ul>
                    {todos.map(todo => (
                        <li key={todo.id} style={{ marginBottom: '5px' }}>
                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => toggleTodo(todo.id)}
                            />
                            <span style={{
                                textDecoration: todo.completed ? 'line-through' : 'none',
                                marginLeft: '10px'
                            }}>
                                {todo.text}
                            </span>
                            <button
                                onClick={() => removeTodo(todo.id)}
                                style={{ marginLeft: '10px' }}
                            >
                                삭제
                            </button>
                            <button
                                onClick={() => {
                                    const newText = prompt('수정할 텍스트:', todo.text);
                                    if (newText) updateTodoText(todo.id, newText);
                                }}
                                style={{ marginLeft: '5px' }}
                            >
                                수정
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* 함수형 업데이트 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>5. 함수형 업데이트</h2>
                <p>카운터: {counter}</p>
                <button onClick={badIncrement}>❌ 일반 업데이트 (1만 증가)</button>
                <button onClick={goodIncrement} style={{ marginLeft: '10px' }}>✅ 함수형 업데이트 (2 증가)</button>
                <button onClick={asyncIncrement} style={{ marginLeft: '10px' }}>❌ 비동기 일반</button>
                <button onClick={asyncGoodIncrement} style={{ marginLeft: '10px' }}>✅ 비동기 함수형</button>
                <p><small>※ 함수형 업데이트는 항상 최신 상태를 참조</small></p>
            </div>

            {/* 배치 처리 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>6. State 업데이트 배치 처리</h2>
                <p>배치 카운트: {batchCount}</p>
                <p>{batchMessage}</p>
                <button onClick={handleBatchUpdate}>배치 업데이트 (3번 호출)</button>
                <button onClick={handleAsyncBatch} style={{ marginLeft: '10px' }}>비동기 배치</button>
                <p><small>※ React는 여러 setState를 배치 처리하여 리렌더링 최소화</small></p>
            </div>

            {/* State 리셋 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>7. State 리셋 패턴</h2>
                <div>
                    <input
                        placeholder="사용자명"
                        value={form.username}
                        onChange={(e) => setForm(prev => ({ ...prev, username: e.target.value }))}
                    />
                    <input
                        type="password"
                        placeholder="비밀번호"
                        value={form.password}
                        onChange={(e) => setForm(prev => ({ ...prev, password: e.target.value }))}
                    />
                    <input
                        placeholder="이메일"
                        value={form.email}
                        onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                    />
                </div>
                <div style={{ marginTop: '10px' }}>
                    <button onClick={resetForm}>전체 초기화</button>
                    <button onClick={partialReset} style={{ marginLeft: '10px' }}>부분 초기화</button>
                </div>
                <pre>{JSON.stringify(form, null, 2)}</pre>
            </div>

            {/* 모달 예제 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>8. 실전 예제: 모달 관리</h2>
                <button onClick={() => openModal({ title: '알림', message: '안녕하세요!' })}>
                    모달 열기
                </button>
                <button onClick={() => openModal({ title: '경고', message: '주의가 필요합니다!' })}>
                    경고 모달
                </button>

                {isModalOpen && (
                    <div style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000
                    }}>
                        <div style={{
                            backgroundColor: 'white',
                            padding: '20px',
                            borderRadius: '8px',
                            minWidth: '300px'
                        }}>
                            <h3>{modalData?.title}</h3>
                            <p>{modalData?.message}</p>
                            <button onClick={closeModal}>닫기</button>
                        </div>
                    </div>
                )}
            </div>

            {/* 파생 값 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>9. 파생 값 (렌더링 시 계산)</h2>
                <p>배열: [{numbers.join(', ')}]</p>
                <button onClick={() => setNumbers([...numbers, numbers.length + 1])}>추가</button>
                <button onClick={() => setNumbers(numbers.slice(0, -1))}>삭제</button>
                <p>합계: {sum}</p>
                <p>평균: {average}</p>
                <p>3보다 큰 수: [{filtered.join(', ')}]</p>
                <small>※ 파생 값은 State가 아닌 렌더링 중 계산</small>
            </div>

            {/* 비교: 여러 State vs 객체 State */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>10. 여러 State vs 하나의 객체 State</h2>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <div style={{ flex: 1 }}>
                        <h3>여러 개의 useState</h3>
                        <input
                            placeholder="이름"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                        />
                        <input
                            placeholder="성"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                        />
                        <input
                            type="number"
                            placeholder="나이"
                            value={age}
                            onChange={(e) => setAge(Number(e.target.value))}
                        />
                        <p>{firstName} {lastName}, {age}세</p>
                        <small>✅ 독립적인 값, 관련 없을 때 권장</small>
                    </div>
                    <div style={{ flex: 1 }}>
                        <h3>하나의 객체 State</h3>
                        <input
                            placeholder="이름"
                            value={person.firstName}
                            onChange={(e) => setPerson(prev => ({ ...prev, firstName: e.target.value }))}
                        />
                        <input
                            placeholder="성"
                            value={person.lastName}
                            onChange={(e) => setPerson(prev => ({ ...prev, lastName: e.target.value }))}
                        />
                        <input
                            type="number"
                            placeholder="나이"
                            value={person.age}
                            onChange={(e) => setPerson(prev => ({ ...prev, age: Number(e.target.value) }))}
                        />
                        <p>{person.firstName} {person.lastName}, {person.age}세</p>
                        <small>✅ 관련된 값들을 함께 관리할 때 권장</small>
                    </div>
                </div>
            </div>

            {/* 상태 관리 예제 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>11. 비동기 상태 관리</h2>
                <p>상태: {status}</p>
                <button onClick={fetchData} disabled={status === 'loading'}>
                    {status === 'loading' ? '로딩 중...' : '데이터 가져오기'}
                </button>
            </div>

            {/* 최종 요약 */}
            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#e3f2fd',
                borderLeft: '4px solid #2196f3'
            }}>
                <strong>📌 useState 핵심 규칙:</strong>
                <ul style={{ marginTop: '10px' }}>
                    <li>✅ <strong>직접 수정 금지</strong> - 항상 새 객체/배열 생성</li>
                    <li>✅ <strong>객체/배열은 스프레드</strong> 연산자 또는 map/filter 사용</li>
                    <li>✅ <strong>이전 상태 참조</strong> 시 함수형 업데이트 필수</li>
                    <li>✅ <strong>파생 값은 State에 저장하지 말고</strong> 렌더링 중 계산</li>
                    <li>✅ <strong>배치 처리</strong> 이해 - 여러 setState는 하나로 묶임</li>
                    <li>✅ <strong>비동기 업데이트</strong> 시 함수형 업데이트 권장</li>
                    <li>✅ <strong>무거운 초기값</strong>은 지연 초기화로 성능 최적화</li>
                    <li>✅ <strong>관련 없는 값</strong>은 여러 useState로 분리</li>
                    <li>✅ <strong>관련 있는 값</strong>은 하나의 객체 State로 그룹화</li>
                </ul>

                <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#fff3e0', borderRadius: '4px' }}>
                    <strong>💡 면접 답변 포인트:</strong>
                    <p>"useState는 함수형 컴포넌트에서 상태를 관리하는 기본 훅입니다.
                        배열 구조 분해로 [state, setState] 형태로 사용하며, 초기값을 함수로 전달하면 지연 초기화가 가능합니다.
                        상태 업데이트 시 불변성을 유지해야 하며, 이전 상태에 의존하는 업데이트는 함수형 업데이트를 사용해야 합니다.
                        React는 성능 최적화를 위해 여러 setState 호출을 배치 처리합니다."</p>
                </div>
            </div>
        </div>
    );
};

export default UseStateDeepDive;