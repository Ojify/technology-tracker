import { useState } from "react";

export default function useLocalStorage(key, initialValue) {
    const [stored, setStored] = useState(() => {
        try {
            const raw = window.localStorage.getItem(key);
            return raw ? JSON.parse(raw) : initialValue;
        } catch (e) {
            console.error("LocalStorage read error:", e);
            return initialValue;
        }
    });

    const setValue = (valueOrFn) => {
        try {
            const next = typeof valueOrFn === "function" ? valueOrFn(stored) : valueOrFn;
            setStored(next);
            window.localStorage.setItem(key, JSON.stringify(next));
        } catch (e) {
            console.error("LocalStorage write error:", e);
        }
    };

    return [stored, setValue];
}