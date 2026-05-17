import React, { useState } from 'react';
import NavigationTabs from './components/NavigationTabs';
import './App.css';

// 모든 예제 컴포넌트 import
import ReactBasics from './examples/01_ReactBasics';
import VirtualDom from './examples/02_VirtualDom';
import JsxSyntax from './examples/03_JsxSyntax';
import ElementVsComponent from './examples/04_ElementVsComponent';
import FunctionVsClass from './examples/05_FunctionVsClass';
import ComponentCreation from './examples/06_ComponentCreation';
import JsxRules from './examples/07_JsxRules';
import Fragments from './examples/08_Fragments';
import ConditionalRendering from './examples/09_ConditionalRendering';
import ListRendering from './examples/10_ListRendering';
import PropsDeepDive from './examples/11_PropsDeepDive';
import StateDeepDive from './examples/12_StateDeepDive';
import PropsVsState from './examples/13_PropsVsState';
import EventHandling from './examples/14_EventHandling';
import PreventDefault from './examples/15_PreventDefault';
import PassingParameters from './examples/16_PassingParameters';
import UseStateDeepDive from './examples/17_UseStateDeepDive';
import ControlledVsUncontrolled from './examples/18_ControlledVsUncontrolled';
import CreateReactApp from './examples/19_CreateReactApp';
import ReactVsReactDOM from './examples/20_ReactVsReactDOM';
import DebounceApp from './examples/21_DebounceApp';
import IdempotencyDemo from './examples/22_IdempotencyDemo';
import DataStructureDemo from './examples/23_DataStructure';
import ComponentLifeCycle from './examples/24_ComponentLifeCycle';

// 예제 목록 정의
const examples = [
    { id: 1, title: '01. React란? 주요 특징', component: ReactBasics, difficulty: '⭐ 초급' },
    { id: 2, title: '02. Virtual DOM 동작 원리', component: VirtualDom, difficulty: '⭐⭐ 중급' },
    { id: 3, title: '03. JSX 문법', component: JsxSyntax, difficulty: '⭐ 초급' },
    { id: 4, title: '04. React Element vs Component', component: ElementVsComponent, difficulty: '⭐ 초급' },
    { id: 5, title: '05. 함수 vs 클래스 컴포넌트', component: FunctionVsClass, difficulty: '⭐⭐ 중급' },
    { id: 6, title: '06. 컴포넌트 생성 및 모범 사례', component: ComponentCreation, difficulty: '⭐ 초급' },
    { id: 7, title: '07. JSX 규칙', component: JsxRules, difficulty: '⭐ 초급' },
    { id: 8, title: '08. React Fragment', component: Fragments, difficulty: '⭐ 초급' },
    { id: 9, title: '09. 조건부 렌더링', component: ConditionalRendering, difficulty: '⭐ 초급' },
    { id: 10, title: '10. 리스트 렌더링과 Key', component: ListRendering, difficulty: '⭐⭐ 중급' },
    { id: 11, title: '11. Props 심화', component: PropsDeepDive, difficulty: '⭐⭐ 중급' },
    { id: 12, title: '12. State 심화', component: StateDeepDive, difficulty: '⭐⭐ 중급' },
    { id: 13, title: '13. Props vs State', component: PropsVsState, difficulty: '⭐⭐ 중급' },
    { id: 14, title: '14. 이벤트 처리', component: EventHandling, difficulty: '⭐⭐ 중급' },
    { id: 15, title: '15. preventDefault', component: PreventDefault, difficulty: '⭐⭐ 중급' },
    { id: 16, title: '16. 이벤트 핸들러 파라미터 전달', component: PassingParameters, difficulty: '⭐⭐⭐ 고급' },
    { id: 17, title: '17. useState 훅 심화', component: UseStateDeepDive, difficulty: '⭐⭐ 중급' },
    { id: 18, title: '18. 제어 vs 비제어 컴포넌트', component: ControlledVsUncontrolled, difficulty: '⭐⭐ 중급' },
    { id: 19, title: '19. create-react-app', component: CreateReactApp, difficulty: '⭐ 초급' },
    { id: 20, title: '20. React vs ReactDOM', component: ReactVsReactDOM, difficulty: '⭐⭐ 중급' },
    { id: 21, title: '21. DebounceApp', component: DebounceApp, difficulty: '⭐⭐ 중급' },
    { id: 22, title: '22. IdempotencyDemo', component: IdempotencyDemo, difficulty: '⭐⭐ 중급' },
    { id: 23, title: '23. DataStructureDemo', component: DataStructureDemo, difficulty: '⭐⭐中급' },
    { id: 24, title: '24. ComponentLifeCycle', component: ComponentLifeCycle, difficulty: '⭐⭐中급' }
];

function App() {
    const [activeTab, setActiveTab] = useState(1);

    const ActiveComponent = examples.find(ex => ex.id === activeTab)?.component || ReactBasics;
    const currentExample = examples.find(ex => ex.id === activeTab);

    return (
        <div className="app">
            <header className="app-header">
                <h1>🎯 React 면접 질문 20선 - 실습 예제</h1>
                <p>React 핵심 개념을 직접 코드로 학습하세요</p>
            </header>

            <NavigationTabs
                examples={examples}
                activeTab={activeTab}
                onTabChange={setActiveTab}
            />

            <main className="app-main">
                <div className="example-info">
                    <span className="example-number">질문 {activeTab}</span>
                    <span className="example-title">{currentExample?.title}</span>
                    <span className="example-difficulty">{currentExample?.difficulty}</span>
                </div>

                <div className="example-content fade-in">
                    <ActiveComponent />
                </div>
            </main>

            <footer className="app-footer">
                <p>
                    💡 Tip: 각 예제는 실제 면접에서 설명할 수 있는 수준으로 작성되었습니다.
                    콘솔(F12)에서 로그를 확인하며 학습하세요.
                </p>
            </footer>
        </div>
    );
}

export default App;