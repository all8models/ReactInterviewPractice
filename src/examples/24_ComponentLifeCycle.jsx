import React, { useState, useEffect } from 'react';

// 1. 마운트 + 언마운트 예제
const TimerComponent = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log('🟢 컴포넌트 마운트됨');

        const interval = setInterval(() => {
            setCount(prev => prev + 1);
        }, 1000);

        // 클린업 함수 (언마운트 시 실행)
        return () => {
            console.log('🔴 컴포넌트 언마운트됨 - 타이머 정리');
            clearInterval(interval);
        };
    }, []); // 빈 배열: 마운트 시 한 번만 실행

    return <div>타이머: {count}초</div>;
};

// 2. 업데이트 예제 (의존성 배열 사용)
const SearchComponent = () => {
    const [keyword, setKeyword] = useState('');
    const [results, setResults] = useState([]);

    useEffect(() => {
        console.log(`🔍 검색어 변경됨: "${keyword}"`);

        if (keyword.length > 0) {
            // API 호출 시뮬레이션
            const searchTimer = setTimeout(() => {
                setResults([`${keyword} 관련 결과 1`, `${keyword} 관련 결과 2`]);
            }, 500);

            return () => clearTimeout(searchTimer);
        } else {
            setResults([]);
        }
    }, [keyword]); // keyword가 변경될 때마다 실행

    return (
        <div>
            <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="검색어 입력..."
            />
            <ul>
                {results.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
        </div>
    );
};

// 3. 전체 생명주기 예제
const UserProfile = ({ userId }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // 마운트 + userId 변경 시 업데이트
    useEffect(() => {
        console.log('👤 사용자 데이터 로드 시작:', userId);
        setLoading(true);

        const fetchUser = async () => {
            try {
                const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
                const data = await response.json();
                setUser(data);
            } catch (error) {
                console.error('에러:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();

        // 클린업: 불필요한 요청 취소
        return () => {
            console.log('🧹 이전 사용자 데이터 정리');
            // 실제 환경에서는 AbortController 사용
        };
    }, [userId]); // userId가 변경되면 다시 실행

    // user 상태가 업데이트될 때마다 실행
    useEffect(() => {
        if (user) {
            console.log('✅ 사용자 정보 업데이트됨:', user.name);
            document.title = `${user.name}의 프로필`;
        }
    }, [user]);

    if (loading) return <div>로딩 중...</div>;
    if (!user) return <div>사용자 없음</div>;

    return (
        <div>
            <h2>{user.name}</h2>
            <p>이메일: {user.email}</p>
        </div>
    );
};

// 4. 마운트 시 한 번만 실행되는 예제 (데이터 초기 로드)
const ComponentLifeCycle = () => {
    const [showTimer, setShowTimer] = useState(false);

    useEffect(() => {
        console.log('🎨 App 컴포넌트 마운트');

        // 앱 초기화 코드
        const initApp = () => {
            console.log('앱 초기화 완료');
        };
        initApp();

        return () => {
            console.log('👋 App 컴포넌트 언마운트');
        };
    }, []);

    return (
        <div>
            <h1>React 생명주기 예제</h1>

            <SearchComponent />

            <button onClick={() => setShowTimer(!showTimer)}>
                {showTimer ? '타이머 숨기기' : '타이머 보이기'}
            </button>

            {showTimer && <TimerComponent />}

            <UserProfile userId={1} />
        </div>
    );
};

export default ComponentLifeCycle;
