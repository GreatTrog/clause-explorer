import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import './activity.css';

export function ActivityHeader({ topic, onBack, children }: { topic: string; onBack: () => void; children?: ReactNode }) {
    const heading = useRef<HTMLHeadingElement>(null);
    useEffect(() => heading.current?.focus({ preventScroll: true }), []);

    return (
        <div className="activity-header">
            <button className="activity-back" type="button" onClick={onBack}>All topics</button>
            <h1 ref={heading} tabIndex={-1}>{topic}</h1>
            {children}
        </div>
    );
}
