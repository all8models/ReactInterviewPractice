// PracticalExamples.jsx
import React, { useState, useCallback } from 'react';
import { useDebounce } from './useDebounce';

// 1. 자동 저장 폼
export const AutoSaveForm = () => {
    const [formData, setFormData] = useState({ title: '', content: '' });
    const [saveStatus, setSaveStatus] = useState('💾 저장되지 않음');

    const autoSave = useDebounce(async (data) => {
        console.log('💾 자동 저장:', data);
        setSaveStatus('✅ 자동 저장됨');
        // 실제 API 호출
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSaveStatus('💾 저장되지 않음');
    }, 1000);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newData = { ...formData, [name]: value };
        setFormData(newData);
        autoSave(newData);
        setSaveStatus('✍️ 입력 중...');
    };

    return (
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
            <h3>📝 자동 저장 폼</h3>
            <div style={{ marginBottom: '10px', color: '#666' }}>상태: {saveStatus}</div>
            <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="제목"
                style={{ width: '100%', marginBottom: '10px', padding: '8px' }}
            />
            <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="내용"
                rows="4"
                style={{ width: '100%', padding: '8px' }}
            />
        </div>
    );
};

// 2. 윈도우 리사이즈 핸들러
export const ResizeHandler = () => {
    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    });
    const [resizeCount, setResizeCount] = useState(0);

    const handleResize = useDebounce(() => {
        setWindowSize({
            width: window.innerWidth,
            height: window.innerHeight
        });
        setResizeCount(prev => prev + 1);
        console.log('🖥️ 리사이즈 완료:', window.innerWidth, 'x', window.innerHeight);
    }, 300);

    React.useEffect(() => {
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [handleResize]);

    return (
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
            <h3>🖥️ 윈도우 리사이즈 디바운스</h3>
            <div>현재 크기: {windowSize.width} x {windowSize.height}</div>
            <div>리사이즈 완료 횟수: {resizeCount}회</div>
            <div style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
                💡 리사이즈가 끝난 후에만 카운트가 증가합니다
            </div>
        </div>
    );
};

// 3. 버튼 중복 클릭 방지
export const PaymentButton = () => {
    const [paymentStatus, setPaymentStatus] = useState('💰 결제하기');
    const [paymentHistory, setPaymentHistory] = useState([]);

    const processPayment = useDebounce(async () => {
        setPaymentStatus('⏳ 처리 중...');

        // 결제 처리 시뮬레이션
        await new Promise(resolve => setTimeout(resolve, 1500));

        const paymentId = Date.now();
        setPaymentHistory(prev => [...prev, {
            id: paymentId,
            time: new Date().toLocaleTimeString(),
            amount: '₩50,000'
        }]);

        setPaymentStatus('✅ 결제 완료!');
        setTimeout(() => setPaymentStatus('💰 결제하기'), 2000);
    }, 1000, { leading: true, trailing: false });

    return (
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
            <h3>💳 중복 클릭 방지 버튼</h3>
            <button
                onClick={processPayment}
                style={{
                    padding: '12px 24px',
                    fontSize: '16px',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                {paymentStatus}
            </button>

            <div style={{ marginTop: '20px' }}>
                <h4>결제 내역:</h4>
                {paymentHistory.length === 0 ? (
                    <div>아직 결제 내역이 없습니다</div>
                ) : (
                    <ul>
                        {paymentHistory.map(payment => (
                            <li key={payment.id}>
                                {payment.time} - {payment.amount}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};