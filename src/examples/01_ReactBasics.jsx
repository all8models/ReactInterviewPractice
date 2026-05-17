// 1_component_based_demo.jsx
import React, { useState } from 'react';

// 재사용 가능한 Button 컴포넌트 (레고 블록처럼)
const CustomButton = ({ label, onClick, variant = 'primary' }) => {
    const styles = {
        primary: { backgroundColor: 'blue', color: 'white' },
        secondary: { backgroundColor: 'gray', color: 'white' }
    };

    return (
        <button onClick={onClick} style={styles[variant]}>
            {label}
        </button>
    );
};

// 재사용 가능한 Card 컴포넌트
const Card = ({ title, children }) => {
    return (
        <div style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '8px', margin: '8px' }}>
            <h3>{title}</h3>
            <div>{children}</div>
        </div>
    );
};

// 메인 App 컴포넌트
const App = () => {
    const [message, setMessage] = useState('');

    return (
        <div>
            <h1>React 컴포넌트 기반 아키텍처 데모</h1>

            {/* 동일한 컴포넌트를 여러 번 재사용 */}
            <CustomButton
                label="클릭하세요"
                onClick={() => setMessage('버튼이 클릭되었습니다!')}
            />
            <CustomButton
                label="다른 버튼"
                variant="secondary"
                onClick={() => setMessage('두 번째 버튼 클릭!')}
            />

            {message && <p>{message}</p>}

            <Card title="첫 번째 카드">
                <p>이것은 재사용 가능한 카드 컴포넌트입니다.</p>
            </Card>

            <Card title="두 번째 카드">
                <p>같은 컴포넌트를 다른 내용으로 재사용할 수 있습니다.</p>
            </Card>
        </div>
    );
};

export default App;