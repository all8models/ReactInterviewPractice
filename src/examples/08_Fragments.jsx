// 8_fragments_demo.jsx
import React from 'react';

// ========== 문제 상황: 불필요한 div로 인한 UI 깨짐 ==========

// ❌ 나쁜 예: div로 감싸서 CSS Grid/Layout 깨짐
const BadTableExample = () => {
    return (
        <div> {/* 이 div가 문제를 일으킴 */}
            <tr>
                <td>데이터 1</td>
                <td>데이터 2</td>
            </tr>
        </div>
    );
};

// ✅ 좋은 예: Fragment 사용
const GoodTableExample = () => {
    return (
        <>
            <tr>
                <td>데이터 1</td>
                <td>데이터 2</td>
            </tr>
        </>
    );
};

// ========== 실제 테이블 예제 ==========
const TableWithFragments = () => {
    const data = [
        { id: 1, name: '김철수', age: 30, city: '서울' },
        { id: 2, name: '이영희', age: 25, city: '부산' },
        { id: 3, name: '박민수', age: 28, city: '대구' }
    ];

    return (
        <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>이름</th>
                    <th>나이</th>
                    <th>도시</th>
                </tr>
            </thead>
            <tbody>
                {data.map(item => (
                    <React.Fragment key={item.id}> {/* key가 필요할 때는 전체 문법 사용 */}
                        <tr>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.age}</td>
                            <td>{item.city}</td>
                        </tr>
                    </React.Fragment>
                ))}
            </tbody>
        </table>
    );
};

// ========== CSS Grid 레이아웃 예제 ==========
const GridLayoutWithFragments = () => {
    const items = [1, 2, 3, 4, 5, 6];

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px'
        }}>
            {items.map(item => (
                <React.Fragment key={item}>
                    {/* 불필요한 div 없이 직접 Grid 아이템으로 배치 */}
                    <div style={{
                        backgroundColor: '#e0e0e0',
                        padding: '20px',
                        textAlign: 'center'
                    }}>
                        아이템 {item}
                    </div>
                </React.Fragment>
            ))}
        </div>
    );
};

// ========== Definition List 예제 ==========
const DefinitionListWithFragments = () => {
    const terms = [
        { term: 'React', definition: 'UI 라이브러리' },
        { term: 'JSX', definition: 'JavaScript 확장 문법' },
        { term: 'Virtual DOM', definition: '가상 DOM 트리' }
    ];

    return (
        <dl>
            {terms.map(item => (
                <React.Fragment key={item.term}>
                    <dt style={{ fontWeight: 'bold' }}>{item.term}</dt>
                    <dd style={{ marginLeft: '20px', marginBottom: '10px' }}>
                        {item.definition}
                    </dd>
                </React.Fragment>
            ))}
        </dl>
    );
};

// ========== 여러 컴포넌트 그룹 반환 ==========
const MultipleComponentsGroup = () => {
    // Fragment 없이 여러 요소를 반환하려고 하면 에러
    // return (
    //   <ComponentA />
    //   <ComponentB />
    // );

    // ✅ Fragment로 감싸기
    return (
        <>
            <ComponentA />
            <ComponentB />
        </>
    );
};

const ComponentA = () => <div style={{ margin: '10px', padding: '10px', backgroundColor: '#ffcdd2' }}>컴포넌트 A</div>;
const ComponentB = () => <div style={{ margin: '10px', padding: '10px', backgroundColor: '#c8e6c9' }}>컴포넌트 B</div>;

// ========== 복잡한 레이아웃 예제 ==========
const ComplexLayout = () => {
    const [showExtra, setShowExtra] = React.useState(false);

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <button onClick={() => setShowExtra(!showExtra)}>
                추가 정보 토글
            </button>

            {/* 조건부 렌더링에서 Fragment 활용 */}
            {showExtra && (
                <>
                    <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#fff3e0' }}>
                        <h4>추가 정보</h4>
                        <p>이것은 조건부로 표시되는 추가 정보입니다.</p>
                    </div>
                    <div style={{ padding: '10px', backgroundColor: '#e8eaf6' }}>
                        <p>또 다른 섹션</p>
                    </div>
                </>
            )}

            {/* 리스트 렌더링에서 Fragment 활용 */}
            <div style={{ marginTop: '20px' }}>
                <h3>사용자 목록</h3>
                {[
                    { id: 1, name: 'Alice', role: 'Admin' },
                    { id: 2, name: 'Bob', role: 'User' },
                    { id: 3, name: 'Charlie', role: 'User' }
                ].map(user => (
                    <React.Fragment key={user.id}>
                        <div style={{ fontWeight: 'bold' }}>{user.name}</div>
                        <div style={{ fontSize: '0.9em', color: '#666', marginBottom: '10px' }}>
                            역할: {user.role}
                        </div>
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

// ========== 성능 비교 (불필요한 div가 없음) ==========
const PerformanceComparison = () => {
    return (
        <div>
            <h3>DOM 노드 수 비교</h3>

            <div style={{ display: 'flex', gap: '20px' }}>
                {/* 불필요한 div 사용 */}
                <div style={{ flex: 1 }}>
                    <h4>❌ div로 감싼 경우</h4>
                    <div id="bad-example">
                        <div>아이템 1</div>
                        <div>아이템 2</div>
                        <div>아이템 3</div>
                    </div>
                    <small>DOM 노드: 불필요한 래퍼 div 포함</small>
                </div>

                {/* Fragment 사용 */}
                <div style={{ flex: 1 }}>
                    <h4>✅ Fragment 사용</h4>
                    <>
                        <div>아이템 1</div>
                        <div>아이템 2</div>
                        <div>아이템 3</div>
                    </>
                    <small>DOM 노드: 래퍼 div 없음</small>
                </div>
            </div>
        </div>
    );
};

// ========== 메인 데모 ==========
const FragmentsDemo = () => {
    return (
        <div style={{ padding: '20px' }}>
            <h1>React Fragment 완벽 가이드</h1>

            <div style={{ backgroundColor: '#e8f4f8', padding: '15px', marginBottom: '20px' }}>
                <h2>📊 Table에서 Fragment 사용 (필수!)</h2>
                <TableWithFragments />
                <small>※ table 행을 감쌀 때 불필요한 div를 사용하면 HTML이 깨집니다</small>
            </div>

            <div style={{ backgroundColor: '#f0e8f8', padding: '15px', marginBottom: '20px' }}>
                <h2>🎨 CSS Grid 레이아웃에서 Fragment 사용</h2>
                <GridLayoutWithFragments />
                <small>※ div로 감싸면 Grid 레이아웃이 깨질 수 있습니다</small>
            </div>

            <div style={{ backgroundColor: '#e8f8e8', padding: '15px', marginBottom: '20px' }}>
                <h2>📖 Definition List에서 Fragment 사용</h2>
                <DefinitionListWithFragments />
                <small>※ dt/dd 쌍을 그룹화할 때 유용</small>
            </div>

            <div style={{ backgroundColor: '#f8f0e8', padding: '15px', marginBottom: '20px' }}>
                <h2>🔧 여러 컴포넌트 그룹화</h2>
                <MultipleComponentsGroup />
                <small>※ 여러 컴포넌트를 하나의 그룹으로 반환할 때 사용</small>
            </div>

            <div style={{ backgroundColor: '#f8e8f0', padding: '15px', marginBottom: '20px' }}>
                <h2>🔄 조건부 및 리스트 렌더링</h2>
                <ComplexLayout />
            </div>

            <div style={{ backgroundColor: '#fff3e0', padding: '15px', marginBottom: '20px' }}>
                <h2>⚡ 성능 비교</h2>
                <PerformanceComparison />
                <small>※ Fragment는 DOM 트리에 불필요한 노드를 추가하지 않아 성능과 스타일링에 유리</small>
            </div>

            <div style={{
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#ffebee',
                borderLeft: '4px solid #f44336'
            }}>
                <strong>📌 Fragment 사용해야 하는 상황:</strong>
                <ul>
                    <li>✅ 테이블의 &lt;tr&gt;, &lt;td&gt;를 그룹화할 때</li>
                    <li>✅ CSS Grid/Flexbox 레이아웃이 div로 인해 깨질 때</li>
                    <li>✅ 불필요한 DOM 노드를 줄이고 싶을 때</li>
                    <li>✅ 여러 컴포넌트를 한 번에 반환하고 싶을 때</li>
                    <li>✅ key가 필요한 경우 &lt;React.Fragment key={"{"}...{"}"}&gt; 사용</li>
                </ul>
                <strong>⚠️ 주의:</strong> 축약형 &lt;&gt;&lt;/&gt;는 key 속성을 지원하지 않습니다
            </div>
        </div>
    );
};

export default FragmentsDemo;