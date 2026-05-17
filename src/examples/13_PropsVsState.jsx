// 13_props_vs_state.jsx
import React, { useState, useEffect } from 'react';

const Counter2 = () => {
    // State initialization
    const [count, setCount] = useState(0);
    //const [history, setHistory] = useState<number[]>([]); 
    //const [history, setHistory] = useState<number[]>([]);
    const [history, setHistory] = useState([]);
    // Side effect to track history
    useEffect(() => {
        setHistory(prev => [...prev, count]);
    }, [count]);

    // Handler functions
    const increment = () => {
        setCount(count + 1); // Direct update
    };
    const decrement = () => {
        setCount(prevCount => prevCount - 1); // Functional update
    };
    const reset = () => {
        setCount(0);
        setHistory([]); // Reset multiple states
    };
    return (
        <div style={{ border: '2px solid #ff9800', padding: '15px', margin: '10px 0' }}>
            <h3>🔧 Counter2 (State 기반)</h3>
            <p>카운트: {count}</p>
            <button onClick={increment}>증가 (State 변경)</button>
            <button onClick={decrement}>감소 (State 변경)</button>
            <button onClick={reset}>초기화</button>
        </div>
    );
};

// ========== Props 예제 (외부에서 주입) ==========
function UserProfile({ name, age, email, onUpdate }) {
    // props는 읽기 전용 - 수정 불가
    // props.name = "New Name"; // ❌ 오류 발생
    return (
        <div style={{ border: '2px solid #4caf50', padding: '15px', margin: '10px 0' }}>
            <h3>📦 UserProfile (Props 기반)</h3>
            <p>이름: {name}</p>
            <p>나이: {age}</p>
            <p>이메일: {email}</p>
            <button onClick={() => onUpdate({ name: 'Updated Name', age: age + 1 })}>
                부모에게 업데이트 요청
            </button>
            <small>※ props는 부모가 전달하며, 자식은 변경 불가</small>
        </div>
    );
}

// ========== State 예제 (내부에서 관리) ==========
const Counter = () => {
    const [count, setCount] = useState(0);
    const [message, setMessage] = useState('초기 메시지');

    // state는 내부에서 자유롭게 변경 가능
    const increment = () => {
        setCount(count + 1);
        setMessage(`카운트가 ${count + 1}이 되었습니다`);
    };

    return (
        <div style={{ border: '2px solid #ff9800', padding: '15px', margin: '10px 0' }}>
            <h3>🔧 Counter (State 기반)</h3>
            <p>카운트: {count}</p>
            <p>메시지: {message}</p>
            <button onClick={increment}>증가 (State 변경)</button>
            <button onClick={() => setCount(0)}>초기화</button>
            <small>※ state는 컴포넌트 내부에서 관리하며, 자유롭게 변경 가능</small>
        </div>
    );
};

// ========== Props로 State 변경 함수 전달 ==========
const TodoItem = ({ todo, onToggle, onDelete }) => {
    // todo는 props로 받음 (읽기 전용)
    // onToggle, onDelete는 부모의 state를 변경하는 함수
    return (
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '5px' }}>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
            />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', flex: 1 }}>
                {todo.text}
            </span>
            <button onClick={() => onDelete(todo.id)}>삭제</button>
        </div>
    );
};

const TodoApp = () => {
    // state는 TodoApp에서 관리
    const [todos, setTodos] = useState([
        { id: 1, text: 'React 학습', completed: false },
        { id: 2, text: '면접 준비', completed: false }
    ]);
    const [inputValue, setInputValue] = useState('');

    const addTodo = () => {
        if (!inputValue.trim()) return;
        setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }]);
        setInputValue('');
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    return (
        <div style={{ border: '2px solid #2196f3', padding: '15px', margin: '10px 0' }}>
            <h3>✅ TodoApp (State + Props)</h3>
            <p><strong>State:</strong> todos, inputValue (TodoApp에서 관리)</p>
            <p><strong>Props:</strong> todo, onToggle, onDelete (자식에게 전달)</p>

            <div style={{ marginBottom: '10px' }}>
                <input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                    placeholder="할 일 입력"
                />
                <button onClick={addTodo}>추가</button>
            </div>

            {todos.map(todo => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                />
            ))}

            <div style={{ marginTop: '10px', fontSize: '14px' }}>
                완료: {todos.filter(t => t.completed).length} / 전체: {todos.length}
            </div>
        </div>
    );
};

// ========== Props vs State 결정 가이드 ==========
const DecisionGuide = () => {
    const [localValue, setLocalValue] = useState(0);
    const externalValue = 100; // 부모로부터 받았다고 가정

    return (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f5f5f5' }}>
            <h3>🤔 언제 Props를 쓰고, 언제 State를 쓸까?</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ backgroundColor: '#ddd' }}>
                        <th style={{ padding: '8px', border: '1px solid #ccc' }}>구분</th>
                        <th style={{ padding: '8px', border: '1px solid #ccc' }}>Props</th>
                        <th style={{ padding: '8px', border: '1px solid #ccc' }}>State</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>소유권</td><td>부모 컴포넌트</td><td>자기 자신</td></tr>
                    <tr><td>변경 가능성</td><td>불변 (읽기 전용)</td><td>가변 (setState)</td></tr>
                    <tr><td>목적</td><td>컴포넌트 설정(configuration)</td><td>컴포넌트 메모리(memory)</td></tr>
                    <tr><td>비유</td><td>함수의 인자(parameter)</td><td>함수 내부의 변수</td></tr>
                    <tr><td>변경 주체</td><td>부모 컴포넌트</td><td>자기 자신</td></tr>
                </tbody>
            </table>

            <div style={{ marginTop: '15px' }}>
                <strong>✅ 결정 기준:</strong>
                <ul>
                    <li>데이터가 부모로부터 전달되면 <strong>Props</strong></li>
                    <li>데이터가 컴포넌트 내에서 생성되고 변경되면 <strong>State</strong></li>
                    <li>자식 컴포넌트가 데이터를 변경해야 하면 <strong>State + Props(함수)</strong></li>
                    <li>여러 컴포넌트가 같은 데이터를 공유하면 <strong>부모의 State</strong>로 끌어올리기</li>
                </ul>
            </div>
        </div >
    );
};

// ========== Props => State 변환 (초기값으로 사용) ==========
const InitialValueExample = ({ initialCount }) => {
    // props를 state의 초기값으로 사용
    const [count, setCount] = useState(initialCount);

    return (
        <div>
            <p>초기값: {initialCount} (props)</p>
            <p>현재값: {count} (state)</p>
            <button onClick={() => setCount(count + 1)}>증가</button>
            <button onClick={() => setCount(initialCount)}>초기값으로 리셋</button>
            <small>※ props를 state 초기값으로 사용하면 독립적으로 관리 가능</small>
        </div>
    );
};

// ========== Props 변경에 따른 State 업데이트 ==========
const PropsChangeExample = ({ userId }) => {
    const [userData, setUserData] = useState(null);
    const [prevUserId, setPrevUserId] = useState(userId);

    // props가 변경되면 state 업데이트
    if (prevUserId !== userId) {
        setPrevUserId(userId);
        setUserData(null);
        // API 호출 등
    }

    return (
        <div>
            <p>User ID: {userId}</p>
            <p>User Data: {userData ? JSON.stringify(userData) : '로딩 중...'}</p>
        </div>
    );
};

// ========== 메인 데모 ==========
const PropsVsStateDemo = () => {
    const [parentName, setParentName] = useState('부모가 준 이름');
    const [parentAge, setParentAge] = useState(25);

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <h1>Props vs State - 완벽 비교</h1>

            {/* 부모 컨트롤 */}
            <div style={{ backgroundColor: '#e3f2fd', padding: '15px', marginBottom: '20px' }}>
                <h2>🎮 부모 컴포넌트 (상태 제어)</h2>
                <div>
                    <label>이름: </label>
                    <input
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                    />
                </div>
                <div>
                    <label>나이: </label>
                    <input
                        type="number"
                        value={parentAge}
                        onChange={(e) => setParentAge(Number(e.target.value))}
                    />
                </div>
                <p>부모 State: {parentName}, {parentAge}세</p>
            </div>

            {/* Counter2 sample */}
            <Counter2
            />

            {/* Props 예제 */}
            <UserProfile
                name={parentName}
                age={parentAge}
                email="user@example.com"
                onUpdate={(newData) => {
                    setParentName(newData.name);
                    setParentAge(newData.age);
                }}
            />

            {/* State 예제 */}
            <Counter />

            {/* TodoApp (State + Props 조합) */}
            <TodoApp />

            {/* Props를 State 초기값으로 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', margin: '10px 0' }}>
                <h3>🔄 Props를 State 초기값으로 사용</h3>
                <InitialValueExample initialCount={5} />
                <InitialValueExample initialCount={10} />
            </div>

            {/* 결정 가이드 */}
            <DecisionGuide />

            {/* 최종 비교 테이블 */}
            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#e8f5e9',
                borderLeft: '4px solid #4caf50'
            }}>
                <strong>📌 핵심 차이점 요약:</strong>
                <table style={{ width: '100%', marginTop: '10px', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#c8e6c9' }}>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>특징</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Props</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>State</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>변경 가능 여부</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>❌ 불가능 (읽기 전용)</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>✅ 가능 (setState)</td></tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>변경 주체</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>부모 컴포넌트</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>자기 자신</td></tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>리렌더링 트리거</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>부모가 변경할 때</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>setState 호출 시</td></tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>생명주기</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>부모 컴포넌트에 의존</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>컴포넌트 생명주기와 동일</td></tr>
                    </tbody>
                </table>

                <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#fff3e0', borderRadius: '4px' }}>
                    <strong>💡 면접 답변 포인트:</strong>
                    <p>"Props는 컴포넌트의 설정(configuration)과 같고, State는 컴포넌트의 메모리(memory)와 같습니다.
                        Props는 부모로부터 전달받아 읽기 전용으로 사용하며, State는 컴포넌트 내부에서 관리하고 변경할 수 있습니다.
                        React의 단방향 데이터 흐름에서 Props는 아래로, State는 해당 컴포넌트 내에서 관리됩니다."</p>
                </div>
            </div>
        </div>
    );
};

export default PropsVsStateDemo;