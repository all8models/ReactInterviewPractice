import React, { useState } from 'react';
//import './App.css';

const DataStructureDemo = () => {
    const [activeStructure, setActiveStructure] = useState('array');

    return (
        <div className="app">
            <h1>📚 자료구조 시각화 도구</h1>
            <p className="subtitle">Every Data Structure Simply Explained</p>

            <div className="nav-buttons">
                {structures.map(s => (
                    <button
                        key={s.id}
                        className={activeStructure === s.id ? 'active' : ''}
                        onClick={() => setActiveStructure(s.id)}
                    >
                        {s.name}
                    </button>
                ))}
            </div>

            <div className="visualization-container">
                {activeStructure === 'array' && <ArrayVisualization />}
                {activeStructure === 'linkedlist' && <LinkedListVisualization />}
                {activeStructure === 'stack' && <StackVisualization />}
                {activeStructure === 'queue' && <QueueVisualization />}
                {activeStructure === 'deque' && <DequeVisualization />}
                {activeStructure === 'hashmap' && <HashMapVisualization />}
                {activeStructure === 'hashset' && <HashSetVisualization />}
                {activeStructure === 'tree' && <TreeVisualization />}
                {activeStructure === 'bst' && <BSTVisualization />}
                {activeStructure === 'heap' && <HeapVisualization />}
                {activeStructure === 'graph' && <GraphVisualization />}
                {activeStructure === 'trie' && <TrieVisualization />}
                {activeStructure === 'disjointset' && <DisjointSetVisualization />}
                {activeStructure === 'bloomfilter' && <BloomFilterVisualization />}
                {activeStructure === 'lrucache' && <LRUCacheVisualization />}
            </div>
        </div>
    );
};

// 자료구조 목록
const structures = [
    { id: 'array', name: '📦 Array' },
    { id: 'linkedlist', name: '🔗 Linked List' },
    { id: 'stack', name: '📚 Stack' },
    { id: 'queue', name: '🚶 Queue' },
    { id: 'deque', name: '🚂 Deque' },
    { id: 'hashmap', name: '🗺️ Hash Map' },
    { id: 'hashset', name: '🎫 Hash Set' },
    { id: 'tree', name: '🌳 Tree' },
    { id: 'bst', name: '🔍 BST' },
    { id: 'heap', name: '⛑️ Heap' },
    { id: 'graph', name: '🕸️ Graph' },
    { id: 'trie', name: '🔤 Trie' },
    { id: 'disjointset', name: '🔗 Union-Find' },
    { id: 'bloomfilter', name: '🌸 Bloom Filter' },
    { id: 'lrucache', name: '⚡ LRU Cache' }
];

// 1. Array Visualization
const ArrayVisualization = () => {
    const [array, setArray] = useState([10, 20, 30, 40, 50]);
    const [newValue, setNewValue] = useState('');
    const [index, setIndex] = useState('');

    const accessElement = () => {
        const idx = parseInt(index);
        if (!isNaN(idx) && idx >= 0 && idx < array.length) {
            alert(`arr[${idx}] = ${array[idx]} (O(1) 시간!)`);
        } else {
            alert('유효한 인덱스를 입력하세요');
        }
    };

    const updateElement = () => {
        const idx = parseInt(index);
        const val = parseInt(newValue);
        if (!isNaN(idx) && !isNaN(val) && idx >= 0 && idx < array.length) {
            const newArray = [...array];
            newArray[idx] = val;
            setArray(newArray);
            setNewValue('');
            setIndex('');
        }
    };

    return (
        <div className="structure-container">
            <h2>📦 Array (배열)</h2>
            <p className="description">
                고정 크기의 순서 있는 컬렉션. 인덱스로 즉시 접근 가능 <strong>O(1)</strong>
            </p>

            <div className="array-container">
                {array.map((item, idx) => (
                    <div key={idx} className="array-cell">
                        <div className="array-value">{item}</div>
                        <div className="array-index">{idx}</div>
                    </div>
                ))}
            </div>

            <div className="controls">
                <input
                    type="number"
                    placeholder="인덱스"
                    value={index}
                    onChange={(e) => setIndex(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="값"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                />
                <button onClick={accessElement}>🔍 접근 (O(1))</button>
                <button onClick={updateElement}>✏️ 수정</button>
            </div>

            <div className="info">
                <span className="badge good">✅ 읽기: O(1)</span>
                <span className="badge warn">⚠️ 삽입/삭제: O(n)</span>
            </div>
        </div>
    );
};

// 2. Linked List Visualization
const LinkedListVisualization = () => {
    const [list, setList] = useState([
        { id: 1, value: 10, next: 2 },
        { id: 2, value: 20, next: 3 },
        { id: 3, value: 30, next: null }
    ]);
    const [newValue, setNewValue] = useState('');

    const addToFront = () => {
        const val = parseInt(newValue);
        if (isNaN(val)) return;

        const newId = list.length + 1;
        const newList = [{ id: newId, value: val, next: list[0]?.id || null }, ...list];
        setList(newList);
        setNewValue('');
    };

    const removeFromFront = () => {
        if (list.length === 0) return;
        setList(list.slice(1));
    };

    const findValue = () => {
        const val = parseInt(newValue);
        if (isNaN(val)) return;

        let steps = 0;
        let found = false;
        for (let node of list) {
            steps++;
            if (node.value === val) {
                found = true;
                break;
            }
        }
        alert(`${found ? '찾음' : '못 찾음'} (${steps} 단계)`);
    };

    return (
        <div className="structure-container">
            <h2>🔗 Linked List (연결 리스트)</h2>
            <p className="description">
                노드들이 포인터로 연결됨. 삽입/삭제 빠름 <strong>O(1)</strong>, 탐색 느림 <strong>O(n)</strong>
            </p>

            <div className="linkedlist-container">
                {list.map((node, idx) => (
                    <React.Fragment key={node.id}>
                        <div className="node">
                            <div className="node-value">{node.value}</div>
                            <div className="node-pointer">→</div>
                        </div>
                        {idx < list.length - 1 && <span className="arrow">→</span>}
                    </React.Fragment>
                ))}
                <div className="null-node">null</div>
            </div>

            <div className="controls">
                <input
                    type="number"
                    placeholder="값"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                />
                <button onClick={addToFront}>➕ 앞에 추가 (O(1))</button>
                <button onClick={removeFromFront}>❌ 앞에서 삭제 (O(1))</button>
                <button onClick={findValue}>🔍 값 찾기 (O(n))</button>
            </div>

            <div className="info">
                <span className="badge good">✅ 삽입/삭제: O(1)</span>
                <span className="badge warn">⚠️ 탐색: O(n)</span>
            </div>
        </div>
    );
};

// 3. Stack Visualization
const StackVisualization = () => {
    const [stack, setStack] = useState([30, 20, 10]);

    const push = () => {
        const newValue = Math.floor(Math.random() * 100);
        setStack([newValue, ...stack]);
    };

    const pop = () => {
        if (stack.length === 0) return;
        const popped = stack[0];
        setStack(stack.slice(1));
        alert(`Pop: ${popped}`);
    };

    const peek = () => {
        if (stack.length === 0) return;
        alert(`Top: ${stack[0]}`);
    };

    return (
        <div className="structure-container">
            <h2>📚 Stack (스택)</h2>
            <p className="description">
                LIFO (Last In, First Out) - 마지막에 넣은 것이 먼저 나옴
            </p>

            <div className="stack-container">
                <div className="stack-top">▼ TOP ▼</div>
                {stack.map((item, idx) => (
                    <div key={idx} className="stack-item">{item}</div>
                ))}
                <div className="stack-bottom">▼ BOTTOM ▼</div>
            </div>

            <div className="controls">
                <button onClick={push}>➕ Push (O(1))</button>
                <button onClick={pop}>❌ Pop (O(1))</button>
                <button onClick={peek}>👁️ Peek</button>
            </div>

            <div className="info">
                <span className="badge good">✅ Push/Pop: O(1)</span>
                <p className="example">💡 예: 브라우저 뒤로가기, 실행 취소(Ctrl+Z)</p>
            </div>
        </div>
    );
};

// 4. Queue Visualization
const QueueVisualization = () => {
    const [queue, setQueue] = useState([10, 20, 30]);

    const enqueue = () => {
        const newValue = Math.floor(Math.random() * 100);
        setQueue([...queue, newValue]);
    };

    const dequeue = () => {
        if (queue.length === 0) return;
        const dequeued = queue[0];
        setQueue(queue.slice(1));
        alert(`Dequeue: ${dequeued}`);
    };

    return (
        <div className="structure-container">
            <h2>🚶 Queue (큐)</h2>
            <p className="description">
                FIFO (First In, First Out) - 먼저 온 것이 먼저 나감
            </p>

            <div className="queue-container">
                <div className="queue-front">◀ FRONT</div>
                {queue.map((item, idx) => (
                    <div key={idx} className="queue-item">{item}</div>
                ))}
                <div className="queue-back">BACK ▶</div>
            </div>

            <div className="controls">
                <button onClick={enqueue}>➕ Enqueue (뒤에 추가)</button>
                <button onClick={dequeue}>❌ Dequeue (앞에서 제거)</button>
            </div>

            <div className="info">
                <span className="badge good">✅ Enqueue/Dequeue: O(1)</span>
                <p className="example">💡 예: 프린터 대기열, 콜센터 대기</p>
            </div>
        </div>
    );
};

// 5. Deque Visualization
const DequeVisualization = () => {
    const [deque, setDeque] = useState([20, 30, 40]);

    const addFront = () => {
        const newValue = Math.floor(Math.random() * 100);
        setDeque([newValue, ...deque]);
    };

    const addBack = () => {
        const newValue = Math.floor(Math.random() * 100);
        setDeque([...deque, newValue]);
    };

    const removeFront = () => {
        if (deque.length === 0) return;
        const removed = deque[0];
        setDeque(deque.slice(1));
        alert(`Removed from front: ${removed}`);
    };

    const removeBack = () => {
        if (deque.length === 0) return;
        const removed = deque[deque.length - 1];
        setDeque(deque.slice(0, -1));
        alert(`Removed from back: ${removed}`);
    };

    return (
        <div className="structure-container">
            <h2>🚂 Deque (데크 - 이중 ended 큐)</h2>
            <p className="description">
                양쪽 끝에서 삽입/삭제 가능 | Stack + Queue의 기능을 모두 가짐
            </p>

            <div className="deque-container">
                <button className="deque-btn" onClick={removeFront}>← 제거</button>
                <div className="deque-items">
                    {deque.map((item, idx) => (
                        <div key={idx} className="deque-item">{item}</div>
                    ))}
                </div>
                <button className="deque-btn" onClick={removeBack}>제거 →</button>
                <button className="deque-btn add" onClick={addFront}>← 추가</button>
                <button className="deque-btn add" onClick={addBack}>추가 →</button>
            </div>

            <div className="info">
                <span className="badge good">✅ 양쪽 끝 연산: O(1)</span>
                <p className="example">💡 예: 브라우저 앞/뒤 이동, Undo/Redo</p>
            </div>
        </div>
    );
};

// 6. HashMap Visualization
const HashMapVisualization = () => {
    const [map, setMap] = useState({
        'Alice': '010-1234-5678',
        'Bob': '010-2345-6789',
        'Charlie': '010-3456-7890'
    });
    const [key, setKey] = useState('');
    const [value, setValue] = useState('');

    const put = () => {
        if (key && value) {
            setMap({ ...map, [key]: value });
            setKey('');
            setValue('');
            alert(`"${key}" → 해시 함수로 슬롯 결정 → 저장 완료! (O(1))`);
        }
    };

    const get = () => {
        if (key) {
            const val = map[key];
            if (val) {
                alert(`🔑 "${key}"의 값: ${val}\n⚡ 해시 함수로 직접 찾음! O(1)`);
            } else {
                alert(`"${key}"를 찾을 수 없습니다`);
            }
        }
    };

    const remove = () => {
        if (key && map[key]) {
            const newMap = { ...map };
            delete newMap[key];
            setMap(newMap);
            alert(`"${key}" 삭제됨`);
            setKey('');
        }
    };

    return (
        <div className="structure-container">
            <h2>🗺️ Hash Map (해시 맵)</h2>
            <p className="description">
                Key-Value 쌍 저장 | 해시 함수로 즉시 접근 <strong>O(1)</strong>
            </p>

            <div className="hashmap-container">
                <h4>저장된 데이터:</h4>
                {Object.entries(map).map(([k, v]) => (
                    <div key={k} className="hashmap-entry">
                        <span className="hashmap-key">🔑 {k}</span>
                        <span> → </span>
                        <span className="hashmap-value">📞 {v}</span>
                    </div>
                ))}
            </div>

            <div className="controls">
                <input
                    type="text"
                    placeholder="Key (예: 이름)"
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Value (예: 전화번호)"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
                <button onClick={put}>💾 저장 (O(1))</button>
                <button onClick={get}>🔍 조회 (O(1))</button>
                <button onClick={remove}>🗑️ 삭제</button>
            </div>

            <div className="info">
                <span className="badge good">✅ 조회/저장: O(1) 평균</span>
                <p className="example">💡 예: Python 딕셔너리, JS 객체, 전화번호부</p>
            </div>
        </div>
    );
};

// 7. HashSet Visualization
const HashSetVisualization = () => {
    const [set, setSet] = useState(new Set(['apple', 'banana', 'cherry']));
    const [value, setValue] = useState('');

    const add = () => {
        if (value && !set.has(value)) {
            setSet(new Set([...set, value]));
            setValue('');
            alert(`"${value}" 추가됨 (중복 없음!)`);
        } else if (set.has(value)) {
            alert(`"${value}"는 이미 존재합니다!`);
        }
    };

    const check = () => {
        if (value) {
            const exists = set.has(value);
            alert(`"${value}"${exists ? ' 존재함 ✓' : ' 존재하지 않음 ✗'}\n⚡ O(1) 시간!`);
        }
    };

    const remove = () => {
        if (value && set.has(value)) {
            const newSet = new Set(set);
            newSet.delete(value);
            setSet(newSet);
            setValue('');
            alert(`"${value}" 삭제됨`);
        }
    };

    return (
        <div className="structure-container">
            <h2>🎫 Hash Set (해시 셋)</h2>
            <p className="description">
                중복 없는 값들의 집합 | 존재 여부 확인 <strong>O(1)</strong>
            </p>

            <div className="hashset-container">
                <h4>저장된 값들 (모두 유일):</h4>
                <div className="hashset-items">
                    {[...set].map((item, idx) => (
                        <div key={idx} className="hashset-item">{item}</div>
                    ))}
                </div>
            </div>

            <div className="controls">
                <input
                    type="text"
                    placeholder="값"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
                <button onClick={add}>➕ 추가 (중복 X)</button>
                <button onClick={check}>🔍 존재 여부 확인 (O(1))</button>
                <button onClick={remove}>❌ 삭제</button>
            </div>

            <div className="info">
                <span className="badge good">✅ 멤버십 확인: O(1)</span>
                <p className="example">💡 예: 나이트클럽 게스트리스트, 중복 제거, 사용자명 확인</p>
            </div>
        </div>
    );
};

// 8. Tree Visualization
const TreeVisualization = () => {
    const [expanded, setExpanded] = useState({});

    const treeData = {
        name: '📁 Root',
        children: [
            {
                name: '📁 Documents', children: [
                    { name: '📄 resume.pdf', children: [] },
                    { name: '📄 notes.txt', children: [] }
                ]
            },
            {
                name: '📁 Pictures', children: [
                    { name: '📸 vacation.jpg', children: [] },
                    { name: '📸 family.png', children: [] }
                ]
            },
            {
                name: '📁 Downloads', children: [
                    { name: '💿 setup.exe', children: [] }
                ]
            }
        ]
    };

    const TreeNode = ({ node, path }) => {
        const isExpanded = expanded[path];
        const hasChildren = node.children && node.children.length > 0;

        return (
            <div className="tree-node">
                <div
                    className="tree-node-label"
                    onClick={() => hasChildren && setExpanded({ ...expanded, [path]: !isExpanded })}
                >
                    {hasChildren && (isExpanded ? '▼' : '▶')}
                    <span className="node-icon">{node.name.split(' ')[0]}</span>
                    <span>{node.name}</span>
                </div>
                {isExpanded && hasChildren && (
                    <div className="tree-children">
                        {node.children.map((child, idx) => (
                            <TreeNode key={idx} node={child} path={`${path}-${idx}`} />
                        ))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="structure-container">
            <h2>🌳 Tree (트리)</h2>
            <p className="description">
                계층적 자료구조 | 루트 → 노드 → 리프 (자식 없는 노드)
            </p>

            <div className="tree-container">
                <TreeNode node={treeData} path="root" />
            </div>

            <div className="info">
                <span className="badge info">📊 계층 구조</span>
                <p className="example">💡 예: 파일 시스템, HTML DOM, 댓글 스레드</p>
            </div>
        </div>
    );
};

// 9. Binary Search Tree Visualization
const BSTVisualization = () => {
    const [root, setRoot] = useState(null);
    const [value, setValue] = useState('');

    class TreeNode {
        constructor(val) {
            this.value = val;
            this.left = null;
            this.right = null;
        }
    }

    const insert = (node, val) => {
        if (!node) return new TreeNode(val);
        if (val < node.value) node.left = insert(node.left, val);
        else if (val > node.value) node.right = insert(node.right, val);
        return node;
    };

    const search = (node, val, steps = 0) => {
        if (!node) return { found: false, steps };
        steps++;
        if (val === node.value) return { found: true, steps };
        if (val < node.value) return search(node.left, val, steps);
        return search(node.right, val, steps);
    };

    const handleInsert = () => {
        const val = parseInt(value);
        if (isNaN(val)) return;
        setRoot(prev => insert(prev, val));
        setValue('');
    };

    const handleSearch = () => {
        const val = parseInt(value);
        if (isNaN(val)) return;
        const result = search(root, val);
        alert(`${result.found ? '✅ 찾음!' : '❌ 못 찾음'} (${result.steps} 단계)`);
    };

    const renderTree = (node, x = 400, y = 50, level = 0, direction = '') => {
        if (!node) return null;

        const offset = 150 / (level + 1);

        return (
            <g key={node.value}>
                {node.left && (
                    <line x1={x} y1={y} x2={x - offset} y2={y + 60} stroke="#333" strokeWidth="2" />
                )}
                {node.right && (
                    <line x1={x} y1={y} x2={x + offset} y2={y + 60} stroke="#333" strokeWidth="2" />
                )}
                <circle cx={x} cy={y} r="22" fill="#4CAF50" stroke="#333" strokeWidth="2" />
                <text x={x} y={y + 5} textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">
                    {node.value}
                </text>
                {node.left && renderTree(node.left, x - offset, y + 60, level + 1, 'left')}
                {node.right && renderTree(node.right, x + offset, y + 60, level + 1, 'right')}
            </g>
        );
    };

    return (
        <div className="structure-container">
            <h2>🔍 Binary Search Tree (이진 탐색 트리)</h2>
            <p className="description">
                왼쪽 &lt; 부모 &lt; 오른쪽 규칙 | 탐색 <strong>O(log n)</strong>
            </p>

            <div className="bst-container">
                <svg width="800" height="400" viewBox="0 0 800 400">
                    {renderTree(root)}
                </svg>
                {!root && <div className="empty-message">트리가 비어있습니다. 값을 추가하세요!</div>}
            </div>

            <div className="controls">
                <input
                    type="number"
                    placeholder="값 (1-100)"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
                <button onClick={handleInsert}>🌱 삽입 (log n)</button>
                <button onClick={handleSearch}>🔍 탐색 (log n)</button>
            </div>

            <div className="info">
                <span className="badge good">✅ 평균 탐색: O(log n)</span>
                <span className="badge warn">⚠️ 최악: O(n) (편향된 트리)</span>
            </div>
        </div>
    );
};

// 10. Heap Visualization (Priority Queue)
const HeapVisualization = () => {
    const [heap, setHeap] = useState([50, 30, 40, 10, 20, 35]);

    const getParentIndex = (i) => Math.floor((i - 1) / 2);

    const insert = (value) => {
        const newHeap = [...heap, value];
        let i = newHeap.length - 1;
        while (i > 0 && newHeap[i] > newHeap[getParentIndex(i)]) {
            [newHeap[i], newHeap[getParentIndex(i)]] = [newHeap[getParentIndex(i)], newHeap[i]];
            i = getParentIndex(i);
        }
        setHeap(newHeap);
    };

    const extractMax = () => {
        if (heap.length === 0) return;
        const max = heap[0];
        const newHeap = [heap[heap.length - 1], ...heap.slice(1, -1)];
        let i = 0;
        while (true) {
            let left = 2 * i + 1;
            let right = 2 * i + 2;
            let largest = i;
            if (left < newHeap.length && newHeap[left] > newHeap[largest]) largest = left;
            if (right < newHeap.length && newHeap[right] > newHeap[largest]) largest = right;
            if (largest === i) break;
            [newHeap[i], newHeap[largest]] = [newHeap[largest], newHeap[i]];
            i = largest;
        }
        setHeap(newHeap);
        alert(`최대값 ${max} 추출! (O(log n))`);
    };

    const addRandom = () => {
        const random = Math.floor(Math.random() * 100) + 1;
        insert(random);
        alert(`${random} 추가됨 - 힙 재정렬 중...`);
    };

    return (
        <div className="structure-container">
            <h2>⛑️ Heap (힙 - 우선순위 큐)</h2>
            <p className="description">
                최대값(또는 최소값)이 항상 루트에 위치 | 삽입/추출 <strong>O(log n)</strong>
            </p>

            <div className="heap-container">
                <div className="heap-tree">
                    {heap.length > 0 && (
                        <div className="heap-root">
                            <div className="heap-node root-node">{heap[0]}</div>
                            <div className="heap-children">
                                {heap[1] && <div className="heap-node">{heap[1]}</div>}
                                {heap[2] && <div className="heap-node">{heap[2]}</div>}
                            </div>
                            {(heap[3] || heap[4] || heap[5] || heap[6]) && (
                                <div className="heap-grandchildren">
                                    {heap[3] && <div className="heap-node small">{heap[3]}</div>}
                                    {heap[4] && <div className="heap-node small">{heap[4]}</div>}
                                    {heap[5] && <div className="heap-node small">{heap[5]}</div>}
                                    {heap[6] && <div className="heap-node small">{heap[6]}</div>}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div className="controls">
                <button onClick={addRandom}>➕ 새 작업 추가 (O(log n))</button>
                <button onClick={extractMax}>⭐ 가장 중요 작업 실행 (O(log n))</button>
            </div>

            <div className="info">
                <span className="badge good">✅ 최대/최소 접근: O(1)</span>
                <span className="badge info">📊 삽입/추출: O(log n)</span>
                <p className="example">💡 예: 응급실 환자 분류, CPU 스케줄링, 다익스트라 알고리즘</p>
            </div>
        </div>
    );
};

// 11. Graph Visualization
const GraphVisualization = () => {
    const [graph, setGraph] = useState({
        'A': ['B', 'C'],
        'B': ['A', 'D', 'E'],
        'C': ['A', 'F'],
        'D': ['B'],
        'E': ['B', 'F'],
        'F': ['C', 'E']
    });
    const [startNode, setStartNode] = useState('');
    const [targetNode, setTargetNode] = useState('');

    const bfs = (start, target) => {
        if (!graph[start]) return null;

        const queue = [[start]];
        const visited = new Set([start]);

        while (queue.length > 0) {
            const path = queue.shift();
            const node = path[path.length - 1];

            if (node === target) return path;

            for (const neighbor of graph[node]) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push([...path, neighbor]);
                }
            }
        }
        return null;
    };

    const findPath = () => {
        if (!startNode || !targetNode) return;
        const path = bfs(startNode, targetNode);
        if (path) {
            alert(`🔗 최단 경로: ${path.join(' → ')}\n📊 BFS 탐색 완료!`);
        } else {
            alert(`❌ ${startNode}에서 ${targetNode}로 가는 경로가 없습니다`);
        }
    };

    return (
        <div className="structure-container">
            <h2>🕸️ Graph (그래프)</h2>
            <p className="description">
                노드(Node, 정점) + 엣지(Edge, 간선) | 복잡한 관계 표현
            </p>

            <div className="graph-container">
                <svg width="500" height="350" viewBox="0 0 500 350">
                    {/* 엣지 그리기 */}
                    <line x1="100" y1="150" x2="200" y2="80" stroke="#666" strokeWidth="2" />
                    <line x1="100" y1="150" x2="150" y2="250" stroke="#666" strokeWidth="2" />
                    <line x1="200" y1="80" x2="300" y2="50" stroke="#666" strokeWidth="2" />
                    <line x1="200" y1="80" x2="250" y2="180" stroke="#666" strokeWidth="2" />
                    <line x1="150" y1="250" x2="250" y2="180" stroke="#666" strokeWidth="2" />
                    <line x1="150" y1="250" x2="100" y2="320" stroke="#666" strokeWidth="2" />
                    <line x1="300" y1="50" x2="400" y2="100" stroke="#666" strokeWidth="2" />
                    <line x1="250" y1="180" x2="400" y2="100" stroke="#666" strokeWidth="2" />

                    {/* 노드 그리기 */}
                    <circle cx="100" cy="150" r="30" fill="#2196F3" />
                    <text x="100" y="155" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">A</text>

                    <circle cx="200" cy="80" r="30" fill="#4CAF50" />
                    <text x="200" y="85" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">B</text>

                    <circle cx="150" cy="250" r="30" fill="#FF9800" />
                    <text x="150" y="255" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">C</text>

                    <circle cx="300" cy="50" r="30" fill="#9C27B0" />
                    <text x="300" y="55" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">D</text>

                    <circle cx="250" cy="180" r="30" fill="#E91E63" />
                    <text x="250" y="185" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">E</text>

                    <circle cx="100" cy="320" r="30" fill="#00BCD4" />
                    <text x="100" y="325" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">F</text>

                    <circle cx="400" cy="100" r="30" fill="#795548" />
                    <text x="400" y="105" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">G</text>
                </svg>
            </div>

            <div className="controls">
                <select value={startNode} onChange={(e) => setStartNode(e.target.value)}>
                    <option value="">시작 노드</option>
                    {Object.keys(graph).map(node => <option key={node}>{node}</option>)}
                </select>
                <select value={targetNode} onChange={(e) => setTargetNode(e.target.value)}>
                    <option value="">도착 노드</option>
                    {Object.keys(graph).map(node => <option key={node}>{node}</option>)}
                </select>
                <button onClick={findPath}>🔍 BFS로 최단 경로 찾기</button>
            </div>

            <div className="info">
                <span className="badge info">🕸️ 인접 리스트 방식</span>
                <p className="example">💡 예: Facebook 친구 연결, Google Maps, 추천 시스템</p>
            </div>
        </div>
    );
};

// 12. Trie Visualization
const TrieVisualization = () => {
    const [words, setWords] = useState(['apple', 'application', 'appointment', 'apply', 'banana']);
    const [prefix, setPrefix] = useState('');
    const [suggestions, setSuggestions] = useState([]);

    const searchByPrefix = () => {
        if (!prefix) {
            setSuggestions([]);
            return;
        }
        const matches = words.filter(word => word.startsWith(prefix.toLowerCase()));
        setSuggestions(matches);
    };

    React.useEffect(() => {
        searchByPrefix();
    }, [prefix]);

    return (
        <div className="structure-container">
            <h2>🔤 Trie (트라이 - "트리"와 발음 다름)</h2>
            <p className="description">
                문자열 특화 트리 | 접두사 검색 <strong>O(L)</strong> (L = 문자열 길이)
            </p>

            <div className="trie-container">
                <div className="trie-demo">
                    <input
                        type="text"
                        placeholder="접두사 입력 (예: 'app')"
                        value={prefix}
                        onChange={(e) => setPrefix(e.target.value)}
                        className="trie-input"
                    />
                    {prefix && (
                        <div className="trie-suggestions">
                            <strong>💡 "{prefix}"(으)로 시작하는 단어들:</strong>
                            {suggestions.length > 0 ? (
                                suggestions.map((word, idx) => (
                                    <div key={idx} className="suggestion-item">📝 {word}</div>
                                ))
                            ) : (
                                <div className="no-results">검색 결과 없음</div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div className="info">
                <span className="badge good">✅ 접두사 검색: O(L)</span>
                <p className="example">💡 예: 구글 자동완성, 맞춤법 검사기, 전화번호부 검색</p>
            </div>
        </div>
    );
};

// 13. Disjoint Set (Union-Find) Visualization
const DisjointSetVisualization = () => {
    const [elements, setElements] = useState([
        { id: 'A', parent: 'A', rank: 0 },
        { id: 'B', parent: 'B', rank: 0 },
        { id: 'C', parent: 'C', rank: 0 },
        { id: 'D', parent: 'D', rank: 0 },
        { id: 'E', parent: 'E', rank: 0 }
    ]);

    const find = (id) => {
        const element = elements.find(e => e.id === id);
        if (element.parent !== id) {
            // 경로 압축
            const parent = find(element.parent);
            element.parent = parent;
        }
        return element.parent;
    };

    const union = (id1, id2) => {
        const root1 = find(id1);
        const root2 = find(id2);

        if (root1 === root2) return false;

        const elem1 = elements.find(e => e.id === root1);
        const elem2 = elements.find(e => e.id === root2);

        if (elem1.rank < elem2.rank) {
            elem1.parent = root2;
        } else if (elem1.rank > elem2.rank) {
            elem2.parent = root1;
        } else {
            elem2.parent = root1;
            elem1.rank++;
        }

        setElements([...elements]);
        return true;
    };

    const checkConnected = (id1, id2) => {
        const connected = find(id1) === find(id2);
        alert(`${id1}와 ${id2}는 ${connected ? '같은 그룹입니다 ✓' : '다른 그룹입니다 ✗'}`);
    };

    const getGroups = () => {
        const groups = {};
        elements.forEach(e => {
            const root = find(e.id);
            if (!groups[root]) groups[root] = [];
            groups[root].push(e.id);
        });
        return groups;
    };

    return (
        <div className="structure-container">
            <h2>🔗 Disjoint Set (Union-Find - 상호 배타적 집합)</h2>
            <p className="description">
                집합 병합 & 연결 확인 | 거의 <strong>O(1)</strong> (역 아커만 함수)
            </p>

            <div className="disjoint-container">
                <div className="groups">
                    <strong>📁 현재 그룹들:</strong>
                    {Object.entries(getGroups()).map(([root, members]) => (
                        <div key={root} className="group">
                            그룹 {root}: {members.join(', ')}
                        </div>
                    ))}
                </div>
            </div>

            <div className="controls">
                <select id="union1">
                    <option value="A">A</option><option value="B">B</option>
                    <option value="C">C</option><option value="D">D</option>
                    <option value="E">E</option>
                </select>
                <select id="union2">
                    <option value="B">B</option><option value="A">A</option>
                    <option value="C">C</option><option value="D">D</option>
                    <option value="E">E</option>
                </select>
                <button onClick={() => {
                    const u1 = document.getElementById('union1').value;
                    const u2 = document.getElementById('union2').value;
                    union(u1, u2);
                    alert(`${u1}와 ${u2} 병합됨!`);
                }}>🔗 그룹 병합 (Union)</button>

                <select id="check1">
                    <option value="A">A</option><option value="B">B</option>
                    <option value="C">C</option><option value="D">D</option>
                    <option value="E">E</option>
                </select>
                <select id="check2">
                    <option value="B">B</option><option value="A">A</option>
                    <option value="C">C</option><option value="D">D</option>
                    <option value="E">E</option>
                </select>
                <button onClick={() => {
                    const c1 = document.getElementById('check1').value;
                    const c2 = document.getElementById('check2').value;
                    checkConnected(c1, c2);
                }}>🔍 연결 확인 (Find)</button>
            </div>

            <div className="info">
                <span className="badge good">✅ Union/Find: ~O(1)</span>
                <p className="example">💡 예: 네트워크 연결 확인, 이미지 픽셀 그룹화, 게임 영역 연결</p>
            </div>
        </div>
    );
};

// 14. Bloom Filter Visualization
const BloomFilterVisualization = () => {
    const [usernames, setUsernames] = useState(['alice123', 'bob456', 'charlie789']);
    const [testUsername, setTestUsername] = useState('');
    const [filter, setFilter] = useState(() => {
        const initialFilter = new Array(20).fill(0);
        ['alice123', 'bob456', 'charlie789'].forEach(name => {
            const hash1 = Math.abs(name.split('').reduce((a, b) => a + b.charCodeAt(0), 0)) % 20;
            const hash2 = Math.abs(name.length * 31) % 20;
            const hash3 = Math.abs(name.charCodeAt(0) * 17) % 20;
            initialFilter[hash1] = 1;
            initialFilter[hash2] = 1;
            initialFilter[hash3] = 1;
        });
        return initialFilter;
    });

    const addToFilter = (name) => {
        const hash1 = Math.abs(name.split('').reduce((a, b) => a + b.charCodeAt(0), 0)) % 20;
        const hash2 = Math.abs(name.length * 31) % 20;
        const hash3 = Math.abs(name.charCodeAt(0) * 17) % 20;
        const newFilter = [...filter];
        newFilter[hash1] = 1;
        newFilter[hash2] = 1;
        newFilter[hash3] = 1;
        setFilter(newFilter);
    };

    const checkUsername = () => {
        if (!testUsername) return;

        const hash1 = Math.abs(testUsername.split('').reduce((a, b) => a + b.charCodeAt(0), 0)) % 20;
        const hash2 = Math.abs(testUsername.length * 31) % 20;
        const hash3 = Math.abs(testUsername.charCodeAt(0) * 17) % 20;

        const exists = filter[hash1] && filter[hash2] && filter[hash3];

        if (exists) {
            if (usernames.includes(testUsername)) {
                alert(`✅ "${testUsername}" - 존재함 (확실)\n🎯 색인 위치: ${hash1}, ${hash2}, ${hash3} 모두 1`);
            } else {
                alert(`⚠️ "${testUsername}" - 존재할 수 있음 (가짜 양성 가능성)\n⚠️ 필터는 "예"라고 말했지만 실제로는 없을 수 있습니다!`);
            }
        } else {
            alert(`❌ "${testUsername}" - 확실히 존재하지 않음!\n🔒 필터가 "아니오"라고 말하면 100% 확실합니다.`);
        }
    };

    const addNewUsername = () => {
        if (!testUsername) return;
        if (usernames.includes(testUsername)) {
            alert('이미 존재하는 사용자명입니다');
            return;
        }
        setUsernames([...usernames, testUsername]);
        addToFilter(testUsername);
        alert(`"${testUsername}" 추가됨 (블룸 필터에도 추가됨)`);
        setTestUsername('');
    };

    return (
        <div className="structure-container">
            <h2>🌸 Bloom Filter (블룸 필터)</h2>
            <p className="description">
                확률적 자료구조 | 공간 효율 최고 | '아니오'는 100% 정확, '예'는 확률적
            </p>

            <div className="bloom-container">
                <div className="bit-array">
                    <strong>비트 배열 (20칸):</strong>
                    <div className="bits">
                        {filter.map((bit, idx) => (
                            <div key={idx} className={`bit ${bit === 1 ? 'bit-1' : 'bit-0'}`}>
                                {bit}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bloom-stats">
                    <div>📊 저장된 사용자: {usernames.length}명</div>
                    <div>💾 메모리 사용: 20비트 (~2.5바이트!)</div>
                    <div>🔍 실제 저장 공간: 0바이트 (이름 미저장)</div>
                </div>
            </div>

            <div className="controls">
                <input
                    type="text"
                    placeholder="확인할 사용자명"
                    value={testUsername}
                    onChange={(e) => setTestUsername(e.target.value)}
                />
                <button onClick={checkUsername}>🔍 존재 여부 확인</button>
                <button onClick={addNewUsername}>➕ 새 사용자 추가</button>
            </div>

            <div className="info">
                <span className="badge good">✅ "아니오"는 100% 정확</span>
                <span className="badge warn">⚠️ "예"는 가짜 양성 가능성</span>
                <p className="example">💡 예: Chrome 악성 URL 확인, 비밀번호 유출 확인, 이더리움 라이트 노드</p>
            </div>
        </div>
    );
};

// 15. LRU Cache Visualization
const LRUCacheVisualization = () => {
    const [cache, setCache] = useState([
        { key: '최근 사용', value: '데이터 A', used: true },
        { key: '사용됨', value: '데이터 B', used: true },
        { key: '오래됨', value: '데이터 C' }
    ]);
    const [newKey, setNewKey] = useState('');
    const [newValue, setNewValue] = useState('');

    const access = (index) => {
        const item = cache[index];
        const newCache = [...cache];
        newCache.splice(index, 1);
        newCache.unshift({ ...item, used: true });
        setCache(newCache);
        alert(`"${item.value}" 접근됨 → 가장 최근으로 이동`);
    };

    const add = () => {
        if (!newKey && !newValue) return;

        const keyName = newKey || `항목${cache.length + 1}`;
        const valName = newValue || `값${cache.length + 1}`;

        let newCache = [{ key: keyName, value: valName, used: true }, ...cache];

        if (newCache.length > 5) {
            const removed = newCache.pop();
            alert(`⚠️ 캐시 가득 참! "${removed.value}" 제거됨 (가장 오래 사용 안 됨)`);
        }

        setCache(newCache);
        setNewKey('');
        setNewValue('');
    };

    return (
        <div className="structure-container">
            <h2>⚡ LRU Cache (Least Recently Used Cache)</h2>
            <p className="description">
                가장 오래 사용되지 않은 항목 제거 | HashMap + Doubly Linked List 조합
            </p>

            <div className="lru-container">
                <div className="cache-items">
                    {cache.map((item, idx) => (
                        <div
                            key={idx}
                            className={`cache-item ${idx === 0 ? 'most-recent' : idx === cache.length - 1 ? 'least-recent' : ''}`}
                            onClick={() => access(idx)}
                        >
                            <div className="cache-key">{item.key}</div>
                            <div className="cache-value">{item.value}</div>
                            {idx === 0 && <span className="recent-badge">⭐ 가장 최근</span>}
                            {idx === cache.length - 1 && <span className="old-badge">⌛ 가장 오래됨</span>}
                        </div>
                    ))}
                </div>

                <div className="cache-stats">
                    <div>📦 캐시 크기: {cache.length}/5</div>
                    <div>⚡ GET/PUT: O(1)</div>
                    <div>💡 클릭해서 항목 접근!</div>
                </div>
            </div>

            <div className="controls">
                <input
                    type="text"
                    placeholder="키 (선택)"
                    value={newKey}
                    onChange={(e) => setNewKey(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="값 (선택)"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                />
                <button onClick={add}>➕ 캐시에 추가 (O(1))</button>
            </div>

            <div className="info">
                <span className="badge good">✅ 접근/추가: O(1)</span>
                <p className="example">💡 예: CPU 캐시, 브라우저 캐시, 데이터베이스 캐싱</p>
            </div>
        </div>
    );
};

// CSS Styles
const styles = `
.app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #f5f5f5;
  min-height: 100vh;
}

h1 {
  color: #333;
  text-align: center;
  margin-bottom: 10px;
}

.subtitle {
  text-align: center;
  color: #666;
  margin-bottom: 30px;
}

.nav-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin-bottom: 30px;
}

.nav-buttons button {
  padding: 10px 16px;
  font-size: 14px;
  border: 2px solid #ddd;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.nav-buttons button:hover {
  background: #e0e0e0;
  transform: translateY(-2px);
}

.nav-buttons button.active {
  background: #2196F3;
  color: white;
  border-color: #2196F3;
}

.visualization-container {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.structure-container {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

h2 {
  color: #333;
  margin-top: 0;
  border-bottom: 3px solid #2196F3;
  display: inline-block;
  padding-bottom: 5px;
}

.description {
  color: #666;
  margin-bottom: 20px;
  font-size: 14px;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 20px 0;
}

.controls input, .controls select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.controls button {
  padding: 8px 16px;
  background: #2196F3;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.controls button:hover {
  background: #1976D2;
}

.badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  margin-right: 10px;
}

.badge.good {
  background: #4CAF50;
  color: white;
}

.badge.warn {
  background: #FF9800;
  color: white;
}

.badge.info {
  background: #9C27B0;
  color: white;
}

.info {
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.example {
  margin-top: 10px;
  color: #666;
  font-size: 13px;
}

/* Array Styles */
.array-container {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
  margin: 20px 0;
}

.array-cell {
  text-align: center;
  border: 2px solid #4CAF50;
  border-radius: 8px;
  overflow: hidden;
  min-width: 60px;
}

.array-value {
  background: #4CAF50;
  color: white;
  padding: 15px;
  font-weight: bold;
}

.array-index {
  background: #e8f5e9;
  padding: 5px;
  font-size: 12px;
  color: #666;
}

/* Linked List Styles */
.linkedlist-container {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  margin: 20px 0;
}

.node {
  display: flex;
  align-items: center;
  background: #FF9800;
  color: white;
  border-radius: 8px;
  padding: 10px;
}

.node-value {
  font-weight: bold;
  padding: 0 10px;
}

.node-pointer {
  background: #E65100;
  padding: 5px;
  border-radius: 4px;
}

.arrow {
  font-size: 20px;
  color: #666;
}

.null-node {
  background: #999;
  color: white;
  padding: 10px;
  border-radius: 8px;
}

/* Stack Styles */
.stack-container {
  border: 2px solid #9C27B0;
  border-radius: 8px;
  display: inline-block;
  margin: 20px 0;
}

.stack-top, .stack-bottom {
  background: #9C27B0;
  color: white;
  padding: 5px 20px;
  text-align: center;
}

.stack-item {
  background: #E1BEE7;
  padding: 15px 30px;
  text-align: center;
  border-top: 1px solid #CE93D8;
  font-weight: bold;
}

/* Queue Styles */
.queue-container {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  margin: 20px 0;
}

.queue-front, .queue-back {
  background: #E91E63;
  color: white;
  padding: 10px;
  border-radius: 8px;
  font-size: 12px;
}

.queue-item {
  background: #FCE4EC;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: bold;
}

/* Deque Styles */
.deque-container {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  margin: 20px 0;
}

.deque-items {
  display: flex;
  gap: 5px;
}

.deque-item {
  background: #00BCD4;
  color: white;
  padding: 15px;
  border-radius: 8px;
  font-weight: bold;
}

.deque-btn {
  background: #0097A7;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
}

.deque-btn.add {
  background: #4CAF50;
}

/* Hash Map Styles */
.hashmap-container {
  background: #f5f5f5;
  padding: 15px;
  border-radius: 8px;
  margin: 20px 0;
}

.hashmap-entry {
  padding: 8px;
  border-bottom: 1px solid #ddd;
  font-family: monospace;
}

.hashmap-key {
  color: #2196F3;
  font-weight: bold;
}

.hashmap-value {
  color: #4CAF50;
}

/* Hash Set Styles */
.hashset-items {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 15px 0;
}

.hashset-item {
  background: #FF5722;
  color: white;
  padding: 10px 15px;
  border-radius: 20px;
}

/* Tree Styles */
.tree-container {
  background: #fafafa;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
  overflow-x: auto;
}

.tree-node {
  margin-left: 20px;
}

.tree-node-label {
  cursor: pointer;
  padding: 5px;
  font-family: monospace;
}

.tree-children {
  margin-left: 25px;
  border-left: 2px dashed #ddd;
}

/* BST Styles */
.bst-container {
  display: flex;
  justify-content: center;
  overflow-x: auto;
  margin: 20px 0;
  min-height: 400px;
}

.empty-message {
  text-align: center;
  padding: 50px;
  color: #999;
}

/* Heap Styles */
.heap-container {
  background: #fafafa;
  padding: 20px;
  border-radius: 8px;
  margin: 20px 0;
  text-align: center;
}

.heap-tree {
  display: inline-block;
}

.heap-node {
  background: #673AB7;
  color: white;
  padding: 12px;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 5px;
  font-weight: bold;
}

.root-node {
  background: #E91E63;
  width: 60px;
  height: 60px;
  font-size: 18px;
}

.heap-children, .heap-grandchildren {
  display: flex;
  justify-content: center;
  margin-top: 10px;
}

.heap-node.small {
  background: #9C27B0;
  width: 45px;
  height: 45px;
  font-size: 12px;
}

/* Graph Styles */
.graph-container {
  display: flex;
  justify-content: center;
  margin: 20px 0;
  background: #fafafa;
  border-radius: 8px;
  padding: 20px;
}

/* Trie Styles */
.trie-demo {
  padding: 20px;
  background: #fafafa;
  border-radius: 8px;
}

.trie-input {
  width: 100%;
  padding: 12px;
  font-size: 16px;
  border: 2px solid #ddd;
  border-radius: 8px;
}

.trie-suggestions {
  margin-top: 15px;
}

.suggestion-item {
  padding: 8px;
  margin: 5px 0;
  background: white;
  border-radius: 4px;
  border-left: 3px solid #4CAF50;
}

.no-results {
  padding: 10px;
  color: #999;
  text-align: center;
}

/* Disjoint Set Styles */
.disjoint-container {
  padding: 20px;
  background: #fafafa;
  border-radius: 8px;
  margin: 20px 0;
}

.groups {
  margin: 15px 0;
}

.group {
  padding: 8px;
  margin: 5px 0;
  background: white;
  border-radius: 4px;
  border-left: 3px solid #2196F3;
}

/* Bloom Filter Styles */
.bloom-container {
  padding: 20px;
  background: #fafafa;
  border-radius: 8px;
  margin: 20px 0;
}

.bits {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin: 15px 0;
}

.bit {
  width: 35px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  font-weight: bold;
}

.bit-0 {
  background: #E0E0E0;
  color: #666;
}

.bit-1 {
  background: #4CAF50;
  color: white;
}

.bloom-stats {
  background: white;
  padding: 10px;
  border-radius: 8px;
  margin-top: 10px;
  font-size: 13px;
}

/* LRU Cache Styles */
.lru-container {
  padding: 20px;
  background: #fafafa;
  border-radius: 8px;
  margin: 20px 0;
}

.cache-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cache-item {
  background: white;
  border: 2px solid #ddd;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s;
}

.cache-item:hover {
  transform: translateX(5px);
  border-color: #2196F3;
}

.cache-item.most-recent {
  border-left: 4px solid #4CAF50;
  background: #f1f8e9;
}

.cache-item.least-recent {
  border-left: 4px solid #F44336;
  background: #ffebee;
}

.recent-badge {
  background: #4CAF50;
  color: white;
  padding: 2px 8px;
  border-radius: 20px;
  font-size: 10px;
}

.old-badge {
  background: #F44336;
  color: white;
  padding: 2px 8px;
  border-radius: 20px;
  font-size: 10px;
}

.cache-stats {
  margin-top: 15px;
  padding: 10px;
  background: white;
  border-radius: 8px;
  font-size: 13px;
}

/* Responsive */
@media (max-width: 768px) {
  .app {
    padding: 10px;
  }
  
  .nav-buttons button {
    font-size: 12px;
    padding: 6px 12px;
  }
  
  .visualization-container {
    padding: 15px;
  }
}
`;

// Inject styles
const styleSheet = document.createElement("style");
styleSheet.textContent = styles;
document.head.appendChild(styleSheet);

export default DataStructureDemo;