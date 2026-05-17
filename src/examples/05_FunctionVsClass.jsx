// 5_function_vs_class.jsx
import React, { useState, useEffect, Component } from 'react';

// ========== 함수 컴포넌트 (현대적 방식) ==========
const FunctionComponent = ({ initialCount = 0 }) => {
  const [count, setCount] = useState(initialCount);
  const [isRunning, setIsRunning] = useState(false);
  
  // 생명주기 (마운트 + 업데이트 + 언마운트)
  useEffect(() => {
    console.log('함수 컴포넌트 마운트됨');
    
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setCount(prev => prev + 1);
      }, 1000);
    }
    
    return () => {
      console.log('함수 컴포넌트 언마운트됨 (클린업)');
      if (interval) clearInterval(interval);
    };
  }, [isRunning]); // 의존성 배열
  
  return (
    <div style={{ border: '2px solid #4caf50', padding: '15px', margin: '10px 0' }}>
      <h3>✅ 함수 컴포넌트 (현대적)</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>증가</button>
      <button onClick={() => setCount(count - 1)}>감소</button>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? '정지' : '자동 증가 시작'}
      </button>
      <p><small>장점: 간결함, hooks 사용, this 바인딩 불필요</small></p>
    </div>
  );
};

// ========== 클래스 컴포넌트 (레거시) ==========
class ClassComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: props.initialCount || 0,
      isRunning: false
    };
    
    // this 바인딩 필요!
    this.handleIncrement = this.handleIncrement.bind(this);
    this.handleDecrement = this.handleDecrement.bind(this);
    this.toggleAutoRun = this.toggleAutoRun.bind(this);
    
    this.interval = null;
  }
  
  handleIncrement() {
    this.setState(prev => ({ count: prev.count + 1 }));
  }
  
  handleDecrement() {
    this.setState(prev => ({ count: prev.count - 1 }));
  }
  
  toggleAutoRun() {
    this.setState(prev => ({ isRunning: !prev.isRunning }));
  }
  
  // 생명주기 메서드들
  componentDidMount() {
    console.log('클래스 컴포넌트 마운트됨');
  }
  
  componentDidUpdate(prevProps, prevState) {
    console.log('클래스 컴포넌트 업데이트됨');
    
    // 자동 증가 로직
    if (this.state.isRunning && !prevState.isRunning) {
      this.interval = setInterval(() => {
        this.setState(prev => ({ count: prev.count + 1 }));
      }, 1000);
    } else if (!this.state.isRunning && prevState.isRunning) {
      if (this.interval) {
        clearInterval(this.interval);
        this.interval = null;
      }
    }
  }
  
  componentWillUnmount() {
    console.log('클래스 컴포넌트 언마운트됨');
    if (this.interval) clearInterval(this.interval);
  }
  
  render() {
    return (
      <div style={{ border: '2px solid #ff9800', padding: '15px', margin: '10px 0' }}>
        <h3>📦 클래스 컴포넌트 (레거시)</h3>
        <p>Count: {this.state.count}</p>
        <button onClick={this.handleIncrement}>증가</button>
        <button onClick={this.handleDecrement}>감소</button>
        <button onClick={this.toggleAutoRun}>
          {this.state.isRunning ? '정지' : '자동 증가 시작'}
        </button>
        <p><small>단점: 복잡함, this 바인딩 필요, 더 많은 코드</small></p>
      </div>
    );
  }
}

// ========== 비교: 함수형으로 리팩토링 ==========
// 클래스 컴포넌트를 함수형으로 변환하는 예제
class LegacyClassComponent extends Component {
  constructor(props) {
    super(props);
    this.state = { name: '', age: 0 };
    this.handleChange = this.handleChange.bind(this);
  }
  
  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }
  
  componentDidMount() {
    console.log('마운트됨');
  }
  
  render() {
    return (
      <div>
        <input name="name" onChange={this.handleChange} />
        <input name="age" type="number" onChange={this.handleChange} />
      </div>
    );
  }
}

// 위 클래스 컴포넌트를 함수형으로 변환한 결과
const RefactoredFunctionComponent = () => {
  const [formData, setFormData] = useState({ name: '', age: 0 });
  
  useEffect(() => {
    console.log('마운트됨');
    return () => console.log('언마운트됨');
  }, []);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  return (
    <div>
      <input name="name" onChange={handleChange} />
      <input name="age" type="number" onChange={handleChange} />
    </div>
  );
};

// 메인 데모 컴포넌트
const FunctionVsClassDemo = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>함수 컴포넌트 vs 클래스 컴포넌트</h1>
      
      <FunctionComponent initialCount={0} />
      <ClassComponent initialCount={0} />
      
      <div style={{ 
        marginTop: '20px', 
        padding: '15px', 
        backgroundColor: '#e8eaf6',
        borderRadius: '8px'
      }}>
        <h3>📌 변환 가이드: 클래스 → 함수형</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#c5cae9' }}>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>클래스 컴포넌트</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>함수형 컴포넌트</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>this.state</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>useState</td>
            </tr>
            <tr>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>this.setState</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>setState 함수</td>
            </tr>
            <tr>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>componentDidMount</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>useEffect(() => {}, [])</td>
            </tr>
            <tr>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>componentDidUpdate</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>useEffect(() => {}, [deps])</td>
            </tr>
            <tr>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>componentWillUnmount</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>useEffect의 cleanup 함수</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FunctionVsClassDemo;