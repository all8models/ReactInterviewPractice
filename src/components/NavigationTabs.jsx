import React, { useState, useRef, useEffect } from 'react';
import './NavigationTabs.css';

const NavigationTabs = ({ examples, activeTab, onTabChange }) => {
    const [showSearch, setShowSearch] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const searchRef = useRef(null);

    const filteredExamples = examples.filter(ex =>
        ex.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setShowSearch(false);
                setSearchTerm('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="navigation-tabs">
            <div className="tabs-header">
                <div className="tabs-scroll">
                    {examples.map(ex => (
                        <button
                            key={ex.id}
                            className={`tab-button ${activeTab === ex.id ? 'active' : ''}`}
                            onClick={() => onTabChange(ex.id)}
                            title={ex.title}
                        >
                            <span className="tab-number">{ex.id}</span>
                            <span className="tab-title">{ex.title.substring(0, 15)}</span>
                        </button>
                    ))}
                </div>

                <div className="tabs-controls">
                    <button
                        className="search-button"
                        onClick={() => setShowSearch(!showSearch)}
                        title="검색"
                    >
                        🔍
                    </button>

                    <select
                        value={activeTab}
                        onChange={(e) => onTabChange(Number(e.target.value))}
                        className="mobile-select"
                    >
                        {examples.map(ex => (
                            <option key={ex.id} value={ex.id}>
                                {ex.id}. {ex.title}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {showSearch && (
                <div className="search-panel" ref={searchRef}>
                    <input
                        type="text"
                        placeholder="예제 검색..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        autoFocus
                    />
                    {searchTerm && (
                        <div className="search-results">
                            {filteredExamples.map(ex => (
                                <div
                                    key={ex.id}
                                    className="search-result-item"
                                    onClick={() => {
                                        onTabChange(ex.id);
                                        setShowSearch(false);
                                        setSearchTerm('');
                                    }}
                                >
                                    <span className="result-number">{ex.id}</span>
                                    <span className="result-title">{ex.title}</span>
                                    <span className="result-difficulty">{ex.difficulty}</span>
                                </div>
                            ))}
                            {filteredExamples.length === 0 && (
                                <div className="search-no-results">검색 결과가 없습니다.</div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default NavigationTabs;