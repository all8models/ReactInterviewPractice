// 4_element_vs_component.jsx
import React from 'react';

// ========== React Element ==========
// Element는 단순한 JavaScript 객체
const element1 = React.createElement('h1', null, 'Hello from element');
const element2 = <h2>Hello from JSX element</h2>;

// Element는 불변(immutable) - 변경하려면 새로 생성해야 함
const element3 = {
    type: 'div',
    props: {
        children: '이것이 React Element의 내부 구조입니다'
    }
};

// ========== React Component ==========
// Component는 Element를 반환하는 함수
const WelcomeComponent = ({ name }) => {
    return <h3>Hello, {name}! (이것은 Component입니다)</h3>;
};

// Component는 재사용 가능
const ButtonComponent = ({ label, onClick }) => {
    return <button onClick={onClick}>{label}</button>;
};

// Component는 자신의 state를 가질 수 있음
const CounterComponent = () => {
    const [count, setCount] = React.useState(0);

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>+1</button>
        </div>
    );
};

// ========== 비교 데모 ==========
const ElementVsComponentDemo = () => {
    const [clickCount, setClickCount] = React.useState(0);

    // Component는 여러 개의 Element를 생성할 수 있음
    const elements = [
        <p key={1}>Element 1 (객체)</p>,
        <p key={2}>Element 2 (객체)</p>,
        <p key={3}>Element 3 (객체)</p>
    ];

    return (
        <div style={{ padding: '20px' }}>
            <h1>React Element vs Component</h1>

            <div style={{ backgroundColor: '#e3f2fd', padding: '15px', margin: '10px 0' }}>
                <h2>📦 React Element (객체)</h2>
                {element1}
                {element2}
                <pre style={{ backgroundColor: '#fff', padding: '10px' }}>
                    {JSON.stringify(element3, null, 2)}
                </pre>
                <p><strong>특징:</strong> 불변(immutable), 단순한 UI 스냅샷</p>
            </div>

            <div style={{ backgroundColor: '#f3e5f5', padding: '15px', margin: '10px 0' }}>
                <h2>🏭 React Component (함수/클래스)</h2>

                {/* 동일한 컴포넌트로 여러 Element 생성 */}
                <WelcomeComponent name="Alice" />
                <WelcomeComponent name="Bob" />
                <WelcomeComponent name="Charlie" />

                <ButtonComponent
                    label="클릭 카운트"
                    onClick={() => setClickCount(c => c + 1)}
                />
                <p>버튼 클릭 횟수: {clickCount}</p>

                <CounterComponent />

                <p><strong>특징:</strong> 재사용 가능, state 보유 가능, Element를 생성하는 공장</p>
            </div>

            <div style={{
                backgroundColor: '#fff3e0',
                padding: '15px',
                margin: '10px 0',
                borderRadius: '8px'
            }}>
                <h2>💡 비유로 이해하기</h2>
                <p><strong>Component = 쿠키 커터 (틀)</strong></p>
                <p><strong>Element = 쿠키 커터로 만든 실제 쿠키</strong></p>
                <p>하나의 쿠키 커터(Component)로 여러 개의 쿠키(Element)를 만들 수 있습니다!</p>
            </div>

            <div style={{ backgroundColor: '#ffebee', padding: '15px', margin: '10px 0' }}>
                <h2>🔄 Component가 생성한 여러 Elements</h2>
                {elements}
            </div>
        </div>
    );
};

export default ElementVsComponentDemo;