// 14_event_handling.jsx
import React, { useState } from 'react';

const EventHandlingDemo = () => {
    const [clickCount, setClickCount] = useState(0);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [keyPressLog, setKeyPressLog] = useState([]);
    const [clipboardData, setClipboardData] = useState('');

    // ========== 기본 이벤트 핸들러 ==========
    // 1. 일반 함수
    const handleClick = () => {
        alert('버튼이 클릭되었습니다!');
    };

    // 2. 이벤트 객체 사용
    const handleClickWithEvent = (e) => {
        console.log('이벤트 타입:', e.type);
        console.log('타겟:', e.target);
        console.log('현재 타겟:', e.currentTarget);
        alert(`클릭 위치: (${e.clientX}, ${e.clientY})`);
    };

    // 3. 카운터 증가
    const incrementCount = (e) => {
        setClickCount(prev => prev + 1);
        console.log('카운트 증가됨', e);
    };

    // ========== 마우스 이벤트 ==========
    const handleMouseMove = (e) => {
        setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = (e) => {
        e.target.style.backgroundColor = '#e8f4f8';
    };

    const handleMouseLeave = (e) => {
        e.target.style.backgroundColor = '#f5f5f5';
    };

    // ========== 폼 이벤트 ==========
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault(); // 페이지 새로고침 방지
        alert(`제출 완료!\n이름: ${formData.name}\n이메일: ${formData.email}\n메시지: ${formData.message}`);
        setFormData({ name: '', email: '', message: '' });
    };

    // ========== 키보드 이벤트 ==========
    const handleKeyDown = (e) => {
        console.log(`키 다운: ${e.key}, 코드: ${e.code}`);

        // 특정 키 처리
        if (e.key === 'Enter') {
            alert('Enter 키가 눌렸습니다!');
        }

        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            alert('저장 단축키 (Ctrl+S)');
        }
    };

    const handleKeyPress = (e) => {
        setKeyPressLog(prev => [...prev, `${e.key} - ${new Date().toLocaleTimeString()}`]);
    };

    // ========== 포커스 이벤트 ==========
    const [focusedInput, setFocusedInput] = useState(null);

    const handleFocus = (e) => {
        setFocusedInput(e.target.name);
        console.log(`${e.target.name}에 포커스됨`);
    };

    const handleBlur = (e) => {
        setFocusedInput(null);
        console.log(`${e.target.name}에서 포커스 해제됨`);
    };

    // ========== 클립보드 이벤트 ==========
    const handleCopy = (e) => {
        setClipboardData(`복사됨: ${window.getSelection().toString()}`);
        console.log('복사 이벤트 발생');
    };

    const handlePaste = (e) => {
        const pastedText = e.clipboardData.getData('text');
        setClipboardData(`붙여넣기됨: ${pastedText}`);
        console.log('붙여넣기 이벤트 발생');
    };

    // ========== 드래그 앤 드롭 이벤트 ==========
    const [dragData, setDragData] = useState('');

    const handleDragStart = (e) => {
        e.dataTransfer.setData('text/plain', e.target.id);
        e.target.style.opacity = '0.5';
    };

    const handleDragEnd = (e) => {
        e.target.style.opacity = '1';
    };

    const handleDragOver = (e) => {
        e.preventDefault(); // 드롭 허용
        e.dataTransfer.dropEffect = 'copy';
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const data = e.dataTransfer.getData('text/plain');
        setDragData(`드롭된 요소: ${data}`);
        e.target.style.backgroundColor = '#e8f5e9';
        setTimeout(() => {
            e.target.style.backgroundColor = '#f5f5f5';
        }, 1000);
    };

    // ========== 이벤트 위임 예제 ==========
    const [selectedItem, setSelectedItem] = useState(null);

    const handleListClick = (e) => {
        // 이벤트 위임: li 요소에서 발생한 클릭 처리
        if (e.target.tagName === 'LI') {
            setSelectedItem(e.target.textContent);
            console.log('선택된 항목:', e.target.textContent);
        }
    };

    // ========== 합성 이벤트 vs 네이티브 이벤트 ==========
    const handleSyntheticEvent = (e) => {
        console.log('합성 이벤트:', e.constructor.name);
        console.log('네이티브 이벤트:', e.nativeEvent.constructor.name);
        console.log('타겟:', e.target);

        // 네이티브 이벤트에 접근
        const nativeEvent = e.nativeEvent;
        console.log('네이티브 이벤트 타입:', nativeEvent.type);
    };

    // ========== 이벤트 핸들러 성능 최적화 ==========
    const [performanceCount, setPerformanceCount] = useState(0);

    // ❌ 비효율적: 매 렌더링마다 새 함수 생성
    const inefficientHandler = () => {
        console.log('비효율적 핸들러 실행');
        setPerformanceCount(prev => prev + 1);
    };

    // ✅ 효율적: useCallback 사용 (이 예제에서는 간단히 함수 외부 정의)
    const efficientHandler = () => {
        console.log('효율적 핸들러 실행');
        setPerformanceCount(prev => prev + 1);
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <h1>React 이벤트 처리 완벽 가이드</h1>

            {/* 기본 이벤트 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>1. 기본 이벤트 핸들러</h2>
                <button onClick={handleClick}>기본 클릭</button>
                <button onClick={handleClickWithEvent} style={{ marginLeft: '10px' }}>
                    이벤트 객체 확인
                </button>
                <button onClick={incrementCount} style={{ marginLeft: '10px' }}>
                    카운터: {clickCount}
                </button>
            </div>

            {/* 마우스 이벤트 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>2. 마우스 이벤트</h2>
                <div
                    onMouseMove={handleMouseMove}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    style={{
                        width: '100%',
                        height: '200px',
                        backgroundColor: '#f5f5f5',
                        border: '2px dashed #ccc',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background-color 0.3s'
                    }}
                >
                    <p>마우스를 움직여보세요<br />위치: ({mousePosition.x}, {mousePosition.y})</p>
                </div>
            </div>

            {/* 폼 이벤트 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>3. 폼 이벤트</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '10px' }}>
                        <label>이름: </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                            style={{ marginLeft: '10px', padding: '5px' }}
                        />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>이메일: </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                            style={{ marginLeft: '10px', padding: '5px' }}
                        />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>메시지: </label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                            style={{ marginLeft: '10px', padding: '5px', verticalAlign: 'top' }}
                        />
                    </div>
                    <button type="submit">제출</button>
                    <span style={{ marginLeft: '10px', color: focusedInput ? '#4caf50' : '#999' }}>
                        {focusedInput ? `${focusedInput}에 포커스 중` : '포커스 없음'}
                    </span>
                </form>
            </div>

            {/* 키보드 이벤트 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>4. 키보드 이벤트</h2>
                <input
                    type="text"
                    onKeyDown={handleKeyDown}
                    onKeyPress={handleKeyPress}
                    placeholder="아무 키나 눌러보세요"
                    style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
                />
                <div>
                    <strong>키 입력 로그:</strong>
                    <ul style={{ maxHeight: '100px', overflow: 'auto', border: '1px solid #eee', padding: '10px' }}>
                        {keyPressLog.map((log, idx) => (
                            <li key={idx}>{log}</li>
                        ))}
                    </ul>
                    <button onClick={() => setKeyPressLog([])}>로그 초기화</button>
                </div>
            </div>

            {/* 클립보드 이벤트 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>5. 클립보드 이벤트</h2>
                <textarea
                    onCopy={handleCopy}
                    onPaste={handlePaste}
                    rows="3"
                    style={{ width: '100%', marginBottom: '10px' }}
                    placeholder="여기에 텍스트를 입력하고 복사/붙여넣기 해보세요"
                />
                <div>클립보드 이벤트 로그: {clipboardData}</div>
            </div>

            {/* 드래그 앤 드롭 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>6. 드래그 앤 드롭</h2>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <div
                        id="drag-target"
                        draggable
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                        style={{
                            width: '100px',
                            height: '100px',
                            backgroundColor: '#4caf50',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'move'
                        }}
                    >
                        드래그 가능
                    </div>
                    <div
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        style={{
                            width: '200px',
                            height: '100px',
                            backgroundColor: '#f5f5f5',
                            border: '2px dashed #ccc',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'background-color 0.3s'
                        }}
                    >
                        여기에 드롭
                    </div>
                </div>
                <div style={{ marginTop: '10px' }}>{dragData}</div>
            </div>

            {/* 이벤트 위임 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>7. 이벤트 위임 (Event Delegation)</h2>
                <ul onClick={handleListClick} style={{ cursor: 'pointer', border: '1px solid #eee', padding: '10px' }}>
                    <li>항목 1</li>
                    <li>항목 2</li>
                    <li>항목 3</li>
                    <li>항목 4</li>
                </ul>
                {selectedItem && <p>선택한 항목: {selectedItem}</p>}
                <small>※ ul에 하나의 이벤트 리스너만 등록하여 모든 li 클릭 처리</small>
            </div>

            {/* 합성 이벤트 vs 네이티브 이벤트 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>8. 합성 이벤트 (SyntheticEvent)</h2>
                <button onClick={handleSyntheticEvent}>이벤트 타입 확인 (콘솔)</button>
                <small style={{ display: 'block', marginTop: '5px' }}>
                    ※ React는 브라우저 간 일관성을 위해 SyntheticEvent 래퍼 사용
                </small>
            </div>

            {/* 성능 최적화 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>9. 이벤트 핸들러 성능</h2>
                <p>성능 카운트: {performanceCount}</p>
                <button onClick={inefficientHandler}>비효율적 (새 함수 생성)</button>
                <button onClick={efficientHandler} style={{ marginLeft: '10px' }}>
                    효율적 (안정적 참조)
                </button>
                <small style={{ display: 'block', marginTop: '5px' }}>
                    ※ useCallback으로 메모이제이션하여 불필요한 리렌더링 방지 가능
                </small>
            </div>

            {/* 최종 요약 */}
            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#e3f2fd',
                borderLeft: '4px solid #2196f3'
            }}>
                <strong>📌 React 이벤트 처리 특징:</strong>
                <ul style={{ marginTop: '10px' }}>
                    <li>✅ 이벤트 핸들러는 <strong>camelCase</strong>로 작성 (onClick, onMouseEnter 등)</li>
                    <li>✅ 핸들러는 <strong>함수 참조</strong>를 전달 (문자열 아님)</li>
                    <li>✅ <strong>SyntheticEvent</strong>는 브라우저 간 일관성 제공</li>
                    <li>✅ 이벤트 핸들러는 <strong>문서 루트에 위임</strong>되어 성능 최적화</li>
                    <li>✅ <strong>preventDefault</strong>는 반드시 명시적 호출 필요</li>
                    <li>✅ React 17부터 <strong>이벤트 풀링(pooling) 제거</strong>되어 비동기 접근 가능</li>
                </ul>

                <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#fff3e0', borderRadius: '4px' }}>
                    <strong>💡 면접 답변 포인트:</strong>
                    <p>"React의 이벤트 시스템은 합성 이벤트(SyntheticEvent)를 사용하여 브라우저 간 일관성을 보장합니다.
                        이벤트 핸들러는 camelCase로 작성하며, 함수 참조를 전달합니다.
                        React는 성능 최적화를 위해 이벤트 위임을 사용하여 document 레벨에서 이벤트를 처리합니다."</p>
                </div>
            </div>
        </div>
    );
};

export default EventHandlingDemo;