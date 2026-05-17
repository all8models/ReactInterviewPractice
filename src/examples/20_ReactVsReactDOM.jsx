// 20_react_vs_reactdom.jsx
import React, { useState, useEffect } from 'react';
// ReactDOM은 메인 파일에서 사용되므로 여기서는 설명용으로만

const ReactVsReactDOMDemo = () => {
    const [renderer, setRenderer] = useState('');
    const [platform, setPlatform] = useState('');

    useEffect(() => {
        // React와 ReactDOM의 차이점 설명
        setRenderer('ReactDOM (Web)');

        // 플랫폼 감지 (예시)
        if (typeof window !== 'undefined') {
            setPlatform('브라우저 환경');
        }
    }, []);

    // ========== React 패키지 ==========
    const ReactPackageInfo = () => {
        return (
            <div style={{ border: '2px solid #4caf50', padding: '15px', marginBottom: '20px' }}>
                <h2>⚛️ React 패키지 (@react)</h2>
                <p><strong>역할:</strong> 플랫폼 독립적인 핵심 기능</p>
                <ul>
                    <li>✅ 컴포넌트 생성 (Component, PureComponent)</li>
                    <li>✅ React.createElement</li>
                    <li>✅ 훅 (useState, useEffect, useContext 등)</li>
                    <li>✅ refs (useRef, createRef)</li>
                    <li>✅ Context API (createContext, useContext)</li>
                    <li>✅ Suspense, lazy</li>
                    <li>✅ PropTypes (구버전)</li>
                </ul>
                <div style={{ backgroundColor: '#e8f5e9', padding: '10px', marginTop: '10px' }}>
                    <strong>코드 예제:</strong>
                    <pre>{`
import React, { useState, useEffect } from 'react';

function MyComponent() {
  const [count, setCount] = useState(0);
  return <div>{count}</div>;
}
          `}</pre>
                </div>
            </div>
        );
    };

    // ========== ReactDOM 패키지 ==========
    const ReactDOMPackageInfo = () => {
        return (
            <div style={{ border: '2px solid #ff9800', padding: '15px', marginBottom: '20px' }}>
                <h2>🌐 ReactDOM 패키지 (react-dom)</h2>
                <p><strong>역할:</strong> 브라우저 DOM에 렌더링하는 플랫폼 종속적 기능</p>
                <ul>
                    <li>✅ render() / createRoot().render() (React 18+)</li>
                    <li>✅ hydrate() (서버사이드 렌더링용)</li>
                    <li>✅ createPortal() (DOM 계층 외부에 렌더링)</li>
                    <li>✅ findDOMNode() (레거시, 사용 지양)</li>
                    <li>✅ unmountComponentAtNode() (레거시)</li>
                </ul>
                <div style={{ backgroundColor: '#fff3e0', padding: '10px', marginTop: '10px' }}>
                    <strong>코드 예제:</strong>
                    <pre>{`
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
          `}</pre>
                </div>
            </div>
        );
    };

    // ========== 다른 렌더러 예제 ==========
    const OtherRenderers = () => {
        return (
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>📱 다른 플랫폼용 렌더러</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f5f5f5' }}>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>렌더러</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>대상 플랫폼</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>설명</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>react-dom</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>웹 브라우저</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>가장 일반적인 사용</td>
                        </tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>react-native</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>iOS/Android</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>네이티브 모바일 앱</td>
                        </tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>react-three-fiber</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>Three.js (3D)</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>3D 그래픽 렌더링</td>
                        </tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>react-pdf</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>PDF 문서</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>PDF 생성</td>
                        </tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>react-canvas</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>HTML Canvas</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>Canvas 그래픽</td>
                        </tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>react-vr</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>VR/AR</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>가상현실 앱</td>
                        </tr>
                    </tbody>
                </table >
            </div >
        );
    };

    // ========== createPortal 예제 ==========
    const PortalDemo = () => {
        const [showModal, setShowModal] = useState(false);

        // 모달을 body 아래에 렌더링 (createPortal 사용)
        const Modal = ({ children, onClose }) => {
            // 실제로는 ReactDOM.createPortal 사용
            // 여기서는 개념 설명용
            return (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
                        {children}
                        <button onClick={onClose}>닫기</button>
                    </div>
                </div>
            );
        };

        return (
            <div>
                <button onClick={() => setShowModal(true)}>모달 열기</button>
                {showModal && (
                    <Modal onClose={() => setShowModal(false)}>
                        <p>이 모달은 ReactDOM.createPortal로 렌더링됩니다!</p>
                        <small>※ DOM 계층 구조와 별개로 body 아래에 렌더링됨</small>
                    </Modal>
                )}
            </div>
        );
    };

    // ========== React의 플랫폼 독립성 데모 ==========
    const PlatformIndependentDemo = () => {
        // 이 컴포넌트는 React의 핵심 로직만 사용
        // 동일한 코드로 웹, 모바일, 데스크탑에서 실행 가능
        const [platformName, setPlatformName] = useState('Unknown');

        useEffect(() => {
            // 플랫폼 감지는 렌더러가 담당
            if (typeof window !== 'undefined' && window.document) {
                setPlatformName('Web (ReactDOM)');
            } else if (typeof navigator !== 'undefined' && navigator.product === 'ReactNative') {
                setPlatformName('React Native');
            } else {
                setPlatformName('Other Platform');
            }
        }, []);

        return (
            <div style={{ border: '1px solid #2196f3', padding: '15px', marginBottom: '20px' }}>
                <h2>🔄 플랫폼 독립성 데모</h2>
                <p>현재 플랫폼: {platformName}</p>
                <p>이 컴포넌트의 로직은 모든 플랫폼에서 동일하게 동작합니다!</p>
                <p><strong>동일한 코드로:</strong></p>
                <ul>
                    <li>웹 앱 (ReactDOM)</li>
                    <li>모바일 앱 (React Native)</li>
                    <li>데스크탑 앱 (React Native Windows/Mac)</li>
                    <li>3D 앱 (React Three Fiber)</li>
                </ul>
                <small>※ React의 핵심 로직은 플랫폼과 무관하게 재사용 가능</small>
            </div>
        );
    };

    // ========== ReactDOM의 특수 메서드 ==========
    const ReactDOMSpecificMethods = () => {
        return (
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>🔧 ReactDOM 특수 메서드</h2>
                <div style={{ backgroundColor: '#e3f2fd', padding: '10px' }}>
                    <h3>createPortal</h3>
                    <p>부모 컴포넌트의 DOM 계층 외부에 렌더링 (모달, 툴팁 등)</p>
                    <PortalDemo />
                </div>

                <div style={{ backgroundColor: '#fce4ec', padding: '10px', marginTop: '10px' }}>
                    <h3>hydrate (SSR용)</h3>
                    <pre>{`
// 서버사이드 렌더링 시 기존 HTML에 이벤트 핸들러 연결
import { hydrate } from 'react-dom';
hydrate(<App />, document.getElementById('root'));
          `}</pre>
                    <small>※ 서버에서 렌더링된 HTML에 React 기능을 붙임</small>
                </div>

                <div style={{ backgroundColor: '#fff3e0', padding: '10px', marginTop: '10px' }}>
                    <h3>flushSync (동기적 업데이트)</h3>
                    <pre>{`
import { flushSync } from 'react-dom';

// DOM 업데이트를 강제로 동기화
flushSync(() => {
  setCount(c + 1);
});
// 여기서는 DOM이 이미 업데이트됨
          `}</pre>
                </div>
            </div>
        );
    };

    // ========== 버전별 차이 ==========
    const VersionDifferences = () => {
        return (
            <div style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                <h2>📅 버전별 차이</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f5f5f5' }}>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>버전</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>ReactDOM 방식</th>
                            <th style={{ padding: '8px', border: '1px solid #ddd' }}>특징</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>React 17 이하</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>ReactDOM.render()</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>레거시 방식</td>
                        </tr>
                        <tr><td style={{ padding: '8px', border: '1px solid #ddd' }}>React 18 이상</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>createRoot().render()</td>
                            <td style={{ padding: '8px', border: '1px solid #ddd' }}>동시성 렌더링 지원</td>
                        </tr>
                    </tbody>
                </table>

                <div style={{ marginTop: '10px' }}>
                    <strong>React 18 마이그레이션 예제:</strong>
                    <pre>{`
// React 17 이하
import ReactDOM from 'react-dom';
ReactDOM.render(<App />, document.getElementById('root'));

// React 18 이상
import ReactDOM from 'react-dom/client';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
          `}</pre>
                </div>
            </div >
        );
    };

    // ========== 메인 컴포넌트 ==========
    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
            <h1>React vs ReactDOM</h1>
            <p>React는 플랫폼 독립적인 코어 라이브러리이고,<br />
                ReactDOM은 웹 브라우저에 렌더링하는 브리지 역할을 합니다.</p>

            <ReactPackageInfo />
            <ReactDOMPackageInfo />
            <OtherRenderers />
            <PlatformIndependentDemo />
            <ReactDOMSpecificMethods />
            <VersionDifferences />

            {/* 아키텍처 다이어그램 */}
            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#f5f5f5',
                borderRadius: '8px',
                textAlign: 'center'
            }}>
                <h2>🏗️ React 아키텍처</h2>
                <pre style={{ textAlign: 'left', display: 'inline-block' }}>
                    {`
┌─────────────────────────────────────────┐
│            Your React Code              │
│   (Components, Hooks, State, Props)     │
└────────────────┬────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────┐
│         React Package (@react)          │
│  - Component Logic                      │
│  - Virtual DOM (Reconciler)             │
│  - Hooks, Context, Refs                 │
│  - Platform-independent                 │
└────────────────┬────────────────────────┘
                 │
        ┌────────┴────────┐
        ▼                 ▼
┌──────────────┐  ┌──────────────┐
│  ReactDOM    │  │ React Native │
│  (Web)       │  │ (Mobile)     │
├──────────────┤  ├──────────────┤
│ - DOM        │  │ - iOS Views  │
│   rendering  │  │ - Android    │
│ - Events     │  │   Views      │
│ - Portal     │  │ - Gestures   │
└──────────────┘  └──────────────┘
        ▼                 ▼
┌──────────────┐  ┌──────────────┐
│  Web Browser │  │  iOS/Android │
└──────────────┘  └──────────────┘
`}
                </pre>
            </div>

            {/* 최종 요약 */}
            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#e8f5e9',
                borderLeft: '4px solid #4caf50'
            }}>
                <strong>📌 React vs ReactDOM 핵심 차이:</strong>
                <ul style={{ marginTop: '10px' }}>
                    <li>✅ <strong>React</strong>는 코어 라이브러리 (컴포넌트, 훅, Virtual DOM)</li>
                    <li>✅ <strong>ReactDOM</strong>은 웹 렌더러 (DOM 관련 기능)</li>
                    <li>✅ 동일한 React 코드로 <strong>다양한 플랫폼</strong> 지원 가능</li>
                    <li>✅ ReactDOM 없이 React만으로는 <strong>화면에 출력 불가</strong></li>
                    <li>✅ React 18부터 <strong>createRoot API</strong> 사용 (동시성 렌더링)</li>
                </ul>

                <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#fff3e0', borderRadius: '4px' }}>
                    <strong>💡 면접 답변 포인트:</strong>
                    <p>"React는 플랫폼에 독립적인 코어 라이브러리로, 컴포넌트, 상태, 훅 등의 로직을 제공합니다.
                        실제로 브라우저에 렌더링하기 위해서는 ReactDOM이 필요하며, ReactDOM은 DOM 조작과 이벤트 처리를 담당합니다.
                        이러한 분리 덕분에 React Native, React 3D Fiber 등 다양한 플랫폼에서 React의 동일한 코어 로직을 재사용할 수 있습니다."</p>
                </div>
            </div>
        </div>
    );
};

export default ReactVsReactDOMDemo;