// 3_jsx_syntax_demo.jsx
import React from 'react';

// JSX 변환 예제
const JsxDemo = () => {
    const name = "React 개발자";
    const isLoggedIn = true;
    const items = ["JSX", "Babel", "React"];
    const style = { color: 'blue', fontSize: '20px' };

    // 1. 기본 JSX
    const basicJsx = <h1>Hello, {name}!</h1>;

    // 2. Babel 변환 후 (실제로는 이렇게 작성하지 않음)
    const afterTranspile = React.createElement('h1', null, 'Hello, ', name, '!');

    // 3. JavaScript 표현식 삽입
    const expressionJsx = (
        <div>
            <p>1 + 2 = {1 + 2}</p>
            <p>{isLoggedIn ? '환영합니다!' : '로그인이 필요합니다.'}</p>
            <p>{name.toUpperCase()}</p>
        </div>
    );

    // 4. 리스트 렌더링
    const listJsx = (
        <ul>
            {items.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    );

    // 5. 인라인 스타일
    const styleJsx = <div style={style}>스타일이 적용된 JSX</div>;

    // 6. 조건부 렌더링
    const conditionalJsx = (
        <div>
            {isLoggedIn && <span>✅ 로그인 상태</span>}
            {!isLoggedIn && <span>❌ 로그아웃 상태</span>}
        </div>
    );

    return (
        <div style={{ padding: '20px' }}>
            <h2>JSX 다양한 사용법 데모</h2>

            <div style={{ backgroundColor: '#e8f4f8', padding: '10px', margin: '10px 0' }}>
                <h3>1. 기본 JSX:</h3>
                {basicJsx}
                <small>※ Babel에 의해 React.createElement로 변환됨</small>
            </div>

            <div style={{ backgroundColor: '#f0e8f8', padding: '10px', margin: '10px 0' }}>
                <h3>2. JavaScript 표현식:</h3>
                {expressionJsx}
            </div>

            <div style={{ backgroundColor: '#e8f8e8', padding: '10px', margin: '10px 0' }}>
                <h3>3. 리스트 렌더링:</h3>
                {listJsx}
            </div>

            <div style={{ backgroundColor: '#f8f0e8', padding: '10px', margin: '10px 0' }}>
                <h3>4. 스타일링:</h3>
                {styleJsx}
            </div>

            <div style={{ backgroundColor: '#f8e8f0', padding: '10px', margin: '10px 0' }}>
                <h3>5. 조건부 렌더링:</h3>
                {conditionalJsx}
            </div>

            <div style={{
                marginTop: '20px',
                padding: '10px',
                backgroundColor: '#fff3cd',
                borderLeft: '4px solid #ffc107'
            }}>
                <strong>⚠️ 중요:</strong>
                <p>JSX는 HTML이 아닌 JavaScript입니다. 주석은 {'{/* */}'} 형태로 작성합니다.</p>
            </div>
        </div>
    );
};

export default JsxDemo;