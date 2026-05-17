// 2_virtual_dom_demo.jsx
import React, { useState, useRef, useEffect } from 'react';

const VirtualDomDemo = () => {
    const [items, setItems] = useState([1, 2, 3]);
    const [updateCount, setUpdateCount] = useState(0);
    const actualDomCountRef = useRef(0);

    // 실제 DOM 조작 카운터 (데모용 - 실제로는 이렇게 하면 안 됨)
    useEffect(() => {
        // DOM 변경 감지를 위한 Observer (교육 목적)
        const observer = new MutationObserver(() => {
            actualDomCountRef.current++;
            console.log(`실제 DOM 조작 횟수: ${actualDomCountRef.current}`);
        });

        observer.observe(document.getElementById('demo-list'), {
            childList: true,
            subtree: true
        });

        return () => observer.disconnect();
    }, []);

    const addItemBatch = () => {
        // React는 여러 상태 변경을 배치 처리하여 DOM 조작 최소화
        setItems(prev => [...prev, prev.length + 1]);
        setItems(prev => [...prev, prev.length + 1]);
        setItems(prev => [...prev, prev.length + 1]);
        setUpdateCount(prev => prev + 1);
    };

    const addItemSlow = () => {
        // 실제로는 이렇게 하면 안 되는 예제
        const list = document.getElementById('demo-list');
        const newItem = document.createElement('li');
        newItem.textContent = `직접 추가한 항목 ${list.children.length + 1}`;
        list.appendChild(newItem);
        actualDomCountRef.current++;
        console.log(`직접 DOM 조작 후 횟수: ${actualDomCountRef.current}`);
    };

    return (
        <div>
            <h2>Virtual DOM 최적화 데모</h2>
            <p>React는 여러 상태 변경을 배치 처리하여 DOM 조작 횟수를 최소화합니다</p>

            <button onClick={addItemBatch}>
                React 방식 (배치 처리) - 항목 3개 추가
            </button>

            <button onClick={addItemSlow} style={{ marginLeft: '10px' }}>
                직접 DOM 조작 (비효율적)
            </button>

            <div style={{ marginTop: '20px' }}>
                <h3>항목 목록:</h3>
                <ul id="demo-list">
                    {items.map(item => (
                        <li key={item}>항목 {item}</li>
                    ))}
                </ul>
            </div>

            <div style={{
                marginTop: '20px',
                padding: '10px',
                backgroundColor: '#f0f0f0',
                borderRadius: '4px'
            }}>
                <strong>💡 설명:</strong>
                <p>React는 3번의 setItems 호출을 하나의 배치로 묶어서
                    단 한 번의 실제 DOM 업데이트만 수행합니다.</p>
                <p>콘솔(F12)에서 실제 DOM 조작 횟수를 확인해보세요!</p>
            </div>
        </div>
    );
};

export default VirtualDomDemo;
