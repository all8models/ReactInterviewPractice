import React, { useState } from 'react';
import './ExampleTemplate.css'; // 공통 스타일

const ReactBasics = () => {
    const [message, setMessage] = useState('');

    return (
        <div className="example-container">
            <div className="example-header">
                <h2>React란? 주요 특징</h2>
                <div className="example-badge">질문 1</div>
            </div>

            <div className="example-description">
                <p>React는 Facebook(Meta)이 만든 UI 라이브러리로, <strong>컴포넌트 기반</strong> 아키텍처, <strong>Virtual DOM</strong>, <strong>단방향 데이터 흐름</strong>이 특징입니다.</p>
            </div>

            <div className="example-demo">
                <h3>🎯 실습: 컴포넌트 기반 UI</h3>

                {/* 여기에 실습 코드 작성 */}
                <button onClick={() => setMessage('React로 만든 앱입니다!')}>
                    클릭하세요
                </button>
                {message && <p className="demo-result">{message}</p>}
            </div>

            <div className="example-code">
                <h3>📝 코드 설명</h3>
                <pre>
                    <code>{`
// React 컴포넌트 예제
const App = () => {
  const [message, setMessage] = useState('');
  
  return (
    <div>
      <button onClick={() => setMessage('Hello React!')}>
        클릭
      </button>
      {message && <p>{message}</p>}
    </div>
  );
};
          `}</code>
                </pre>
            </div>

            <div className="example-tip">
                <strong>💡 면접 팁:</strong>
                "React는 선언형 프로그래밍을 사용하며, Virtual DOM을 통해 실제 DOM 조작을 최소화합니다.
                컴포넌트 기반 아키텍처로 재사용성과 유지보수성이 뛰어납니다."
            </div>
        </div>
    );
};

export default ReactBasics;