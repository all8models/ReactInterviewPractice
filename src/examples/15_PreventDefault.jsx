// 15_prevent_default.jsx
import React, { useState, useRef } from 'react';

const PreventDefaultDemo = () => {
    const [formMessage, setFormMessage] = useState('');
    const [linkMessage, setLinkMessage] = useState('');
    const [checkboxMessage, setCheckboxMessage] = useState('');
    const [contextMenuMessage, setContextMenuMessage] = useState('');
    const [scrollMessage, setScrollMessage] = useState('');
    const [dragMessage, setDragMessage] = useState('');

    const scrollContainerRef = useRef(null);

    // ========== 1. 폼 제출 방지 (가장 중요!) ==========
    const handleFormSubmit = (e) => {
        e.preventDefault(); // 페이지 새로고침 방지
        const formData = new FormData(e.target);
        setFormMessage(`폼 제출됨 (페이지 새로고침 없음): ${formData.get('username')}`);
        console.log('폼 데이터:', Object.fromEntries(formData));

        // 실제 API 호출 시뮬레이션
        setTimeout(() => {
            setFormMessage('✅ 제출 완료! (AJAX 요청 성공)');
        }, 1000);
    };

    // ========== 2. 링크 기본 동작 방지 ==========
    const handleLinkClick = (e) => {
        e.preventDefault();
        setLinkMessage('링크가 차단되었습니다! (SPA 라우팅으로 대체 가능)');
        console.log('링크 클릭 방지됨');

        // 예: SPA 라우팅
        // navigate('/new-page');
    };

    // ========== 3. 체크박스 기본 동작 방지 (커스텀 컨트롤) ==========
    const [customChecked, setCustomChecked] = useState(false);

    const handleCustomCheckbox = (e) => {
        e.preventDefault(); // 기본 체크 동작 방지
        setCustomChecked(!customChecked);
        setCheckboxMessage(`커스텀 체크박스: ${!customChecked ? '체크됨' : '체크 해제됨'}`);
    };

    // ========== 4. 우클릭 메뉴 방지 (컨텍스트 메뉴) ==========
    const handleContextMenu = (e) => {
        e.preventDefault(); // 브라우저 기본 우클릭 메뉴 방지
        setContextMenuMessage(`우클릭 방지됨! (위치: ${e.clientX}, ${e.clientY})`);

        // 커스텀 컨텍스트 메뉴 표시 가능
        console.log('커스텀 메뉴 표시 위치:', e.clientX, e.clientY);
    };

    // ========== 5. 휠 스크롤 방지 ==========
    const handleWheel = (e) => {
        e.preventDefault();
        setScrollMessage(`스크롤 방지됨! (delta: ${e.deltaY})`);
    };

    const toggleScrollPrevention = () => {
        if (scrollContainerRef.current) {
            const isPrevented = scrollContainerRef.current.style.overflow === 'hidden';
            scrollContainerRef.current.style.overflow = isPrevented ? 'auto' : 'hidden';
            setScrollMessage(isPrevented ? '스크롤 허용됨' : '스크롤 방지 활성화');
        }
    };

    // ========== 6. 드래그 이미지 방지 ==========
    const handleDragStart = (e) => {
        e.preventDefault();
        setDragMessage('이미지 드래그가 방지되었습니다!');
        return false;
    };

    // ========== 7. 키보드 단축키 방지 ==========
    const handleKeyDownGlobal = (e) => {
        // 특정 단축키 차단
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            alert('Ctrl+S가 차단되었습니다! (저장은 버튼을 눌러주세요)');
        }

        if (e.ctrlKey && e.key === 'u') {
            e.preventDefault();
            alert('소스 보기가 차단되었습니다!');
        }

        if (e.key === 'F12') {
            e.preventDefault();
            alert('개발자 도구가 차단되었습니다!');
        }
    };

    // ========== 8. 입력 필드 특수 문자 방지 ==========
    const [phoneNumber, setPhoneNumber] = useState('');

    const handlePhoneInput = (e) => {
        // 숫자만 입력 가능하도록
        const value = e.target.value;
        if (!/^\d*$/.test(value)) {
            e.preventDefault();
            setFormMessage('숫자만 입력 가능합니다!');
            return;
        }
        setPhoneNumber(value);
        setFormMessage('');
    };

    // ========== 9. 드롭 이벤트 방지 ==========
    const handleDragOver = (e) => {
        e.preventDefault(); // 드롭 허용
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const files = Array.from(e.dataTransfer.files);
        setDragMessage(`드롭된 파일: ${files.map(f => f.name).join(', ')}`);
    };

    // ========== 10. stopPropagation과 preventDefault 차이 ==========
    const [eventLog, setEventLog] = useState([]);

    const addLog = (message) => {
        setEventLog(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
    };

    // 부모 이벤트
    const handleParentClick = (e) => {
        addLog('부모 클릭 (propagation 계속)');
    };

    // 자식 이벤트 - preventDefault만 사용
    const handleChildClickOnlyPrevent = (e) => {
        e.preventDefault();
        addLog('자식 클릭 - preventDefault만 (부모로 전파됨)');
    };

    // 자식 이벤트 - preventDefault + stopPropagation
    const handleChildClickBoth = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addLog('자식 클릭 - preventDefault + stopPropagation (부모로 전파 안 됨)');
    };

    // 링크 예제 (preventDefault vs stopPropagation 차이)
    const handleInnerLinkClick = (e) => {
        e.preventDefault();
        addLog('내부 링크 클릭 - preventDefault');
    };

    // ========== 11. 실제 사용 사례: 사용자 정의 선택 드롭다운 ==========
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState('선택하세요');
    const dropdownRef = useRef(null);

    const handleDropdownToggle = (e) => {
        e.preventDefault();
        setIsOpen(!isOpen);
    };

    const handleSelectOption = (value) => {
        setSelectedValue(value);
        setIsOpen(false);
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }} onKeyDown={handleKeyDownGlobal}>
            <h1>preventDefault 완벽 가이드</h1>

            {/* 1. 폼 제출 방지 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px', backgroundColor: '#e8f5e9' }}>
                <h2>1. 폼 제출 방지 (가장 중요!)</h2>
                <form onSubmit={handleFormSubmit}>
                    <input type="text" name="username" placeholder="사용자명" />
                    <button type="submit">제출</button>
                </form>
                {formMessage && <p style={{ marginTop: '10px', color: '#4caf50' }}>{formMessage}</p>}
                <small>※ onSubmit에서 e.preventDefault()로 페이지 새로고침 방지</small>
            </div>

            {/* 2. 링크 기본 동작 방지 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px', backgroundColor: '#e3f2fd' }}>
                <h2>2. 링크 기본 동작 방지</h2>
                <a href="https://www.example.com" onClick={handleLinkClick}>
                    클릭해도 이동하지 않는 링크
                </a>
                {linkMessage && <p style={{ marginTop: '10px', color: '#2196f3' }}>{linkMessage}</p>}
            </div>

            {/* 3. 체크박스 기본 동작 방지 (커스텀) */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px', backgroundColor: '#fff3e0' }}>
                <h2>3. 커스텀 체크박스</h2>
                <div onClick={handleCustomCheckbox} style={{ cursor: 'pointer' }}>
                    <span style={{ fontSize: '24px' }}>{customChecked ? '✅' : '⬜'}</span>
                    <span style={{ marginLeft: '10px' }}>커스텀 체크박스</span>
                </div>
                {checkboxMessage && <p style={{ marginTop: '10px' }}>{checkboxMessage}</p>}
                <small>※ 기본 체크박스 동작을 preventDefault로 막고 커스텀 UI 구현</small>
            </div>

            {/* 4. 우클릭 메뉴 방지 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px', backgroundColor: '#fce4ec' }}>
                <h2>4. 우클릭 메뉴 방지</h2>
                <div
                    onContextMenu={handleContextMenu}
                    style={{
                        width: '100%',
                        height: '100px',
                        backgroundColor: '#ffcdd2',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'context-menu'
                    }}
                >
                    여기서 우클릭해보세요
                </div>
                {contextMenuMessage && <p style={{ marginTop: '10px' }}>{contextMenuMessage}</p>}
            </div>

            {/* 5. 스크롤 방지 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>5. 스크롤 방지</h2>
                <button onClick={toggleScrollPrevention}>스크롤 방지 토글</button>
                <div
                    ref={scrollContainerRef}
                    onWheel={handleWheel}
                    style={{
                        height: '150px',
                        overflow: 'auto',
                        border: '1px solid #ccc',
                        marginTop: '10px',
                        padding: '10px'
                    }}
                >
                    <p>스크롤 테스트 영역</p>
                    {[...Array(20)].map((_, i) => (
                        <p key={i}>항목 {i + 1}</p>
                    ))}
                </div>
                {scrollMessage && <p>{scrollMessage}</p>}
            </div>

            {/* 6. 이미지 드래그 방지 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>6. 이미지 드래그 방지</h2>
                <img
                    src="https://via.placeholder.com/150"
                    alt="드래그 방지"
                    onDragStart={handleDragStart}
                    draggable={true}
                />
                {dragMessage && <p>{dragMessage}</p>}
                <small>※ onDragStart에서 preventDefault로 드래그 방지</small>
            </div>

            {/* 7. 숫자만 입력 가능한 필드 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>7. 입력 필드 제한</h2>
                <input
                    type="text"
                    value={phoneNumber}
                    onChange={handlePhoneInput}
                    onKeyPress={(e) => {
                        if (!/[0-9]/.test(e.key)) {
                            e.preventDefault();
                            setFormMessage('숫자만 입력 가능합니다!');
                        }
                    }}
                    placeholder="전화번호 (숫자만)"
                />
                <p>입력값: {phoneNumber}</p>
            </div>

            {/* 8. 드롭 이벤트 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>8. 파일 드롭 처리</h2>
                <div
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    style={{
                        width: '100%',
                        height: '100px',
                        backgroundColor: '#e8eaf6',
                        border: '2px dashed #3f51b5',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    여기에 파일을 드롭하세요
                </div>
            </div>

            {/* 9. preventDefault vs stopPropagation */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>9. preventDefault vs stopPropagation</h2>
                <div onClick={handleParentClick} style={{ border: '2px solid #f44336', padding: '20px' }}>
                    <p><strong>부모 영역</strong> (클릭 이벤트 로그 확인)</p>

                    <button onClick={handleChildClickOnlyPrevent} style={{ marginRight: '10px' }}>
                        1. preventDefault만
                    </button>

                    <button onClick={handleChildClickBoth}>
                        2. preventDefault + stopPropagation
                    </button>

                    <div style={{ marginTop: '10px' }}>
                        <a href="https://example.com" onClick={handleInnerLinkClick}>
                            내부 링크
                        </a>
                    </div>
                </div>

                <div style={{ marginTop: '10px', maxHeight: '150px', overflow: 'auto', fontSize: '12px' }}>
                    <strong>이벤트 로그:</strong>
                    <ul>
                        {eventLog.map((log, i) => (
                            <li key={i}>{log}</li>
                        ))}
                    </ul>
                    <button onClick={() => setEventLog([])}>로그 초기화</button>
                </div>

                <table style={{ marginTop: '10px', width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f5f5f5' }}>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>메서드</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>역할</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>사용 예</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>preventDefault()</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd' }}>기본 브라우저 동작 차단</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd' }}>폼 제출, 링크 이동, 우클릭 메뉴</td>
                    </tr>
                    <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>stopPropagation()</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd' }}>이벤트 버블링 차단</td>
                        <td style={{ padding: '8px', border: '1px solid #ddd' }}>중첩된 컴포넌트에서 이벤트 분리</td>
                    </tr>
                </tbody>
            </table>
        </div>
      
      {/* 10. 커스텀 드롭다운 (실제 사용 사례) */ }
    <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
        <h2>10. 실제 사용 사례: 커스텀 드롭다운</h2>
        <div style={{ position: 'relative', display: 'inline-block' }} ref={dropdownRef}>
            <button onClick={handleDropdownToggle}>
                {selectedValue} ▼
            </button>
            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    backgroundColor: 'white',
                    border: '1px solid #ccc',
                    zIndex: 1000
                }}>
                    {['옵션 1', '옵션 2', '옵션 3'].map(option => (
                        <div
                            key={option}
                            onClick={() => handleSelectOption(option)}
                            style={{ padding: '8px', cursor: 'pointer', hover: { backgroundColor: '#f0f0f0' } }}
                        >
                            {option}
                        </div>
                    ))}
                </div>
            )}
        </div>
        <small>※ 기본 select의 동작을 preventDefault로 막고 커스텀 UI 구현</small>
    </div>

    {/* 최종 요약 */ }
    <div style={{
        marginTop: '20px',
        padding: '15px',
        backgroundColor: '#fff3e0',
        borderLeft: '4px solid #ff9800'
    }}>
        <strong>📌 preventDefault 핵심 정리:</strong>
        <ul style={{ marginTop: '10px' }}>
            <li>✅ <strong>폼 제출</strong> 시 페이지 새로고침 방지 (가장 중요!)</li>
            <li>✅ <strong>링크 클릭</strong> 시 페이지 이동 방지 (SPA 라우팅)</li>
            <li>✅ <strong>우클릭 메뉴</strong> 차단 (커스텀 컨텍스트 메뉴 구현)</li>
            <li>✅ <strong>드래그 앤 드롭</strong> 기본 동작 커스터마이징</li>
            <li>✅ <strong>키보드 단축키</strong> 재정의 또는 차단</li>
            <li>✅ <strong>입력 필드</strong> 값 제한 (숫자만, 특정 문자만 등)</li>
            <li>⚠️ <strong>preventDefault</strong>는 기본 동작만 막고, 이벤트 전파는 막지 않음</li>
            <li>⚠️ <strong>stopPropagation</strong>과 혼동하지 말 것</li>
        </ul>

        <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#e8f5e9', borderRadius: '4px' }}>
            <strong>💡 면접 답변 포인트:</strong>
            <p>"React에서 기본 동작을 방지하기 위해 e.preventDefault()를 명시적으로 호출해야 합니다.
                HTML에서 return false로 가능했던 것과 달리, React에서는 이벤트 객체의 preventDefault 메서드를 사용합니다.
                특히 폼 제출 시 페이지 새로고침을 막는 것이 가장 일반적인 사용 사례입니다."</p>
        </div>
    </div>
    </div >
  );
};

export default PreventDefaultDemo;