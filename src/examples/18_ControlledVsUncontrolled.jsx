// 18_controlled_vs_uncontrolled.jsx
import React, { useState, useRef, useEffect } from 'react';

const ControlledVsUncontrolledDemo = () => {
    // ========== 제어 컴포넌트 (Controlled Component) ==========
    const [controlledName, setControlledName] = useState('');
    const [controlledEmail, setControlledEmail] = useState('');
    const [controlledAge, setControlledAge] = useState('');
    const [submittedData, setSubmittedData] = useState(null);
    const [validationErrors, setValidationErrors] = useState({});

    // 제어 컴포넌트의 모든 입력값은 React State가 관리
    const handleControlledSubmit = (e) => {
        e.preventDefault();

        // 실시간 유효성 검사
        const errors = {};
        if (!controlledName) errors.name = '이름을 입력하세요';
        if (!controlledEmail.includes('@')) errors.email = '유효한 이메일을 입력하세요';
        if (controlledAge && (controlledAge < 0 || controlledAge > 150)) errors.age = '올바른 나이를 입력하세요';

        if (Object.keys(errors).length > 0) {
            setValidationErrors(errors);
            return;
        }

        setSubmittedData({ name: controlledName, email: controlledEmail, age: controlledAge });
        setValidationErrors({});
    };

    // ========== 비제어 컴포넌트 (Uncontrolled Component) ==========
    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const ageRef = useRef(null);
    const [uncontrolledSubmittedData, setUncontrolledSubmittedData] = useState(null);

    const handleUncontrolledSubmit = (e) => {
        e.preventDefault();

        // DOM에서 직접 값 읽기
        const name = nameRef.current.value;
        const email = emailRef.current.value;
        const age = ageRef.current.value;

        setUncontrolledSubmittedData({ name, email, age });
    };

    // ========== 제어 vs 비제어 혼합 사용 ==========
    const [preferences, setPreferences] = useState({
        theme: 'light',
        notifications: true
    });
    const newsletterRef = useRef(null);

    const handleMixedSubmit = (e) => {
        e.preventDefault();
        const newsletterChecked = newsletterRef.current.checked;
        alert(`테마: ${preferences.theme}, 알림: ${preferences.notifications}, 뉴스레터: ${newsletterChecked ? '구독' : '미구독'}`);
    };

    // ========== 실시간 유효성 검사 (제어 컴포넌트의 장점) ==========
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const isPasswordValid = password.length >= 8;
    const doPasswordsMatch = password === confirmPassword && password !== '';

    // ========== 폼 초기화 비교 ==========
    const [controlledForm, setControlledForm] = useState({ name: '', email: '' });
    const uncontrolledNameRef = useRef();
    const uncontrolledEmailRef = useRef();

    const resetControlled = () => {
        setControlledForm({ name: '', email: '' });
    };

    const resetUncontrolled = () => {
        uncontrolledNameRef.current.value = '';
        uncontrolledEmailRef.current.value = '';
    };

    // ========== 파일 입력 (항상 비제어) ==========
    const fileRef = useRef(null);
    const [fileInfo, setFileInfo] = useState(null);

    const handleFileChange = () => {
        const file = fileRef.current.files[0];
        if (file) {
            setFileInfo({ name: file.name, size: file.size, type: file.type });
        }
    };

    // ========== 성능 비교: 대규모 폼 ==========
    const LargeControlledForm = () => {
        const [values, setValues] = useState({});
        const renderCount = useRef(0);
        renderCount.current++;

        const handleChange = (e) => {
            setValues(prev => ({ ...prev, [e.target.name]: e.target.value }));
        };

        return (
            <div style={{ border: '1px solid #ccc', padding: '10px', marginTop: '10px' }}>
                <p>리렌더링 횟수: {renderCount.current}</p>
                {[...Array(50)].map((_, i) => (
                    <input
                        key={i}
                        name={`field${i}`}
                        value={values[`field${i}`] || ''}
                        onChange={handleChange}
                        placeholder={`필드 ${i + 1}`}
                        style={{ margin: '2px', width: '100px' }}
                    />
                ))}
                <small>※ 50개 필드 모두 값 입력 시 매 입력마다 리렌더링</small>
            </div>
        );
    };

    const LargeUncontrolledForm = () => {
        const renderCount = useRef(0);
        renderCount.current++;

        return (
            <div style={{ border: '1px solid #ccc', padding: '10px', marginTop: '10px' }}>
                <p>리렌더링 횟수: {renderCount.current}</p>
                {[...Array(50)].map((_, i) => (
                    <input
                        key={i}
                        name={`field${i}`}
                        placeholder={`필드 ${i + 1}`}
                        defaultValue=""
                        style={{ margin: '2px', width: '100px' }}
                    />
                ))}
                <small>※ 비제어는 입력 시 리렌더링이 발생하지 않음</small>
            </div>
        );
    };

    // ========== 외부 라이브러리 통합 (비제어가 유리한 경우) ==========
    const externalLibraryRef = useRef(null);

    useEffect(() => {
        // 외부 라이브러리 초기화 예시
        if (externalLibraryRef.current) {
            console.log('외부 라이브러리 마운트됨:', externalLibraryRef.current);
            // 외부 라이브러리는 DOM을 직접 조작함
        }
    }, []);

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
            <h1>제어 컴포넌트 vs 비제어 컴포넌트</h1>

            {/* 비교 테이블 */}
            <div style={{
                marginBottom: '20px',
                padding: '15px',
                backgroundColor: '#e8f5e9',
                borderRadius: '8px'
            }}>
                <h2>📊 제어 vs 비제어 비교</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#c8e6c9' }}>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>특징</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>제어 컴포넌트</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>비제어 컴포넌트</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>데이터 저장</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>React State</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>DOM 그 자체</td></tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>값 접근</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>state 변수</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>ref</td></tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>리렌더링</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>입력마다 발생</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>제출 시만 발생</td></tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>실시간 검증</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>✅ 용이</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>❌ 별도 구현</td></tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>조건부 비활성화</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>✅ 쉬움</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>⚠️ 가능하나 번거로움</td></tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>외부 라이브러리</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>⚠️ 통합 어려움</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>✅ 쉬움</td></tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>대규모 폼 성능</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>⚠️ 리렌더링 비용</td><td style={{ padding: '8px', border: '1px solid #ddd' }}>✅ 좋음</td></tr>
                    </tbody>
                </table>
            </div>

            {/* 1. 제어 컴포넌트 예제 */}
            <div style={{ border: '2px solid #4caf50', padding: '15px', marginBottom: '20px' }}>
                <h2>✅ 1. 제어 컴포넌트 (Controlled Component)</h2>
                <form onSubmit={handleControlledSubmit}>
                    <div style={{ marginBottom: '10px' }}>
                        <label>이름: </label>
                        <input
                            type="text"
                            value={controlledName}
                            onChange={(e) => setControlledName(e.target.value)}
                            style={{ borderColor: validationErrors.name ? '#f44336' : '#ccc' }}
                        />
                        {validationErrors.name && <span style={{ color: '#f44336', marginLeft: '10px' }}>{validationErrors.name}</span>}
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>이메일: </label>
                        <input
                            type="email"
                            value={controlledEmail}
                            onChange={(e) => setControlledEmail(e.target.value)}
                            style={{ borderColor: validationErrors.email ? '#f44336' : '#ccc' }}
                        />
                        {validationErrors.email && <span style={{ color: '#f44336', marginLeft: '10px' }}>{validationErrors.email}</span>}
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>나이: </label>
                        <input
                            type="number"
                            value={controlledAge}
                            onChange={(e) => setControlledAge(e.target.value)}
                        />
                    </div>
                    <button type="submit">제출</button>
                    <button type="button" onClick={() => {
                        setControlledName('');
                        setControlledEmail('');
                        setControlledAge('');
                    }} style={{ marginLeft: '10px' }}>초기화</button>
                </form>

                {submittedData && (
                    <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#e8f5e9' }}>
                        <strong>제출된 데이터:</strong> {JSON.stringify(submittedData)}
                    </div>
                )}

                <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#fff3e0' }}>
                    <strong>✨ 제어 컴포넌트의 장점:</strong>
                    <ul>
                        <li>실시간 유효성 검사 가능</li>
                        <li>입력값 변환/포맷팅 용이 (예: 전화번호 자동 하이픈)</li>
                        <li>조건부로 입력 필드 비활성화 쉬움</li>
                        <li>테스트 용이 (값이 state에 있음)</li>
                        <li>React의 선언형 패러다임과 일치</li>
                    </ul>
                </div>
            </div>

            {/* 2. 비제어 컴포넌트 예제 */}
            <div style={{ border: '2px solid #ff9800', padding: '15px', marginBottom: '20px' }}>
                <h2>📦 2. 비제어 컴포넌트 (Uncontrolled Component)</h2>
                <form onSubmit={handleUncontrolledSubmit}>
                    <div style={{ marginBottom: '10px' }}>
                        <label>이름: </label>
                        <input type="text" ref={nameRef} defaultValue="" />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>이메일: </label>
                        <input type="email" ref={emailRef} defaultValue="" />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>나이: </label>
                        <input type="number" ref={ageRef} defaultValue="" />
                    </div>
                    <button type="submit">제출</button>
                    <button type="button" onClick={() => {
                        nameRef.current.value = '';
                        emailRef.current.value = '';
                        ageRef.current.value = '';
                    }} style={{ marginLeft: '10px' }}>초기화</button>
                </form>

                {uncontrolledSubmittedData && (
                    <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#fff3e0' }}>
                        <strong>제출된 데이터:</strong> {JSON.stringify(uncontrolledSubmittedData)}
                    </div>
                )}

                <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#fff3e0' }}>
                    <strong>✨ 비제어 컴포넌트의 장점:</strong>
                    <ul>
                        <li>간단하고 코드가 적음</li>
                        <li>입력마다 리렌더링 없음 (성능 좋음)</li>
                        <li>외부 라이브러리와 통합 용이</li>
                        <li>파일 입력(input type="file")은 항상 비제어</li>
                    </ul>
                </div>
            </div>

            {/* 3. 혼합 사용 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>🔄 3. 제어 + 비제어 혼합 사용</h2>
                <form onSubmit={handleMixedSubmit}>
                    <div style={{ marginBottom: '10px' }}>
                        <label>테마: </label>
                        <select
                            value={preferences.theme}
                            onChange={(e) => setPreferences(prev => ({ ...prev, theme: e.target.value }))}
                        >
                            <option value="light">라이트</option>
                            <option value="dark">다크</option>
                        </select>
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>
                            <input
                                type="checkbox"
                                checked={preferences.notifications}
                                onChange={(e) => setPreferences(prev => ({ ...prev, notifications: e.target.checked }))}
                            />
                            알림 받기
                        </label>
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>
                            <input type="checkbox" ref={newsletterRef} defaultChecked />
                            뉴스레터 구독
                        </label>
                    </div>
                    <button type="submit">저장</button>
                </form>
                <small>※ 체크박스/셀렉트는 제어, 단순 확인란은 비제어로 혼합 사용</small>
            </div>

            {/* 4. 실시간 유효성 검사 (제어 컴포넌트의 강점) */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>🔐 4. 실시간 유효성 검사 (제어 컴포넌트)</h2>
                <div>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="비밀번호 (8자 이상)"
                        style={{ borderColor: isPasswordValid ? '#4caf50' : '#f44336' }}
                    />
                    {isPasswordValid ? '✅' : '❌ 8자 이상 필요'}
                </div>
                <div style={{ marginTop: '10px' }}>
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="비밀번호 확인"
                        style={{ borderColor: doPasswordsMatch ? '#4caf50' : '#f44336' }}
                    />
                    {doPasswordsMatch ? '✅ 일치' : '❌ 비밀번호 불일치'}
                </div>
                {doPasswordsMatch && isPasswordValid && (
                    <div style={{ marginTop: '10px', color: '#4caf50' }}>🎉 비밀번호가 유효합니다!</div>
                )}
            </div>

            {/* 5. 파일 입력 (항상 비제어) */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>📁 5. 파일 입력 (항상 비제어)</h2>
                <input type="file" ref={fileRef} onChange={handleFileChange} />
                {fileInfo && (
                    <div style={{ marginTop: '10px' }}>
                        <p>파일명: {fileInfo.name}</p>
                        <p>크기: {(fileInfo.size / 1024).toFixed(2)} KB</p>
                        <p>타입: {fileInfo.type}</p>
                    </div>
                )}
                <small>※ input type="file"은 React에서 반드시 비제어로만 구현 가능</small>
            </div>

            {/* 6. 초기화 비교 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>🔄 6. 폼 초기화 비교</h2>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <div style={{ flex: 1 }}>
                        <h3>제어 컴포넌트</h3>
                        <input
                            value={controlledForm.name}
                            onChange={(e) => setControlledForm(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="이름"
                        />
                        <input
                            value={controlledForm.email}
                            onChange={(e) => setControlledForm(prev => ({ ...prev, email: e.target.value }))}
                            placeholder="이메일"
                        />
                        <button onClick={resetControlled}>초기화</button>
                    </div>
                    <div style={{ flex: 1 }}>
                        <h3>비제어 컴포넌트</h3>
                        <input ref={uncontrolledNameRef} placeholder="이름" defaultValue="" />
                        <input ref={uncontrolledEmailRef} placeholder="이메일" defaultValue="" />
                        <button onClick={resetUncontrolled}>초기화</button>
                    </div>
                </div>
            </div>

            {/* 7. 성능 비교 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>⚡ 7. 성능 비교 (대규모 폼)</h2>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <div style={{ flex: 1 }}>
                        <h3>제어 컴포넌트 (50개 필드)</h3>
                        <LargeControlledForm />
                        <small style={{ color: '#f44336' }}>⚠️ 각 입력마다 전체 리렌더링</small>
                    </div>
                    <div style={{ flex: 1 }}>
                        <h3>비제어 컴포넌트 (50개 필드)</h3>
                        <LargeUncontrolledForm />
                        <small style={{ color: '#4caf50' }}>✅ 입력 시 리렌더링 없음</small>
                    </div>
                </div>
            </div>

            {/* 8. 외부 라이브러리 통합 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>🔌 8. 외부 라이브러리 통합 (비제어가 유리)</h2>
                <div ref={externalLibraryRef}>
                    <input type="text" placeholder="외부 라이브러리가 제어하는 입력" />
                </div>
                <small>※ jQuery 플러그인 등 외부 라이브러리는 비제어로 통합하는 것이 쉬움</small>
            </div>

            {/* 최종 요약 */}
            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#e3f2fd',
                borderLeft: '4px solid #2196f3'
            }}>
                <strong>📌 선택 가이드:</strong>
                <ul style={{ marginTop: '10px' }}>
                    <li>✅ <strong>제어 컴포넌트 권장</strong> - 대부분의 경우 (실시간 검증, 포맷팅, 조건부 로직 필요)</li>
                    <li>✅ <strong>비제어 컴포넌트 권장</strong> - 간단한 폼, 대규모 폼, 파일 업로드, 외부 라이브러리 통합</li>
                    <li>⚠️ <strong>혼합 사용 가능</strong> - 필요에 따라 제어와 비제어 함께 사용</li>
                </ul>

                <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#fff3e0', borderRadius: '4px' }}>
                    <strong>💡 면접 답변 포인트:</strong>
                    <p>"제어 컴포넌트는 React state로 폼 데이터를 관리하며, 실시간 유효성 검사와 조건부 렌더링이 용이합니다.
                        비제어 컴포넌트는 DOM ref로 값을 직접 접근하며, 간단한 폼이나 성능이 중요한 대규모 폼에서 유리합니다.
                        React 공식 문서에서는 대부분의 경우 제어 컴포넌트 사용을 권장하지만,
                        파일 입력이나 외부 라이브러리 통합 시에는 비제어 컴포넌트가 필요합니다."</p>
                </div>
            </div>
        </div>
    );
};

export default ControlledVsUncontrolledDemo;