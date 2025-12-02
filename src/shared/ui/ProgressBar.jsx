/**
 * Индикатор прогресса.
 * value: число 0–100 (округляйте до целого выше по дереву).
 * label: опциональная подпись справа.
 */
export default function ProgressBar({ value = 0, label }) {
    const v = Number.isFinite(value)
        ? Math.min(100, Math.max(0, Math.round(value)))
        : 0;

    return (
        <div
            className="progress"
            role="progressbar"
            aria-valuenow={v}
            aria-valuemin={0}
            aria-valuemax={100}
        >
            <div className="progress__bar" style={{ width: `${v}%` }} />
            {label && <div className="progress__label">{label}</div>}
        </div>
    );
}