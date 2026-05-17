// IdempotencyDemo.jsx
import React, { useState, useRef, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { debounce } from 'lodash';

// 백엔드 API 시뮬레이터 (실제 API 호출 대신 메모리로 시뮬레이션)
const createMockBackend = () => {
  let processedKeys = new Map(); // idempotency key 저장소
  let orderCount = 0;
  let likeStatus = new Map();

  const processOrder = async (idempotencyKey, orderData) => {
    // 네트워크 지연 시뮬레이션
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (idempotencyKey && processedKeys.has(idempotencyKey)) {
      return {
        success: true,
        message: '이미 처리된 요청입니다 (멱등성 키로 중복 차단됨)',
        orderId: processedKeys.get(idempotencyKey),
        isDuplicate: true
      };
    }

    orderCount++;
    const orderId = `ORD-${orderCount}`;
    
    if (idempotencyKey) {
      processedKeys.set(idempotencyKey, orderId);
    }
    
    return {
      success: true,
      message: '주문이 성공적으로 처리되었습니다',
      orderId: orderId,
      isDuplicate: false
    };
  };

  const toggleLike = async (postId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const current = likeStatus.get(postId) || false;
    const newStatus = !current;
    likeStatus.set(postId, newStatus);
    return {
      success: true,
      isLiked: newStatus,
      likeCount: likeStatus.size
    };
  };

  const getLikeStatus = (postId) => {
    return likeStatus.get(postId) || false;
  };

  return { processOrder, toggleLike, getLikeStatus };
};

const mockBackend = createMockBackend();

// 방법 1: Idempotency-Key 헤더
const Method1IdempotencyKey = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [requestCount, setRequestCount] = useState(0);

  const handleSubmit = async () => {
    setLoading(true);
    const idempotencyKey = uuidv4();
    
    try {
      const response = await mockBackend.processOrder(idempotencyKey, {
        product: 'Idempotency-Key 데모 상품',
        amount: 10000
      });
      
      setResult({
        success: true,
        message: response.message,
        orderId: response.orderId,
        isDuplicate: response.isDuplicate,
        key: idempotencyKey
      });
      setRequestCount(prev => prev + 1);
    } catch (error) {
      setResult({ success: false, message: error.message });
    } finally {
      setLoading(false);
    }
  };

  // 빠르게 두 번 호출하는 데모
  const handleDoubleClick = () => {
    handleSubmit();
    setTimeout(() => handleSubmit(), 100);
  };

  return (
    <div className="method-card">
      <h3>방법 1: Idempotency-Key 헤더</h3>
      <p className="description">백엔드가 지원하는 표준 방식. 요청마다 고유 키를 생성하여 중복 요청을 차단합니다.</p>
      
      <div className="button-group">
        <button onClick={handleSubmit} disabled={loading}>
          {loading ? '처리 중...' : '일반 요청'}
        </button>
        <button onClick={handleDoubleClick} disabled={loading} className="danger">
          중복 빠른 클릭 데모 (2회 연속)
        </button>
      </div>
      
      {result && (
        <div className={`result ${result.isDuplicate ? 'duplicate' : 'success'}`}>
          <strong>결과:</strong> {result.message}<br/>
          {result.orderId && <>주문번호: {result.orderId}<br/></>}
          {result.key && <>멱등성 키: {result.key.slice(0, 8)}...<br/></>}
          <small>요청 횟수: {requestCount}회</small>
        </div>
      )}
    </div>
  );
};

// 방법 2: 디바운스/스로틀링
const Method2Debounce = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [clickCount, setClickCount] = useState(0);

  const actualSubmit = useCallback(async () => {
    setLoading(true);
    try {
      await mockBackend.processOrder(null, { product: '디바운스 데모' });
      setResult({ success: true, message: '요청이 처리되었습니다 (마지막 클릭만生效)' });
    } catch (error) {
      setResult({ success: false, message: error.message });
    } finally {
      setLoading(false);
    }
  }, []);

  const debouncedSubmit = useCallback(debounce(actualSubmit, 800), [actualSubmit]);

  const handleClick = () => {
    setClickCount(prev => prev + 1);
    debouncedSubmit();
    setResult({ success: true, message: `${clickCount + 1}번째 클릭 - 800ms 후 마지막 요청만 실행됩니다` });
  };

  return (
    <div className="method-card">
      <h3>방법 2: 디바운스 (Debounce)</h3>
      <p className="description">마지막 클릭 후 800ms 동안 추가 클릭을 무시합니다.</p>
      
      <div className="button-group">
        <button onClick={handleClick} disabled={loading}>
          빠르게 여러 번 클릭해보세요
        </button>
      </div>
      
      <div className="stats">
        총 클릭 수: {clickCount}회
      </div>
      
      {result && (
        <div className="result info">
          {result.message}
        </div>
      )}
    </div>
  );
};

// 방법 3: React Query 스타일 중복 제거
const Method3ReactQueryStyle = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const pendingPromise = useRef(null);

  const submitOrder = async () => {
    // 이미 진행 중인 요청이 있으면 그 Promise 반환
    if (pendingPromise.current) {
      setResult({ 
        success: true, 
        message: '⚠️ 이미 진행 중인 요청을 재사용합니다 (중복 요청 차단됨)',
        isReused: true 
      });
      return pendingPromise.current;
    }

    setLoading(true);
    const promise = mockBackend.processOrder(null, { product: '중복 제거 데모' })
      .finally(() => {
        pendingPromise.current = null;
        setLoading(false);
      });
    
    pendingPromise.current = promise;
    const response = await promise;
    setResult({ 
      success: true, 
      message: '✅ 새 요청이 처리되었습니다',
      orderId: response.orderId,
      isReused: false 
    });
    return response;
  };

  const handleDoubleClick = () => {
    submitOrder();
    setTimeout(() => submitOrder(), 50);
  };

  return (
    <div className="method-card">
      <h3>방법 3: 진행 중인 요청 재사용</h3>
      <p className="description">동일한 요청이 진행 중이면 새 요청을 보내지 않고 기존 Promise를 반환합니다.</p>
      
      <div className="button-group">
        <button onClick={handleDoubleClick} disabled={loading}>
          {loading ? '처리 중 (중복 요청 차단됨)' : '중복 요청 데모'}
        </button>
      </div>
      
      {result && (
        <div className={`result ${result.isReused ? 'warning' : 'success'}`}>
          {result.message}
          {result.orderId && <><br/>주문번호: {result.orderId}</>}
        </div>
      )}
    </div>
  );
};

// 방법 4: 낙관적 업데이트 + 상태 기반 중복 방지
const Method4OptimisticUI = () => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [log, setLog] = useState([]);

  const addLog = (message) => {
    setLog(prev => [...prev, { time: new Date().toLocaleTimeString(), message }]);
  };

  const handleLike = async () => {
    if (liked) {
      addLog('⚠️ 이미 좋아요를 눌렀습니다 (상태 기반 중복 방지)');
      return;
    }

    // 낙관적 업데이트
    setLiked(true);
    setLikeCount(prev => prev + 1);
    addLog('🎨 UI 즉시 업데이트됨 (낙관적)');
    setLoading(true);

    try {
      const response = await mockBackend.toggleLike('post1');
      if (response.isLiked) {
        addLog(`✅ 서버 확인 완료 - 좋아요 반영됨 (총 ${response.likeCount}개)`);
        setLikeCount(response.likeCount);
      }
    } catch (error) {
      // 롤백
      setLiked(false);
      setLikeCount(prev => prev - 1);
      addLog('❌ 실패 - UI 롤백됨');
    } finally {
      setLoading(false);
    }
  };

  // 좋아요 초기화
  const resetLike = () => {
    setLiked(false);
    setLikeCount(0);
    setLog([]);
  };

  return (
    <div className="method-card">
      <h3>방법 4: 낙관적 업데이트 + 상태 기반 중복 방지</h3>
      <p className="description">좋아요 상태를 기억하여 중복 요청을 차단하고, UI는 즉시 업데이트합니다.</p>
      
      <div className="like-container">
        <button 
          onClick={handleLike} 
          disabled={liked || loading}
          className={`like-btn ${liked ? 'liked' : ''}`}
        >
          {liked ? '❤️ 좋아요함' : '🤍 좋아요'} ({likeCount})
        </button>
        <button onClick={resetLike} className="reset-btn">
          상태 초기화
        </button>
      </div>
      
      <div className="log-box">
        <strong>작동 로그:</strong>
        {log.map((item, idx) => (
          <div key={idx} className="log-item">{item.time} - {item.message}</div>
        ))}
        {log.length === 0 && <div className="log-item gray">아직 로그가 없습니다</div>}
      </div>
    </div>
  );
};

// 방법 5: Custom Hook 기반 완전한 멱등성 구현
const useIdempotentMutation = () => {
  const pendingKeys = useRef(new Map());
  const processedResults = useRef(new Map());

  const execute = useCallback(async (data) => {
    const dataKey = JSON.stringify(data);
    
    // 이미 성공한 결과가 있으면 바로 반환
    if (processedResults.current.has(dataKey)) {
      return {
        ...processedResults.current.get(dataKey),
        cached: true,
        message: '이미 처리된 요청의 결과를 캐시에서 반환했습니다'
      };
    }
    
    // 진행 중인 요청이 있으면 재사용
    if (pendingKeys.current.has(dataKey)) {
      return {
        ...await pendingKeys.current.get(dataKey),
        reused: true,
        message: '진행 중인 요청을 재사용했습니다'
      };
    }

    const promise = mockBackend.processOrder(uuidv4(), data)
      .then(result => {
        processedResults.current.set(dataKey, result);
        return result;
      })
      .finally(() => {
        pendingKeys.current.delete(dataKey);
      });
    
    pendingKeys.current.set(dataKey, promise);
    return await promise;
  }, []);

  const clearCache = useCallback(() => {
    processedResults.current.clear();
  }, []);

  return { execute, clearCache };
};

const Method5CustomHook = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [requestHistory, setRequestHistory] = useState([]);
  const { execute, clearCache } = useIdempotentMutation();

  const handleSubmit = async (productId) => {
    setLoading(true);
    try {
      const data = { product: `상품-${productId}`, amount: 10000 };
      const response = await execute(data);
      
      setResult({
        ...response,
        productId,
        timestamp: new Date().toLocaleTimeString()
      });
      
      setRequestHistory(prev => [...prev, {
        productId,
        cached: response.cached || response.reused,
        time: new Date().toLocaleTimeString()
      }]);
    } catch (error) {
      setResult({ success: false, message: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="method-card">
      <h3>방법 5: Custom Hook (완전한 멱등성 구현체)</h3>
      <p className="description">Promise 재사용 + 결과 캐싱으로 완벽한 멱등성을 보장합니다.</p>
      
      <div className="button-group">
        <button onClick={() => handleSubmit('A')} disabled={loading}>
          상품 A 주문하기
        </button>
        <button onClick={() => handleSubmit('A')} disabled={loading} className="warning">
          동일 상품(A) 다시 주문
        </button>
        <button onClick={() => handleSubmit('B')} disabled={loading}>
          다른 상품(B) 주문하기
        </button>
        <button onClick={clearCache} className="reset-btn">
          캐시 초기화
        </button>
      </div>
      
      <div className="stats">
        <strong>요청 이력:</strong>
        {requestHistory.map((req, idx) => (
          <div key={idx} className={`log-item ${req.cached ? 'warning' : 'success'}`}>
            [{req.time}] 상품 {req.productId} - {req.cached ? '(캐시/중복 재사용됨)' : '(실제 요청 처리됨)'}
          </div>
        ))}
      </div>
      
      {result && (
        <div className={`result ${result.cached || result.reused ? 'warning' : 'success'}`}>
          <strong>응답:</strong> {result.message}<br/>
          {result.orderId && <>주문번호: {result.orderId}<br/></>}
          {result.cached && <>✅ 캐시된 결과를 반환했습니다<br/></>}
          {result.reused && <>🔄 진행 중인 요청을 재사용했습니다<br/></>}
          <small>처리 시간: {result.timestamp}</small>
        </div>
      )}
    </div>
  );
};

// 메인 컴포넌트
const IdempotencyDemo = () => {
  return (
    <div className="demo-container">
      <style>{`
        .demo-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: #f5f5f5;
        }
        
        h1 {
          color: #333;
          border-bottom: 3px solid #4CAF50;
          padding-bottom: 10px;
        }
        
        .subtitle {
          color: #666;
          margin-bottom: 30px;
        }
        
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
          gap: 20px;
        }
        
        .method-card {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          transition: transform 0.2s;
        }
        
        .method-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        
        .method-card h3 {
          margin-top: 0;
          color: #4CAF50;
          border-left: 4px solid #4CAF50;
          padding-left: 12px;
        }
        
        .description {
          color: #666;
          font-size: 14px;
          margin-bottom: 16px;
          line-height: 1.4;
        }
        
        .button-group {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }
        
        button {
          padding: 8px 16px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.2s;
        }
        
        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        
        button:not(:disabled):hover {
          transform: scale(1.02);
        }
        
        button.danger {
          background: #ff4444;
          color: white;
        }
        
        button.danger:not(:disabled):hover {
          background: #cc0000;
        }
        
        button.warning {
          background: #ff9800;
          color: white;
        }
        
        button.reset-btn {
          background: #9e9e9e;
          color: white;
        }
        
        .result {
          margin-top: 12px;
          padding: 12px;
          border-radius: 6px;
          font-size: 13px;
          line-height: 1.5;
        }
        
        .result.success {
          background: #e8f5e9;
          border-left: 3px solid #4CAF50;
          color: #2e7d32;
        }
        
        .result.duplicate, .result.warning {
          background: #fff3e0;
          border-left: 3px solid #ff9800;
          color: #e65100;
        }
        
        .result.info {
          background: #e3f2fd;
          border-left: 3px solid #2196f3;
          color: #1565c0;
        }
        
        .stats {
          margin-top: 12px;
          padding: 8px;
          background: #f9f9f9;
          border-radius: 6px;
          font-size: 13px;
        }
        
        .like-container {
          display: flex;
          gap: 10px;
          align-items: center;
          margin-bottom: 16px;
        }
        
        .like-btn {
          font-size: 18px;
          padding: 10px 20px;
        }
        
        .like-btn.liked {
          background: #ffebee;
          color: #f44336;
        }
        
        .log-box {
          margin-top: 12px;
          padding: 12px;
          background: #f5f5f5;
          border-radius: 6px;
          max-height: 150px;
          overflow-y: auto;
          font-size: 12px;
        }
        
        .log-item {
          padding: 4px 0;
          border-bottom: 1px solid #e0e0e0;
          font-family: monospace;
        }
        
        .log-item.gray {
          color: #999;
        }
        
        .log-item.success {
          color: #4CAF50;
        }
        
        .log-item.warning {
          color: #ff9800;
        }
        
        .footer-note {
          margin-top: 30px;
          padding: 16px;
          background: #fff9c4;
          border-radius: 8px;
          color: #f57f17;
          font-size: 14px;
          text-align: center;
        }
      `}</style>
      
      <h1>🔄 API 멱등성(冪等性) 구현 방법 데모</h1>
      <p className="subtitle">
        React에서 API 요청의 멱등성을 보장하는 5가지 방법을 한 페이지에서 테스트해보세요.<br/>
        <strong>참고:</strong> 모든 요청은 백엔드 시뮬레이터에서 처리됩니다 (실제 네트워크 요청 없음)
      </p>
      
      <div className="grid">
        <Method1IdempotencyKey />
        <Method2Debounce />
        <Method3ReactQueryStyle />
        <Method4OptimisticUI />
        <Method5CustomHook />
      </div>
      
      <div className="footer-note">
        💡 <strong>팁:</strong> 각 방법별로 "중복 요청" 상황을 직접 테스트해보세요.<br/>
        - 방법 1: 빠르게 두 번 클릭 → Idempotency-Key로 중복 차단<br/>
        - 방법 2: 여러 번 빠르게 클릭 → 디바운스로 마지막 요청만 처리<br/>
        - 방법 3: 동시에 여러 요청 → 진행 중인 요청 재사용<br/>
        - 방법 4: 이미 좋아요 누른 상태에서 재클릭 → 상태 기반 차단<br/>
        - 방법 5: 같은 상품 반복 주문 → 캐시된 결과 반환
      </div>
    </div>
  );
};

export default IdempotencyDemo;