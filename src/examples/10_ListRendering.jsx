// 11_props_deep_dive.jsx
import React, { useState } from 'react';
import PropTypes from 'prop-types';

// ========== 기본 Props ==========
const WelcomeMessage = ({ name, age, isActive }) => {
    return (
        <div>
            <h3>안녕하세요, {name}님!</h3>
            <p>나이: {age}세</p>
            <p>상태: {isActive ? '활성' : '비활성'}</p>
        </div>
    );
};

// ========== 다양한 타입의 Props ==========
const MultiTypeProps = ({
    stringProp,
    numberProp,
    booleanProp,
    arrayProp,
    objectProp,
    functionProp,
    elementProp
}) => {
    return (
        <div style={{ backgroundColor: '#f5f5f5', padding: '15px' }}>
            <h3>다양한 Props 타입</h3>
            <p>문자열: {stringProp}</p>
            <p>숫자: {numberProp}</p>
            <p>불리언: {booleanProp ? 'True' : 'False'}</p>
            <p>배열: {arrayProp.join(', ')}</p>
            <p>객체: {objectProp.name} ({objectProp.role})</p>
            <button onClick={() => functionProp('Hello from child!')}>
                함수 호출
            </button>
            <div>React Element: {elementProp}</div>
        </div>
    );
};

// ========== Props 구조 분해 할당 ==========
// 방법 1: 매개변수에서 직접 구조 분해
const DestructuredProps1 = ({ title, content }) => {
    return (
        <div>
            <h4>{title}</h4>
            <p>{content}</p>
        </div>
    );
};

// 방법 2: 함수 내부에서 구조 분해
const DestructuredProps2 = (props) => {
    const { title, content } = props;
    return (
        <div>
            <h4>{title}</h4>
            <p>{content}</p>
        </div>
    );
};

// 방법 3: 나머지 연산자와 함께 사용
const DestructuredProps3 = ({ title, ...restProps }) => {
    return (
        <div>
            <h4>{title}</h4>
            <pre>{JSON.stringify(restProps, null, 2)}</pre>
        </div>
    );
};

// ========== 기본값 설정 (Default Props) ==========
// 방법 1: defaultProps (클래스/함수 컴포넌트 모두 가능)
const DefaultPropsComponent = ({ size, color, label }) => {
    return (
        <button style={{ fontSize: `${size}px`, backgroundColor: color, padding: '5px 10px' }}>
            {label}
        </button>
    );
};

DefaultPropsComponent.defaultProps = {
    size: 14,
    color: '#007bff',
    label: '기본 버튼'
};

// 방법 2: 함수 매개변수 기본값 (ES6)
const DefaultParamsComponent = ({ size = 14, color = '#28a745', label = '녹색 버튼' }) => {
    return (
        <button style={{ fontSize: `${size}px`, backgroundColor: color, padding: '5px 10px' }}>
            {label}
        </button>
    );
};

// ========== Props 검증 (PropTypes) ==========
const ValidatedComponent = ({ name, age, email, status, scores, onUpdate }) => {
    return (
        <div>
            <p>이름: {name}</p>
            <p>나이: {age}</p>
            <p>이메일: {email}</p>
            <p>상태: {status}</p>
            <p>점수: {scores.join(', ')}</p>
            <button onClick={onUpdate}>업데이트</button>
        </div>
    );
};

ValidatedComponent.propTypes = {
    name: PropTypes.string.isRequired,      // 필수 문자열
    age: PropTypes.number,                   // 숫자 (선택)
    email: PropTypes.string,                 // 문자열
    status: PropTypes.oneOf(['active', 'inactive', 'pending']), // 특정 값 중 하나
    scores: PropTypes.arrayOf(PropTypes.number), // 숫자 배열
    onUpdate: PropTypes.func                 // 함수
};

ValidatedComponent.defaultProps = {
    age: 0,
    email: 'unknown@example.com',
    status: 'pending',
    scores: []
};

// ========== Props로 함수 전달 (부모-자식 통신) ==========
const ChildWithCallback = ({ onMessage, onValueChange }) => {
    const [inputValue, setInputValue] = useState('');

    const handleSend = () => {
        onMessage(`자식이 보낸 메시지: ${inputValue}`);
        setInputValue('');
    };

    const handleChange = (e) => {
        setInputValue(e.target.value);
        onValueChange(e.target.value);
    };

    return (
        <div>
            <input
                value={inputValue}
                onChange={handleChange}
                placeholder="메시지 입력"
            />
            <button onClick={handleSend}>부모에게 메시지 보내기</button>
        </div>
    );
};

// ========== Props로 컴포넌트 전달 (컴포지션) ==========
const Card = ({ title, header, children, footer }) => {
    return (
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
            {header && <div style={{ backgroundColor: '#f5f5f5', padding: '10px' }}>{header}</div>}
            {title && <div style={{ padding: '10px', fontSize: '18px', fontWeight: 'bold' }}>{title}</div>}
            <div style={{ padding: '10px' }}>{children}</div>
            {footer && <div style={{ backgroundColor: '#f5f5f5', padding: '10px' }}>{footer}</div>}
        </div>
    );
};

// ========== Props Spreading (전개 연산자) ==========
const Button = ({ type, size, disabled, children, ...rest }) => {
    const styles = {
        primary: { backgroundColor: '#007bff', color: 'white' },
        secondary: { backgroundColor: '#6c757d', color: 'white' }
    };

    const sizeStyles = {
        small: { padding: '5px 10px', fontSize: '12px' },
        medium: { padding: '8px 16px', fontSize: '14px' },
        large: { padding: '12px 24px', fontSize: '16px' }
    };

    return (
        <button
            style={{ ...styles[type], ...sizeStyles[size], border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            disabled={disabled}
            {...rest} // 나머지 props (onClick, onMouseEnter 등) 모두 전달
        >
            {children}
        </button>
    );
};

// ========== Render Props 패턴 ==========
const DataFetcher = ({ url, render, children }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        setLoading(true);
        try {
            // 모의 API 호출
            await new Promise(resolve => setTimeout(resolve, 1000));
            setData({ id: 1, name: 'Sample Data', url });
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // render props 또는 children as function 패턴
    const renderProps = { data, loading, error, fetchData };

    if (render) return render(renderProps);
    if (typeof children === 'function') return children(renderProps);
    return null;
};

// ========== Props로 State 끌어올리기 (Lifting State Up) ==========
const TemperatureInput = ({ scale, temperature, onTemperatureChange }) => {
    const scaleNames = {
        c: '섭씨',
        f: '화씨'
    };

    return (
        <div>
            <label>{scaleNames[scale]}:</label>
            <input
                type="number"
                value={temperature}
                onChange={(e) => onTemperatureChange(e.target.value, scale)}
            />
        </div>
    );
};

const TemperatureCalculator = () => {
    const [temperature, setTemperature] = useState('');
    const [scale, setScale] = useState('c');

    const toCelsius = (fahrenheit) => (fahrenheit - 32) * 5 / 9;
    const toFahrenheit = (celsius) => celsius * 9 / 5 + 32;

    const convert = (value, fromScale) => {
        if (value === '') return '';
        const numValue = parseFloat(value);
        if (isNaN(numValue)) return '';

        if (fromScale === 'c') {
            return toFahrenheit(numValue).toFixed(1);
        } else {
            return toCelsius(numValue).toFixed(1);
        }
    };

    const celsius = scale === 'f' ? convert(temperature, 'f') : temperature;
    const fahrenheit = scale === 'c' ? convert(temperature, 'c') : temperature;

    const handleCelsiusChange = (value) => {
        setTemperature(value);
        setScale('c');
    };

    const handleFahrenheitChange = (value) => {
        setTemperature(value);
        setScale('f');
    };

    return (
        <div>
            <TemperatureInput
                scale="c"
                temperature={celsius}
                onTemperatureChange={handleCelsiusChange}
            />
            <TemperatureInput
                scale="f"
                temperature={fahrenheit}
                onTemperatureChange={handleFahrenheitChange}
            />
        </div>
    );
};

// ========== Props Drilling 해결 예제 (Context 사용 전) ==========
const GrandParent = () => {
    const [user, setUser] = useState({ name: '김철수', role: 'admin' });

    return (
        <div style={{ border: '2px solid #f44336', padding: '15px' }}>
            <h3>👴 조부모 컴포넌트</h3>
            <p>사용자: {user.name} ({user.role})</p>
            <Parent user={user} />
        </div>
    );
};

const Parent = ({ user }) => {
    return (
        <div style={{ border: '2px solid #ff9800', padding: '15px', marginTop: '10px' }}>
            <h3>👨 부모 컴포넌트</h3>
            <Child user={user} />
        </div>
    );
};

const Child = ({ user }) => {
    return (
        <div style={{ border: '2px solid #4caf50', padding: '15px', marginTop: '10px' }}>
            <h3>👶 자식 컴포넌트</h3>
            <p>받은 사용자 정보: {user.name} ({user.role})</p>
        </div>
    );
};

// ========== 메인 데모 ==========
const PropsDeepDive = () => {
    const [messageFromChild, setMessageFromChild] = useState('');
    const [inputValue, setInputValue] = useState('');
    const [childData, setChildData] = useState(null);

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <h1>React Props 심층 가이드</h1>

            {/* 기본 Props */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>1. 기본 Props</h2>
                <WelcomeMessage name="홍길동" age={30} isActive={true} />
            </div>

            {/* 다양한 타입의 Props */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>2. 다양한 Props 타입</h2>
                <MultiTypeProps
                    stringProp="Hello World"
                    numberProp={42}
                    booleanProp={true}
                    arrayProp={['React', 'Vue', 'Angular']}
                    objectProp={{ name: 'Alice', role: 'Developer' }}
                    functionProp={(msg) => alert(msg)}
                    elementProp={<span style={{ color: 'red' }}>⭐ 인라인 엘리먼트</span>}
                />
            </div>

            {/* 구조 분해 할당 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>3. Props 구조 분해 할당</h2>
                <DestructuredProps1 title="방법 1" content="매개변수에서 직접 구조 분해" />
                <DestructuredProps2 title="방법 2" content="함수 내부에서 구조 분해" />
                <DestructuredProps3 title="방법 3" subTitle="나머지 연산자" extraData="추가 데이터" />
            </div>

            {/* 기본값 설정 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>4. 기본값 설정 (Default Props)</h2>
                <DefaultPropsComponent /> {/* 기본값 사용 */}
                <DefaultPropsComponent size={20} color="#dc3545" label="커스텀 버튼" />
                <DefaultParamsComponent />
                <DefaultParamsComponent size={18} label="매개변수 기본값" />
            </div>

            {/* Props 검증 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>5. Props 검증 (PropTypes)</h2>
                <ValidatedComponent
                    name="John Doe"
                    age={25}
                    email="john@example.com"
                    status="active"
                    scores={[85, 90, 78]}
                    onUpdate={() => alert('업데이트!')}
                />
                <small>※ 콘솔에서 잘못된 타입 전달 시 경고 확인 가능</small>
            </div>

            {/* 함수 Props */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>6. 함수 Props (부모-자식 통신)</h2>
                <p>부모가 받은 메시지: {messageFromChild}</p>
                <p>실시간 입력값: {inputValue}</p>
                <ChildWithCallback
                    onMessage={setMessageFromChild}
                    onValueChange={setInputValue}
                />
            </div>

            {/* 컴포지션 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>7. 컴포지션 (children, header, footer)</h2>
                <Card title="기본 카드">
                    <p>이것은 카드의 내용입니다.</p>
                </Card>

                <Card
                    header={<div>✨ 커스텀 헤더</div>}
                    footer={<button>닫기</button>}
                >
                    <p>헤더와 푸터가 있는 카드</p>
                </Card>
            </div>

            {/* Props Spreading */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>8. Props Spreading (전개 연산자)</h2>
                <Button type="primary" size="medium" onClick={() => alert('클릭!')}>
                    기본 버튼
                </Button>
                <Button type="secondary" size="large" disabled>
                    비활성 버튼
                </Button>
                <Button type="primary" size="small" onMouseEnter={() => console.log('마우스 진입')}>
                    이벤트 전달
                </Button>
            </div>

            {/* Render Props */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>9. Render Props 패턴</h2>
                <DataFetcher url="/api/data">
                    {({ data, loading, error, fetchData }) => (
                        <div>
                            {loading && <p>로딩 중...</p>}
                            {error && <p>오류: {error}</p>}
                            {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
                            <button onClick={fetchData}>데이터 가져오기</button>
                        </div>
                    )}
                </DataFetcher>
            </div>

            {/* State 끌어올리기 */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>10. State 끌어올리기 (Lifting State Up)</h2>
                <TemperatureCalculator />
            </div>

            {/* Props Drilling */}
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>11. Props Drilling (여러 단계 전달)</h2>
                <GrandParent />
                <small>※ Props Drilling은 Context 또는 State Management로 해결 가능</small>
            </div>

            {/* 최종 요약 */}
            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#e8f5e9',
                borderLeft: '4px solid #4caf50'
            }}>
                <strong>📌 Props 핵심 정리:</strong>
                <ul style={{ marginTop: '10px' }}>
                    <li>✅ Props는 <strong>읽기 전용(readonly)</strong>입니다. 절대 수정하지 마세요</li>
                    <li>✅ Props는 <strong>단방향</strong>으로 흐릅니다 (부모 → 자식)</li>
                    <li>✅ Props는 <strong>컴포넌트의 설정(configuration)</strong>입니다</li>
                    <li>✅ 자식이 부모와 통신하려면 <strong>함수 Props</strong>를 사용하세요</li>
                    <li>✅ 재사용성을 위해 <strong>Props 검증(PropTypes/TypeScript)</strong>을 사용하세요</li>
                    <li>✅ Props가 너무 많다면 <strong>컴포넌트 분리</strong>를 고려하세요</li>
                </ul>
            </div>
        </div>
    );
};

export default PropsDeepDive;