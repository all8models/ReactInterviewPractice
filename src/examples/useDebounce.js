// useDebounce.js - 커스텀 훅
import { useCallback, useRef } from 'react';

export function useDebounce(callback, delay, options = { leading: false, trailing: true }) {
    const timerRef = useRef(null);
    const leadingCalledRef = useRef(false);

    return useCallback((...args) => {
        // leading 옵션 처리
        if (options.leading && !timerRef.current) {
            callback(...args);
            leadingCalledRef.current = true;
        } else {
            leadingCalledRef.current = false;
        }

        // 기존 타이머 제거
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        // trailing 실행 예약
        timerRef.current = setTimeout(() => {
            if (options.trailing && !leadingCalledRef.current) {
                callback(...args);
            }
            timerRef.current = null;
        }, delay);
    }, [callback, delay, options.leading, options.trailing]);
}

// 검색 API 시뮬레이션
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
