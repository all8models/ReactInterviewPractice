// 9_conditional_rendering_demo.jsx
import React, { useState } from 'react';

const ConditionalRenderingDemo = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userType, setUserType] = useState('guest'); // 'admin', 'user', 'guest'
    const [notificationCount, setNotificationCount] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // ========== 방법 1: if-else 문 ==========
    const Greeting = () => {
        if (isLoggedIn) {
            return <div>환영합니다! 🎉</div>;
        } else {
            return <div>로그인이 필요합니다 🔐</div>;
        }
    };

    // ========== 방법 2: 삼항 연산자 (Ternary) ==========
    const StatusMessage = () => {
        return (
            <div>
                상태: {isLoggedIn ? '로그인됨' : '로그아웃됨'}
            </div>
        );
    };

    // ========== 방법 3: 논리 AND (&&) 연산자 ==========
    const NotificationBadge = () => {
        return (
            <div>
                {/* 조건이 true일 때만 표시 */}
                {notificationCount > 0 && (
                    <span style={{
                        backgroundColor: 'red',
                        color: 'white',
                        borderRadius: '50%',
                        padding: '2px 6px',
                        fontSize: '12px',
                        marginLeft: '5px'
                    }}>
                        {notificationCount}
                    </span>
                )}
            </div>
        );
    };

    // ========== 방법 4: 변수에 저장 ==========
    const UserDashboard = () => {
        let dashboardContent;

        if (userType === 'admin') {
            dashboardContent = (
                <div>
                    <h3>관리자 대시보드</h3>
                    <button>사용자 관리</button>
                    <button>통계 보기</button>
                </div>
            );
        } else if (userType === 'user') {
            dashboardContent = (
                <div>
                    <h3>일반 사용자 대시보드</h3>
                    <button>프로필 수정</button>
                    <button>설정</button>
                </div>
            );
        } else {
            dashboardContent = (
                <div>
                    <h3>게스트 모드</h3>
                    <button>로그인</button>
                    <button>회원가입</button>
                </div>
            );
        }

        return <div>{dashboardContent}</div>;
    };

    // ========== 방법 5: 즉시 실행 함수 (IIFE) ==========
    const ComplexCondition = ({ score }) => {
        return (
            <div>
                {(() => {
                    if (score >= 90) return <span>🌟 A등급 (최우수)</span>;
                    if (score >= 80) return <span>⭐ B등급 (우수)</span>;
                    if (score >= 70) return <span>👍 C등급 (보통)</span>;
                    if (score >= 60) return <span>📖 D등급 (노력 필요)</span>;
                    return <span>💪 F등급 (재시험)</span>;
                })()}
            </div>
        );
    };

    // ========== 방법 6: switch 문 ==========
    const UserRoleBadge = ({ role }) => {
        let badge;

        switch (role) {
            case 'admin':
                badge = <span style={{ backgroundColor: '#f44336', padding: '2px 8px', borderRadius: '4px', color: 'white' }}>관리자</span>;
                break;
            case 'user':
                badge = <span style={{ backgroundColor: '#4caf50', padding: '2px 8px', borderRadius: '4px', color: 'white' }}>사용자</span>;
                break;
            case 'guest':
                badge = <span style={{ backgroundColor: '#9e9e9e', padding: '2px 8px', borderRadius: '4px', color: 'white' }}>게스트</span>;
                break;
            default:
                badge = <span>알 수 없음</span>;
        }

        return <div>역할: {badge}</div>;
    };

    // ========== 방법 7: 컴포넌트 분리 ==========
    const LoadingSpinner = () => (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <div className="spinner">⏳ 로딩 중...</div>
        </div>
    );

    const ErrorMessage = ({ message }) => (
        <div style={{ backgroundColor: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '4px' }}>
            ❌ 오류: {message}
        </div>
    );

    const DataContent = () => (
        <div>
            <p>데이터가 성공적으로 로드되었습니다!</p>
            <ul>
                <li>항목 1</li>
                <li>항목 2</li>
                <li>항목 3</li>
            </ul>
        </div>
    );

    const DataLoader = () => {
        if (isLoading) return <LoadingSpinner />;
        if (error) return <ErrorMessage message={error} />;
        return <DataContent />;
    };

    // ========== 방법 8: HOC 패턴으로 조건부 렌더링 ==========
    const withAuth = (Component) => {
        return ({ isAuthenticated, ...props }) => {
            if (!isAuthenticated) {
                return <div>🔒 접근 권한이 없습니다. 로그인이 필요합니다.</div>;
            }
            return <Component {...props} />;
        };
    };

    const AdminPanel = () => (
        <div style={{ backgroundColor: '#e8eaf6', padding: '15px' }}>
            <h3>관리자 전용 패널</h3>
            <p>민감한 정보가 여기에 표시됩니다.</p>
        </div>
    );

    const ProtectedAdminPanel = withAuth(AdminPanel);

    // ========== 실습: 복합 조건부 렌더링 ==========
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({ name: '', email: '' });

    const MultiStepForm = () => {
        switch (step) {
            case 1:
                return (
                    <div>
                        <h3>1단계: 이름 입력</h3>
                        <input
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="이름"
                        />
                        <button onClick={() => setStep(2)}>다음</button>
                    </div>
                );
            case 2:
                return (
                    <div>
                        <h3>2단계: 이메일 입력</h3>
                        <input
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="이메일"
                        />
                        <button onClick={() => setStep(1)}>이전</button>
                        <button onClick={() => setStep(3)}>다음</button>
                    </div>
                );
            case 3:
                return (
                    <div>
                        <h3>3단계: 확인</h3>
                        <p>이름: {formData.name}</p>
                        <p>이메일: {formData.email}</p>
                        <button onClick={() => setStep(2)}>이전</button>
                        <button onClick={() => alert('제출 완료!')}>제출</button>
                    </div>
                );
            default:
                return null;
        }
    };

    // ========== 주의해야 할 함정 ==========
    const PitfallExamples = () => {
        const count = 0;
        const items = [];

        return (
            <div>
                <h3>⚠️ 주의해야 할 함정들</h3>

                {/* ❌ 잘못된 예: 0이 화면에 표시됨 */}
                <div>count && <span>카운트: {count}</span></div>
                {/* 실제로 "0"이 표시됨! */}

                {/* ✅ 올바른 예: boolean으로 변환 */}
                <div>{count > 0 && <span>카운트: {count}</span>}</div>

                {/* ❌ 잘못된 예: 빈 배열이 표시됨 */}
                <div>{items.length && <span>아이템 있음</span>}</div>

                {/* ✅ 올바른 예 */}
                <div>{items.length > 0 && <span>아이템 있음</span>}</div>
            </div>
        );
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            <h1>React 조건부 렌더링 모든 패턴</h1>

            {/* 제어 UI */}
            <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
                <h3>🔧 제어 패널</h3>
                <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
                    {isLoggedIn ? '로그아웃' : '로그인'}
                </button>
                <button onClick={() => {
                    const types = ['admin', 'user', 'guest'];
                    const nextType = types[(types.indexOf(userType) + 1) % types.length];
                    setUserType(nextType);
                }} style={{ marginLeft: '10px' }}>
                    사용자 타입 변경 (현재: {userType})
                </button>
                <button onClick={() => setNotificationCount(prev => prev + 1)} style={{ marginLeft: '10px' }}>
                    알림 추가
                </button>
                <button onClick={() => setNotificationCount(0)} style={{ marginLeft: '5px' }}>
                    초기화
                </button>
                <button onClick={() => setIsLoading(!isLoading)} style={{ marginLeft: '10px' }}>
                    로딩 토글
                </button>
                <button onClick={() => setError(error ? null : '네트워크 오류 발생')} style={{ marginLeft: '10px' }}>
                    에러 토글
                </button>
            </div>

            {/* 1. if-else */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>1. if-else 문</h2>
                <Greeting />
            </div>

            {/* 2. 삼항 연산자 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>2. 삼항 연산자 (Ternary)</h2>
                <StatusMessage />
            </div>

            {/* 3. 논리 AND */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>3. 논리 AND (&&)</h2>
                <NotificationBadge />
                <button onClick={() => setNotificationCount(prev => prev + 1)}>알림 추가</button>
            </div>

            {/* 4. 변수에 저장 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>4. 변수에 저장 후 렌더링</h2>
                <UserDashboard />
            </div>

            {/* 5. 즉시 실행 함수 (IIFE) */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>5. 즉시 실행 함수 (IIFE)</h2>
                <p>점수: 85점 → <ComplexCondition score={85} /></p>
                <p>점수: 65점 → <ComplexCondition score={65} /></p>
                <p>점수: 45점 → <ComplexCondition score={45} /></p>
                <p>점수: 95점 → <ComplexCondition score={95} /></p>
            </div>

            {/* 6. switch 문 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>6. switch 문</h2>
                <UserRoleBadge role={userType} />
            </div>

            {/* 7. 컴포넌트 분리 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>7. 컴포넌트 분리 (Early Return)</h2>
                <DataLoader />
            </div>

            {/* 8. HOC 패턴 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>8. HOC (Higher-Order Component)</h2>
                <ProtectedAdminPanel isAuthenticated={isLoggedIn} />
            </div>

            {/* 9. 다단계 폼 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>9. 다단계 폼 (Switch 패턴)</h2>
                <MultiStepForm />
            </div>

            {/* 함정 예제 */}
            <div style={{ border: '1px solid #ff9800', padding: '15px', marginBottom: '20px', backgroundColor: '#fff3e0' }}>
                <PitfallExamples />
            </div>

            {/* 모범 사례 요약 */}
            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#e8f5e8',
                borderLeft: '4px solid #4caf50'
            }}>
                <strong>📌 조건부 렌더링 선택 가이드:</strong>
                <ul style={{ marginTop: '10px' }}>
                    <li>✅ 간단한 조건: 삼항 연산자 또는 &&</li>
                    <li>✅ 복잡한 조건: if-else 또는 변수 저장</li>
                    <li>✅ 여러 값 비교: switch 또는 객체 매핑</li>
                    <li>✅ 로딩/에러 상태: 얼리 리턴 패턴</li>
                    <li>✅ 재사용이 필요한 로직: HOC 또는 Render Props</li>
                    <li>⚠️ 0이나 빈 배열이 falsy 값으로 의도치 않게 렌더링되지 않도록 주의</li>
                    <li>⚠️ 중첩 삼항 연산자는 가독성을 해치므로 피할 것</li>
                </ul>
            </div>
        </div>
    );
};

export default ConditionalRenderingDemo;