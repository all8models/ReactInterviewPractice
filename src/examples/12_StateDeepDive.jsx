// 12_state_deep_dive.jsx
import React, { useState } from 'react';

const StateDeepDive = () => {
    // ========== 기본 State ==========
    const [count, setCount] = useState(0);
    const [text, setText] = useState('');
    const [isVisible, setIsVisible] = useState(true);

    // ========== 객체 State ==========
    const [user, setUser] = useState({
        name: '',
        email: '',
        age: 0,
        preferences: {
            theme: 'light',
            notifications: true
        }
    });

    // ========== 배열 State ==========
    const [todos, setTodos] = useState([
        { id: 1, text: 'React 학습', completed: false },
        { id: 2, text: '면접 준비', completed: false }
    ]);

    // ========== 지연 초기화 (Lazy Initialization) ==========
    // 무거운 계산이 필요한 경우 함수로 전달하여 최초 1회만 실행
    const [expensiveValue, setExpensiveValue] = useState(() => {
        console.log('무거운 계산 실행됨 (최초 1회만)');
        let result = 0;
        for (let i = 0; i < 1000000; i++) {
            result += i;
        }
        return result;
    });

    // ========== 객체 State 업데이트 (불변성) ==========
    const updateUserName = (newName) => {
        // ❌ 잘못된 방법: 직접 수정
        // user.name = newName;
        // setUser(user);

        // ✅ 올바른 방법: 새 객체 생성
        setUser(prev => ({
            ...prev,
            name: newName
        }));
    };

    const updateUserPreferences = (key, value) => {
        setUser(prev => ({
            ...prev,
            preferences: {
                ...prev.preferences,
                [key]: value
            }
        }));
    };

    // ========== 배열 State 업데이트 (불변성) ==========
    const addTodo = (text) => {
        // ✅ 추가
        setTodos(prev => [
            ...prev,
            { id: Date.now(), text, completed: false }
        ]);
    };

    const toggleTodo = (id) => {
        // ✅ 수정 (map 사용)
        setTodos(prev => prev.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id) => {
        // ✅ 삭제 (filter 사용)
        setTodos(prev => prev.filter(todo => todo.id !== id));
    };

    const updateTodoText = (id, newText) => {
        // ✅ 수정
        setTodos(prev => prev.map(todo =>
            todo.id === id ? { ...todo, text: newText } : todo
        ));
    };

    const clearCompleted = () => {
        // ✅ 필터링
        setTodos(prev => prev.filter(todo => !todo.completed));
    };

    // ========== 함수형 업데이트 (이전 상태 참조) ==========
    const incrementCounter = () => {
        // ❌ 문제: 배치 처리로 인해 예상치 못한 결과
        // setCount(count + 1);
        // setCount(count + 1); // 같은 값으로 두 번 업데이트

        // ✅ 해결: 함수형 업데이트
        setCount(prev => prev + 1);
        setCount(prev => prev + 1); // 2 증가
    };

    // ========== State 병합 (useState는 자동 병합 안 함) ==========
    const [form, setForm] = useState({
        username: '',
        password: '',
        email: ''
    });

    const handleFormChange = (field, value) => {
        // ✅ 수동으로 병합 필요
        setForm(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // ========== 여러 State vs 하나의 State 객체 ==========
    // 방법 1: 여러 개의 State (권장: 관련 없는 값들)
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [age, setAge] = useState(0);

    // 방법 2: 하나의 객체 State (권장: 관련 있는 값들)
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

    // ✅ 좋은 예: 렌더링 시 계산
    const sum = numbers.reduce((a, b) => a + b, 0);
    const average = sum / numbers.length;
    const sortedNumbers = [...numbers].sort((a, b) => a - b);

    // ========== State 업데이트의 비동기성 ==========
    const [asyncCounter, setAsyncCounter] = useState(0);

    const handleAsyncUpdate = () => {
        console.log('업데이트 전:', asyncCounter);
        setAsyncCounter(asyncCounter + 1);
        console.log('업데이트 직후 (아직 변경 안됨):', asyncCounter);

        setTimeout(() => {
            console.log('1초 후 (업데이트 완료):', asyncCounter);
        }, 1000);
    };

    const handleCorrectAsyncUpdate = () => {
        setAsyncCounter(prev => {
            const newValue = prev + 1;
            console.log('함수형 업데이트 내부:', newValue);
            return newValue;
        });
    };

    // ========== 실시간 입력 예제 ==========
    const [inputHistory, setInputHistory] = useState([]);

    const handleInputChange = (e) => {
        const value = e.target.value;
        setInputHistory(prev => [...prev, value]);
    };

    // ========== 카운터 히스토리 ==========
    const [counterHistory, setCounterHistory] = useState([0]);

    const updateCounter = (change) => {
        setCount(prev => {
            const newCount = prev + change;
            setCounterHistory(prevHistory => [...prevHistory, newCount]);
            return newCount;
        });
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <h1>React State 심층 가이드</h1>

            {/* 기본 State */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>1. 기본 State</h2>
                <p>카운트: {count}</p>
                <button onClick={() => updateCounter(1)}>+1</button>
                <button onClick={() => updateCounter(-1)}>-1</button>
                <button onClick={() => setCount(0)}>초기화</button>

                <p style={{ marginTop: '10px' }}>텍스트: {text}</p>
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="텍스트 입력"
                />

                <p style={{ marginTop: '10px' }}>
                    <button onClick={() => setIsVisible(!isVisible)}>
                        토글
                    </button>
                    {isVisible && <span> 🟢 보이는 상태</span>}
                </p>
            </div>

            {/* 객체 State */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>2. 객체 State (불변성 유지)</h2>
                <div>
                    <input
                        placeholder="이름"
                        value={user.name}
                        onChange={(e) => updateUserName(e.target.value)}
                    />
                    <input
                        placeholder="이메일"
                        value={user.email}
                        onChange={(e) => setUser(prev => ({ ...prev, email: e.target.value }))}
                    />
                    <input
                        type="number"
                        placeholder="나이"
                        value={user.age}
                        onChange={(e) => setUser(prev => ({ ...prev, age: Number(e.target.value) }))}
                    />
                </div>
                <div style={{ marginTop: '10px' }}>
                    <label>
                        <input
                            type="checkbox"
                            checked={user.preferences.notifications}
                            onChange={(e) => updateUserPreferences('notifications', e.target.checked)}
                        />
                        알림 받기
                    </label>
                    <select
                        value={user.preferences.theme}
                        onChange={(e) => updateUserPreferences('theme', e.target.value)}
                        style={{ marginLeft: '10px' }}
                    >
                        <option value="light">라이트 테마</option>
                        <option value="dark">다크 테마</option>
                    </select>
                </div>
                <pre>{JSON.stringify(user, null, 2)}</pre>
            </div>

            {/* 배열 State */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>3. 배열 State</h2>
                <div>
                    <input
                        id="todo-input"
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                addTodo(e.target.value);
                                e.target.value = '';
                            }
                        }}
                        placeholder="할 일 추가 후 Enter"
                    />
                    <button onClick={() => clearCompleted()}>완료 항목 삭제</button>
                </div>
                <ul>
                    {todos.map(todo => (
                        <li key={todo.id} style={{ marginTop: '5px' }}>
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
                                onClick={() => deleteTodo(todo.id)}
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
                <h2>4. 함수형 업데이트</h2>
                <p>카운트: {count}</p>
                <button onClick={() => setCount(prev => prev + 1)}>일반 증가</button>
                <button onClick={incrementCounter}>2배 증가 (함수형)</button>
                <p><small>※ 함수형 업데이트는 이전 상태를 정확히 참조해야 할 때 사용</small></p>
            </div>

            {/* State 병합 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>5. State 병합 (useState는 자동 병합 안 함)</h2>
                <input
                    placeholder="username"
                    value={form.username}
                    onChange={(e) => handleFormChange('username', e.target.value)}
                />
                <input
                    type="password"
                    placeholder="password"
                    value={form.password}
                    onChange={(e) => handleFormChange('password', e.target.value)}
                />
                <input
                    placeholder="email"
                    value={form.email}
                    onChange={(e) => handleFormChange('email', e.target.value)}
                />
                <pre>{JSON.stringify(form, null, 2)}</pre>
            </div>

            {/* 파생 값 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>6. 파생 값 (Derived Values)</h2>
                <p>배열: [{numbers.join(', ')}]</p>
                <button onClick={() => setNumbers([...numbers, numbers.length + 1])}>
                    추가
                </button>
                <button onClick={() => setNumbers(numbers.slice(0, -1))}>
                    삭제
                </button>
                <p>합계: {sum}</p>
                <p>평균: {average}</p>
                <p>정렬: [{sortedNumbers.join(', ')}]</p>
                <small>※ State에 저장하지 않고 렌더링 시 계산</small>
            </div>

            {/* 비동기 업데이트 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>7. State 업데이트의 비동기성</h2>
                <p>카운터: {asyncCounter}</p>
                <button onClick={handleAsyncUpdate}>직접 업데이트 (콘솔 확인)</button>
                <button onClick={handleCorrectAsyncUpdate}>함수형 업데이트</button>
                <p><small>※ setState는 비동기적으로 동작하며, 배치 처리됨</small></p>
            </div>

            {/* 지연 초기화 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>8. 지연 초기화 (Lazy Initialization)</h2>
                <p>무거운 계산 결과: {expensiveValue}</p>
                <button onClick={() => setExpensiveValue(prev => prev + 1)}>
                    값 증가 (재계산 안 함)
                </button>
                <p><small>※ useState의 초기값으로 함수를 전달하면 최초 1회만 실행됨</small></p>
            </div>

            {/* 히스토리 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>9. 히스토리 추적</h2>
                <p>카운트 히스토리: [{counterHistory.join(' → ')}]</p>
            </div>

            {/* 최종 요약 */}
            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#e3f2fd',
                borderLeft: '4px solid #2196f3'
            }}>
                <strong>📌 State 핵심 규칙:</strong>
                <ul style={{ marginTop: '10px' }}>
                    <li>✅ <strong>직접 수정 금지</strong> - 항상 새 객체/배열 생성</li>
                    <li>✅ <strong>객체/배열 스프레드</strong> 또는 map/filter 사용</li>
                    <li>✅ <strong>이전 상태 참조</strong> 시 함수형 업데이트 사용</li>
                    <li>✅ <strong>파생 값</strong>은 렌더링 중 계산 (State 불필요)</li>
                    <li>✅ <strong>배치 처리</strong> 이해하기 (여러 setState는 하나로 묶임)</li>
                    <li>✅ <strong>비동기 업데이트</strong> 주의하기</li>
                    <li>✅ <strong>무거운 초기값</strong>은 지연 초기화 사용</li>
                </ul>
            </div>
        </div>
    );
};

export default StateDeepDive;