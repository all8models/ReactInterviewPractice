// 6_component_creation_best_practices.jsx
import React, { useState, memo, useCallback } from 'react';

// ========== 1. 기본 함수형 컴포넌트 ==========
const BasicComponent = () => {
    return <div>기본 컴포넌트</div>;
};

// ========== 2. Props를 받는 컴포넌트 ==========
const UserCard = ({ name, email, role }) => {
    return (
        <div className="user-card">
            <h2>{name}</h2>
            <p>{email}</p>
            <p>역할: {role}</p>
        </div>
    );
};

// ========== 3. 단일 책임 원칙 예시 ==========
// ❌ 잘못된 예: 하나의 컴포넌트가 너무 많은 일을 함
const BadUserProfile = () => {
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [comments, setComments] = useState([]);

    // 너무 많은 로직...
    return <div>복잡한 UI</div>;
};

// ✅ 좋은 예: 책임 분리
const UserProfile = ({ userId }) => {
    const [user, setUser] = useState(null);

    // 사용자 정보만 로드
    return <UserInfo user={user} />;
};

const UserInfo = ({ user }) => {
    if (!user) return <div>로딩 중...</div>;
    return <div>{user.name}</div>;
};

const UserPosts = ({ userId }) => {
    const [posts, setPosts] = useState([]);
    return posts.map(post => <PostItem key={post.id} post={post} />);
};

const PostItem = ({ post }) => {
    return <div>{post.title}</div>;
};

// ========== 4. 성능 최적화 컴포넌트 (memo) ==========
const ExpensiveComponent = memo(({ value, onUpdate }) => {
    console.log('ExpensiveComponent 렌더링됨');

    // 무거운 계산 시뮬레이션
    const expensiveValue = React.useMemo(() => {
        console.log('무거운 계산 실행...');
        return value * 1000;
    }, [value]);

    return (
        <div>
            <p>값: {value}</p>
            <p>무거운 계산 결과: {expensiveValue}</p>
            <button onClick={onUpdate}>업데이트</button>
        </div>
    );
});

// ========== 5. Compound Components 패턴 ==========
const Menu = ({ children }) => {
    return (
        <nav style={{ display: 'flex', gap: '10px' }}>
            {children}
        </nav>
    );
};

const MenuItem = ({ children, active, onClick }) => {
    return (
        <button
            onClick={onClick}
            style={{
                fontWeight: active ? 'bold' : 'normal',
                backgroundColor: active ? '#007bff' : 'transparent',
                color: active ? 'white' : 'black',
                padding: '8px 16px',
                border: 'none',
                cursor: 'pointer'
            }}
        >
            {children}
        </button>
    );
};

Menu.Item = MenuItem; // Compound Components 패턴

// ========== 6. Render Props 패턴 ==========
const MouseTracker = ({ render }) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        setPosition({ x: e.clientX, y: e.clientY });
    };

    return (
        <div onMouseMove={handleMouseMove} style={{ height: '200px', border: '1px solid #ccc' }}>
            {render(position)}
        </div>
    );
};

// ========== 7. HOC (Higher Order Component) ==========
const withLogging = (WrappedComponent) => {
    return (props) => {
        console.log(`${WrappedComponent.name} 렌더링됨`, props);
        return <WrappedComponent {...props} />;
    };
};

const SimpleComponent = ({ message }) => <div>{message}</div>;
const LoggedComponent = withLogging(SimpleComponent);

// ========== 8. 실습: 완성된 컴포넌트 예제 ==========
const TodoItem = ({ todo, onToggle, onDelete }) => {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px',
            borderBottom: '1px solid #eee'
        }}>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
            />
            <span style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
                flex: 1
            }}>
                {todo.text}
            </span>
            <button onClick={() => onDelete(todo.id)}>삭제</button>
        </div>
    );
};

const TodoList = () => {
    const [todos, setTodos] = useState([
        { id: 1, text: 'React 학습하기', completed: false },
        { id: 2, text: '면접 준비하기', completed: false }
    ]);
    const [inputValue, setInputValue] = useState('');

    const addTodo = useCallback(() => {
        if (!inputValue.trim()) return;
        setTodos(prev => [...prev, {
            id: Date.now(),
            text: inputValue,
            completed: false
        }]);
        setInputValue('');
    }, [inputValue]);

    const toggleTodo = useCallback((id) => {
        setTodos(prev => prev.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    }, []);

    const deleteTodo = useCallback((id) => {
        setTodos(prev => prev.filter(todo => todo.id !== id));
    }, []);

    return (
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            <h2>Todo 리스트 (모범 사례 적용)</h2>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                    placeholder="할 일 입력..."
                    style={{ flex: 1, padding: '8px' }}
                />
                <button onClick={addTodo}>추가</button>
            </div>

            <div>
                {todos.map(todo => (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        onToggle={toggleTodo}
                        onDelete={deleteTodo}
                    />
                ))}
            </div>

            <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
                <p>✅ 완료된 항목: {todos.filter(t => t.completed).length}개</p>
                <p>📝 남은 항목: {todos.filter(t => !t.completed).length}개</p>
            </div>
        </div>
    );
};

// 메인 데모
const ComponentCreationDemo = () => {
    const [activeTab, setActiveTab] = useState('welcome');
    const [count, setCount] = useState(0);

    return (
        <div style={{ padding: '20px' }}>
            <h1>React 컴포넌트 생성 및 모범 사례</h1>

            {/* Compound Components 예제 */}
            <Menu>
                <Menu.Item
                    active={activeTab === 'welcome'}
                    onClick={() => setActiveTab('welcome')}
                >
                    환영합니다
                </Menu.Item>
                <Menu.Item
                    active={activeTab === 'todo'}
                    onClick={() => setActiveTab('todo')}
                >
                    Todo 리스트
                </Menu.Item>
                <Menu.Item
                    active={activeTab === 'performance'}
                    onClick={() => setActiveTab('performance')}
                >
                    성능 최적화
                </Menu.Item>
            </Menu>

            <div style={{ marginTop: '20px' }}>
                {activeTab === 'welcome' && (
                    <UserCard name="홍길동" email="hong@example.com" role="개발자" />
                )}

                {activeTab === 'todo' && <TodoList />}

                {activeTab === 'performance' && (
                    <>
                        <ExpensiveComponent
                            value={count}
                            onUpdate={() => setCount(prev => prev + 1)}
                        />
                        <button onClick={() => setCount(prev => prev + 1)}>
                            부모에서 카운트 증가
                        </button>
                    </>
                )}
            </div>

            {/* Render Props 예제 */}
            <div style={{ marginTop: '30px' }}>
                <h3>Render Props 패턴 예제</h3>
                <MouseTracker
                    render={({ x, y }) => (
                        <p>마우스 위치: {x}, {y}</p>
                    )}
                />
            </div>

            {/* HOC 예제 */}
            <div style={{ marginTop: '20px' }}>
                <h3>HOC 예제 (콘솔 확인)</h3>
                <LoggedComponent message="로깅이 적용된 컴포넌트" />
            </div>
        </div>
    );
};

export default ComponentCreationDemo;