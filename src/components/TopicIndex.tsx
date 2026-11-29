import { useEffect, useRef } from 'react';
import { TOPIC_GROUPS } from '../data/topics';
import type { Topic } from '../data/topics';
import { AppMode } from '../types';
import './topicIndex.css';

interface TopicIndexProps {
    mode: Exclude<AppMode, typeof AppMode.TEST_ME>;
    onSelect: (topic: Topic) => void;
    returnTo?: Topic;
}

export function TopicIndex({ mode, onSelect, returnTo }: TopicIndexProps) {
    const title = useRef<HTMLHeadingElement>(null);
    const lastTopic = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (lastTopic.current) {
            lastTopic.current.focus();
        } else {
            title.current?.focus({ preventScroll: true });
        }
    }, []);

    return (
        <div className="topic-index">
            <h1 id="topic-index-heading" ref={title} tabIndex={-1}>Choose a topic</h1>
            <nav className="topic-groups" aria-labelledby="topic-index-heading">
                {TOPIC_GROUPS.map(group => {
                    const topics = group.overview && mode !== AppMode.PRACTICE
                        ? [group.overview, ...group.topics]
                        : group.topics;
                    return (
                        <section className="topic-group" key={group.label}>
                            <h2>{group.label}</h2>
                            <ul className="topic-list">
                                {topics.map(topic => (
                                    <li key={topic.skill ?? topic.module}>
                                        <button type="button" ref={returnTo === topic ? lastTopic : undefined}
                                            onClick={() => onSelect(topic)}>{topic.label}</button>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    );
                })}
            </nav>
            {mode === AppMode.LEARN && (
                <footer className="topic-index-footer">
                    <a href="https://learningarcade.uk" target="_blank" rel="noopener noreferrer" aria-label="Visit Learning Arcade">
                        <img src="/learning-arcade-badge-light.png" alt="Learning Arcade" width="168" />
                    </a>
                </footer>
            )}
        </div>
    );
}
