// DebounceApp.jsx
import React, { useState } from 'react'; // ✅ useState import 추가
import SearchComponent from './SearchComponent';
import { AutoSaveForm, ResizeHandler, PaymentButton } from './PracticalExamples';

const DebounceApp = () => {
    
    const [activeTab, setActiveTab] = useState('search');

    return (
        <div style={{ fontFamily: 'Arial, sans-serif' }}>
            <div style={{
                background: '#2c3e50',
                padding: '20px',
                color: 'white',
                textAlign: 'center'
            }}>
                <h1>React 디바운스 실무 예제</h1>
                <p>실시간으로 디바운스 동작을 확인해보세요</p>
            </div>

            <div style={{ display: 'flex', gap: '10px', padding: '20px', background: '#ecf0f1' }}>
                <button onClick={() => setActiveTab('search')}>🔍 검색 디바운스</button>
                <button onClick={() => setActiveTab('autosave')}>💾 자동 저장</button>
                <button onClick={() => setActiveTab('resize')}>🖥️ 리사이즈</button>
                <button onClick={() => setActiveTab('payment')}>💳 결제 버튼</button>
            </div>

            <div style={{ padding: '20px' }}>
                {activeTab === 'search' && <SearchComponent />}
                {activeTab === 'autosave' && <AutoSaveForm />}
                {activeTab === 'resize' && <ResizeHandler />}
                {activeTab === 'payment' && <PaymentButton />}
            </div>

            <div style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                background: '#2c3e50',
                color: 'white',
                padding: '10px',
                textAlign: 'center',
                fontSize: '12px'
            }}>
                🚀 콘솔(F12)을 열어 디바운스 동작 로그를 확인하세요
            </div>
        </div>
    );
}

export default DebounceApp;