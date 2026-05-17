// SearchComponent.jsx
import React, { useState, useEffect } from 'react';
import { useDebounce } from './useDebounce';

// ✅ mockSearchAPI 함수를 컴포넌트 내부로 이동 또는 import 없이 정의
const mockSearchAPI = async (keyword) => {
    console.log(`🔍 API 호출: "${keyword}"`);
    return new Promise((resolve) => {
        setTimeout(() => {
            const results = [
                `${keyword} - 결과 1`,
                `${keyword} - 결과 2`,
                `${keyword} - 결과 3`,
            ];
            resolve(results);
        }, 500);
    });
};

const SearchComponent = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [apiCallCount, setApiCallCount] = useState(0);

    // 디바운스된 검색 함수
    const debouncedSearch = useDebounce(async (keyword) => {
        if (!keyword.trim()) {
            setResults([]);
            return;
        }

        setLoading(true);
        setApiCallCount(prev => prev + 1);

        // 실제 API 호출 시뮬레이션
        const mockResults = await mockSearchAPI(keyword);
        setResults(mockResults);
        setLoading(false);
    }, 500);

    // 검색어 변경 시 디바운스 실행
    useEffect(() => {
        debouncedSearch(searchTerm);
    }, [searchTerm, debouncedSearch]);

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
            <h2>🔍 디바운스 검색 데모</h2>

            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="검색어를 입력하세요..."
                    style={{
                        width: '100%',
                        padding: '10px',
                        fontSize: '16px',
                        border: '1px solid #ddd',
                        borderRadius: '4px'
                    }}
                />
            </div>

            <div style={{
                background: '#f0f0f0',
                padding: '10px',
                borderRadius: '4px',
                marginBottom: '20px'
            }}>
                <div>📊 통계:</div>
                <div>• 입력한 문자 수: {searchTerm.length}자</div>
                <div>• 실제 API 호출 횟수: {apiCallCount}회</div>
                <div>• 로딩 상태: {loading ? '로딩중...' : '대기중'}</div>
            </div>

            <div>
                <h3>검색 결과:</h3>
                {loading ? (
                    <div>⏳ 검색 중...</div>
                ) : results.length > 0 ? (
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {results.map((result, index) => (
                            <li key={index} style={{
                                padding: '8px',
                                marginBottom: '8px',
                                background: '#e3f2fd',
                                borderRadius: '4px'
                            }}>
                                {result}
                            </li>
                        ))}
                    </ul>
                ) : searchTerm && (
                    <div style={{ color: '#999' }}>검색 결과가 없습니다.</div>
                )}
            </div>

            <div style={{ marginTop: '20px', fontSize: '12px', color: '#666' }}>
                💡 팁: 빠르게 입력해보세요 - 0.5초 동안 입력이 없을 때만 API가 호출됩니다!
            </div>
        </div>
    );
};

export default SearchComponent;