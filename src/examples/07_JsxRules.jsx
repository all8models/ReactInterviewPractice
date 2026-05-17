// 7_jsx_rules_demo.jsx
import React, { Fragment } from 'react';

const JsxRulesDemo = () => {
    const name = "React";
    const isActive = true;
    const items = ["사과", "바나나", "오렌지"];
    const user = { name: "김철수", age: 30 };

    // ========== 규칙 1: 단일 부모 요소 ==========
    // ❌ 잘못된 예
    // const wrongJsx = (
    //   <h1>제목</h1>
    //   <p>내용</p>
    // );

    // ✅ 올바른 예 1: div로 감싸기
    const correctJsxWithDiv = (
        <div>
            <h1>제목</h1>
            <p>내용</p>
        </div>
    );

    // ✅ 올바른 예 2: Fragment 사용 (권장)
    const correctJsxWithFragment = (
        <Fragment>
            <h1>제목</h1>
            <p>내용</p>
        </Fragment>
    );

    // ✅ 올바른 예 3: 단축 Fragment (<></>)
    const correctJsxWithShortFragment = (
        <>
            <h1>제목</h1>
            <p>내용</p>
        </>
    );

    // ========== 규칙 2: camelCase 속성 ==========
    const camelCaseAttributes = (
        <div>
            {/* HTML: class, React: className */}
            <div className="my-class">클래스 속성</div>

            {/* HTML: onclick, React: onClick */}
            <button onClick={() => alert('클릭됨')}>클릭</button>

            {/* HTML: tabindex, React: tabIndex */}
            <input tabIndex={1} placeholder="tabIndex 예제" />

            {/* HTML: readonly, React: readOnly */}
            <input readOnly value="읽기 전용" />

            {/* HTML: colspan, React: colSpan */}
            <table>
                <tbody>
                    <tr>
                        <td colSpan={2}>병합된 셀</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );

    // ========== 규칙 3: 모든 태그 닫기 ==========
    const closedTags = (
        <div>
            {/* Self-closing 태그는 반드시 /로 닫음 */}
            <img src="image.jpg" alt="이미지" />
            <input type="text" placeholder="입력하세요" />
            <br />
            <hr />

            {/* 일반 태그도 반드시 닫음 */}
            <div>내용이 있는 태그</div>
            <span>인라인 요소</span>
        </div>
    );

    // ========== 규칙 4: JavaScript 표현식 = {} ==========
    const javascriptExpressions = (
        <div>
            {/* 변수 */}
            <p>안녕하세요, {name}님!</p>

            {/* 함수 호출 */}
            <p>{new Date().toLocaleDateString()}</p>

            {/* 연산 */}
            <p>1 + 2 = {1 + 2}</p>

            {/* 조건부 (삼항) */}
            <p>상태: {isActive ? '활성화' : '비활성화'}</p>

            {/* 객체 속성 */}
            <p>이름: {user.name}, 나이: {user.age}</p>

            {/* 배열 메서드 */}
            <ul>
                {items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                ))}
            </ul>

            {/* 함수 정의 (IIFE) */}
            {(() => {
                const message = "즉시 실행 함수";
                return <p>{message}</p>;
            })()}
        </div>
    );

    // ========== 규칙 5: 주석 ==========
    const commentsExample = (
        <div>
            {/* 이것은 JSX 주석입니다 */}
            <h1>주석 예제</h1>
            {/* 
        여러 줄
        주석도
        가능합니다
      */}
            <p>{/* 주석은 표현식 안에도 가능 */}텍스트</p>
        </div>
    );

    // ========== 규칙 6: 대소문자 구분 ==========
    // 소문자: HTML 태그로 인식
    const htmlElements = (
        <div>
            <p>이것은 HTML p 태그</p>
            <span>HTML span 태그</span>
            <input type="text" />
        </div>
    );

    // 대문자: React 컴포넌트로 인식
    const CustomComponent = ({ children }) => <div className="custom">{children}</div>;

    const reactComponents = (
        <CustomComponent>
            이것은 React 컴포넌트입니다 (대문자로 시작)
        </CustomComponent>
    );

    // ========== 규칙 7: Boolean 속성 ==========
    const booleanAttributes = (
        <div>
            {/* true인 경우 */}
            <input disabled={true} />
            <input disabled />  {/* 축약형 */}

            {/* false인 경우 */}
            <input disabled={false} />

            {/* 기타 */}
            <input required />
            <input readOnly />
            <input spellCheck={false} />
        </div>
    );

    // ========== 규칙 8: 인라인 스타일 ==========
    const inlineStyles = {
        container: {
            backgroundColor: '#f5f5f5',
            padding: '20px',
            borderRadius: '8px',
            margin: '10px 0'
        },
        title: {
            color: '#333',
            fontSize: '24px',
            textAlign: 'center'
        },
        button: {
            backgroundColor: '#007bff',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
        }
    };

    const styleExample = (
        <div style={inlineStyles.container}>
            <h2 style={inlineStyles.title}>인라인 스타일 예제</h2>
            <button style={inlineStyles.button}>스타일 버튼</button>
        </div>
    );

    // ========== 규칙 9: XSS 방지 ==========
    const userInput = "<script>alert('XSS')</script>"; // 악의적인 입력
    // React는 자동으로 이스케이프 처리하여 XSS 방지
    const xssPrevention = (
        <div>
            <p>사용자 입력: {userInput}</p>
            {/* 실제로 스크립트가 실행되지 않고 문자열로 표시됨 */}

            {/* ❌ 위험: dangerouslySetInnerHTML 사용 시 주의 */}
            <div dangerouslySetInnerHTML={{ __html: "<strong>이것은 위험할 수 있음</strong>" }} />
        </div>
    );

    // ========== 종합 예제 ==========
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            <h1>JSX 규칙 종합 실습</h1>

            <div style={{ backgroundColor: '#e8f4f8', padding: '15px', margin: '10px 0' }}>
                <h2>1. 단일 부모 요소</h2>
                {correctJsxWithDiv}
                <code>&lt;&gt;...&lt;/&gt; (Fragment) 사용 권장</code>
            </div>

            <div style={{ backgroundColor: '#f0e8f8', padding: '15px', margin: '10px 0' }}>
                <h2>2. camelCase 속성</h2>
                {camelCaseAttributes}
            </div>

            <div style={{ backgroundColor: '#e8f8e8', padding: '15px', margin: '10px 0' }}>
                <h2>3. 모든 태그 닫기</h2>
                {closedTags}
            </div>

            <div style={{ backgroundColor: '#f8f0e8', padding: '15px', margin: '10px 0' }}>
                <h2>4. JavaScript 표현식</h2>
                {javascriptExpressions}
            </div>

            <div style={{ backgroundColor: '#f8e8f0', padding: '15px', margin: '10px 0' }}>
                <h2>5. 주석</h2>
                {commentsExample}
            </div>

            <div style={{ backgroundColor: '#e8f0f8', padding: '15px', margin: '10px 0' }}>
                <h2>6. 대소문자 구분</h2>
                <h3>HTML 태그 (소문자):</h3>
                {htmlElements}
                <h3>React 컴포넌트 (대문자):</h3>
                {reactComponents}
            </div>

            <div style={{ backgroundColor: '#f0f8e8', padding: '15px', margin: '10px 0' }}>
                <h2>7. Boolean 속성</h2>
                {booleanAttributes}
            </div>

            <div style={{ backgroundColor: '#fff3e0', padding: '15px', margin: '10px 0' }}>
                <h2>8. 인라인 스타일</h2>
                {styleExample}
            </div>

            <div style={{ backgroundColor: '#ffebee', padding: '15px', margin: '10px 0' }}>
                <h2>9. XSS 방지</h2>
                {xssPrevention}
            </div>

            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#fff9c4',
                borderLeft: '4px solid #fbc02d'
            }}>
                <strong>💡 핵심 정리:</strong>
                <ul style={{ marginTop: '10px' }}>
                    <li>✅ 하나의 부모 요소로 감싸기 (Fragment 활용)</li>
                    <li>✅ 속성은 camelCase 사용 (className, onClick 등)</li>
                    <li>✅ 모든 태그는 반드시 닫기 (self-closing 포함)</li>
                    <li>✅ JavaScript 표현식은 {'{ }'} 사용</li>
                    <li>✅ 주석은 {'{/* */}'} 형태</li>
                    <li>✅ 소문자는 HTML, 대문자는 컴포넌트</li>
                    <li>✅ XSS는 자동 방지 (dangerouslySetInnerHTML은 주의)</li>
                </ul>
            </div>
        </div>
    );
};

export default JsxRulesDemo;