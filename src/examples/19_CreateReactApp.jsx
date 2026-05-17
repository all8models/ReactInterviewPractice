// 19_create_react_app.jsx
// 이 파일은 CRA 환경 설정과 관련된 설명 및 데모 컴포넌트입니다.

import React, { useState, useEffect } from 'react';

// ========== CRA 환경 변수 사용 예제 ==========
// .env 파일에 정의된 환경 변수는 process.env.REACT_APP_ 로 접근 가능
const EnvVariablesDemo = () => {
    return (
        <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
            <h2>🔧 환경 변수 (Environment Variables)</h2>
            <p>NODE_ENV: {process.env.NODE_ENV}</p>
            <p>REACT_APP_API_URL: {process.env.REACT_APP_API_URL || '설정되지 않음'}</p>
            <p>REACT_APP_VERSION: {process.env.REACT_APP_VERSION || '1.0.0'}</p>
            <small>※ .env 파일에 REACT_APP_ 접두사로 변수 정의 필요</small>
        </div>
    );
};

// ========== 코드 스플리팅 예제 ==========
// React.lazy와 Suspense를 사용한 코드 스플리팅
const LazyComponent = React.lazy(() =>
    new Promise(resolve => {
        setTimeout(() => {
            resolve({
                default: () => <div>🚀 Lazy 로딩된 컴포넌트입니다!</div>
            });
        }, 1000);
    })
);

const CodeSplittingDemo = () => {
    const [showLazy, setShowLazy] = useState(false);

    return (
        <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
            <h2>📦 코드 스플리팅 (Code Splitting)</h2>
            <button onClick={() => setShowLazy(true)}>Lazy 컴포넌트 로드</button>
            {showLazy && (
                <React.Suspense fallback={<div>로딩 중...</div>}>
                    <LazyComponent />
                </React.Suspense>
            )}
            <small>※ React.lazy()와 Suspense로 번들 분할, 초기 로딩 시간 단축</small>
        </div>
    );
};

// ========== CSS Modules 예제 ==========
// 실제로는 [name].module.css 파일이 필요
const CSSModulesDemo = () => {
    // import styles from './Button.module.css';
    // return <button className={styles.button}>CSS Modules 버튼</button>;

    return (
        <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
            <h2>🎨 CSS Modules</h2>
            <div style={{ backgroundColor: '#e8f5e9', padding: '10px' }}>
                <p>CSS Modules 사용 시:</p>
                <code>import styles from './Component.module.css';</code>
                <code>{'<div className={styles.container}>...</div>'}</code>
                <p><small>※ 클래스명이 로컬 범위로 제한되어 충돌 방지</small></p>
            </div>
        </div>
    );
};

// ========== proxies 설정 예제 ==========
const ProxyDemo = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        setLoading(true);
        try {
            // package.json에 "proxy": "http://localhost:5000" 설정 필요
            const response = await fetch('/api/users');
            const result = await response.json();
            setData(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
            <h2>🔄 Proxy 설정 (API 통신)</h2>
            <button onClick={fetchData}>API 호출</button>
            {loading && <p>로딩 중...</p>}
            {error && <p style={{ color: '#f44336' }}>오류: {error}</p>}
            {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
            <small>※ package.json에 "proxy" 설정으로 CORS 이슈 해결</small>
        </div>
    );
};

// ========== 절대 경로 import 예제 ==========
// jsconfig.json 또는 tsconfig.json에 baseUrl 설정 필요
const AbsoluteImportDemo = () => {
    return (
        <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
            <h2>📁 절대 경로 Import</h2>
            <div style={{ backgroundColor: '#e3f2fd', padding: '10px' }}>
                <p>jsconfig.json 설정:</p>
                <pre>{`
{
  "compilerOptions": {
    "baseUrl": "src"
  }
}
        `}</pre>
                <p>사용 예:</p>
                <code>import Button from 'components/Button';</code>
                <p><small>※ ../../../ 없이 깔끔한 import 가능</small></p>
            </div>
        </div>
    );
};

// ========== PWA 설정 예제 ==========
const PWADemo = () => {
    const [isOffline, setIsOffline] = useState(!navigator.onLine);
    const [isInstalled, setIsInstalled] = useState(false);

    useEffect(() => {
        const handleOnline = () => setIsOffline(false);
        const handleOffline = () => setIsOffline(true);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        // PWA 설치 이벤트 감지
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            setIsInstalled(true);
        });

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    return (
        <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
            <h2>📱 PWA (Progressive Web App)</h2>
            <p>네트워크 상태: {isOffline ? '🔴 오프라인' : '🟢 온라인'}</p>
            <p>앱 설치 가능: {isInstalled ? '✅ 설치 가능' : '❌ 이미 설치됨'}</p>
            <small>※ CRA로 PWA 앱 생성: cra-template-pwa 사용</small>
        </div>
    );
};

// ========== 테스트 예제 (Jest) ==========
// 실제 테스트 코드는 .test.js 파일에 작성
const TestDemo = () => {
    const [count, setCount] = useState(0);

    return (
        <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
            <h2>🧪 테스트 (Jest + React Testing Library)</h2>
            <p data-testid="count">카운트: {count}</p>
            <button onClick={() => setCount(count + 1)} data-testid="increment">
                증가
            </button>
            <button onClick={() => setCount(0)} data-testid="reset">
                초기화
            </button>
            <div style={{ marginTop: '10px' }}>
                <code>
                    {`
// App.test.js 예제
test('버튼 클릭 시 카운트 증가', () => {
  render(<App />);
  const button = screen.getByTestId('increment');
  fireEvent.click(button);
  expect(screen.getByTestId('count')).toHaveTextContent('카운트: 1');
});
          `}
                </code>
            </div>
        </div>
    );
};

// ========== 환경별 빌드 예제 ==========
const EnvironmentBuildDemo = () => {
    const [envInfo, setEnvInfo] = useState({});

    useEffect(() => {
        setEnvInfo({
            nodeEnv: process.env.NODE_ENV,
            publicUrl: process.env.PUBLIC_URL,
            buildTime: new Date().toISOString()
        });
    }, []);

    return (
        <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
            <h2>🏗️ 환경별 빌드</h2>
            <pre>{JSON.stringify(envInfo, null, 2)}</pre>
            <p>
                <strong>빌드 명령어:</strong><br />
                npm start - 개발 서버<br />
                npm run build - 프로덕션 빌드<br />
                npm test - 테스트 실행<br />
                npm run eject - 설정 추출 (되돌릴 수 없음 ⚠️)
            </p>
        </div>
    );
};

// ========== CRA vs 대안 비교 ==========
const AlternativesDemo = () => {
    return (
        <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
            <h2>🔄 CRA 대안 도구</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ backgroundColor: '#f5f5f5' }}>
                        <th style={{ padding: '8px', border: '1px solid #ddd' }}>도구</th>
                        <th style={{ padding: '8px', border: '1px solid #ddd' }}>특징</th>
                    <th style={{ padding: '8px', border: '1px solid #ddd' }}>언제 사용?</th>
                </tr>
            </thead>
            <tbody>
                <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>Vite</td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>빠른 HMR, 즉시 서버 시작</td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>빠른 개발 속도가 중요할 때</td>
                </tr>
                <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>Next.js</td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>SSR, SSG, 파일 기반 라우팅</td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>SEO 필요하거나 풀스택 앱</td>
                </tr>
                <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>Gatsby</td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>정적 사이트 생성, GraphQL</td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>블로그, 문서 사이트</td>
                </tr>
                <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>Parcel</td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>제로 설정, 빠름</td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>간단한 프로젝트</td>
                </tr>
            </tbody>
        </table>
    </div >
  );
};

// ========== CRA 최적화 팁 ==========
const OptimizationTips = () => {
    return (
        <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
            <h2>⚡ CRA 최적화 팁</h2>
            <ul>
                <li>✅ <strong>코드 스플리팅</strong>: React.lazy()와 Suspense 사용</li>
                <li>✅ <strong>이미지 최적화</strong>: 큰 이미지는 import 대신 public 폴더 또는 CDN 사용</li>
                <li>✅ <strong>번들 분석</strong>: `npm run build -- --profile` 후 `npx source-map-explorer build/static/js/*.js`</li>
                <li>✅ <strong>환경 변수로 API URL 관리</strong>: .env.development, .env.production 분리</li>
                <li>✅ <strong>프록시 설정</strong>: 개발 중 CORS 이슈 해결</li>
                <li>✅ <strong>절대 경로</strong>: jsconfig.json으로 import 경로 간소화</li>
                <li>⚠️ <strong>eject는 마지막 수단</strong>: 되돌릴 수 없으며, 설정 직접 관리 필요</li>
            </ul>
        </div>
    );
};

// ========== 메인 컴포넌트 ==========
const CreateReactAppDemo = () => {
    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
            <h1>create-react-app (CRA) 완벽 가이드</h1>
            <p>CRA는 React 애플리케이션을 빠르게 시작할 수 있는 공식 도구입니다.</p>

            <EnvVariablesDemo />
            <CodeSplittingDemo />
            <CSSModulesDemo />
            <ProxyDemo />
            <AbsoluteImportDemo />
            <PWADemo />
            <TestDemo />
            <EnvironmentBuildDemo />
            <AlternativesDemo />
            <OptimizationTips />

            {/* 최종 요약 */}
            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#e8f5e9',
                borderLeft: '4px solid #4caf50'
            }}>
                <strong>📌 create-react-app 핵심 정리:</strong>
                <ul style={{ marginTop: '10px' }}>
                    <li>✅ <strong>제로 설정</strong> - Webpack, Babel, ESLint, Jest 사전 구성</li>
                    <li>✅ <strong>개발 서버</strong> - HMR(Hot Module Replacement) 지원</li>
                    <li>✅ <strong>프로덕션 빌드</strong> - 최적화, 코드 스플리팅, 압축 자동화</li>
                    <li>✅ <strong>테스트 환경</strong> - Jest + React Testing Library 내장</li>
                    <li>✅ <strong>PWA 지원</strong> - Service Worker, 오프라인 캐싱</li>
                    <li>⚠️ <strong>한계</strong> - 설정 변경 어려움, 번들 크기 제어 한계, SSR 불가능</li>
                </ul>

                <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#fff3e0', borderRadius: '4px' }}>
                    <strong>💡 면접 답변 포인트:</strong>
                    <p>"create-react-app은 React 애플리케이션 개발을 위한 공식 보일러플레이트로,
                        복잡한 빌드 설정 없이 바로 개발할 수 있게 해줍니다. Webpack, Babel, ESLint, Jest가
                        미리 구성되어 있어 생산성이 높습니다. 하지만 설정 커스터마이징이 필요하거나
                        서버사이드 렌더링이 필요한 경우 Next.js 같은 대안을 고려해야 합니다."</p>
                </div>
            </div>
        </div>
    );
};

export default CreateReactAppDemo;