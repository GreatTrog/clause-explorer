import React from 'react';
import { ClauseType, GrammarModule } from '../types';

const PHRASES_CLAUSES_AND_CONJUNCTIONS_TITLE = 'Phrases, Clauses and Conjunctions';

interface ModuleSelectorProps {
    onSelect: (module: GrammarModule) => void;
}

export const ModuleSelector: React.FC<ModuleSelectorProps> = ({ onSelect }) => {
    return (
        <TopicMenu title="Select a Topic">
            <button
                className="module-card clauses"
                onClick={() => onSelect(GrammarModule.PHRASES_CLAUSES_AND_CONJUNCTIONS)}
            >
                <div className="icon" aria-hidden="true">🧩</div>
                <h3>{PHRASES_CLAUSES_AND_CONJUNCTIONS_TITLE}</h3>
                <p>Master sentence structures!</p>
            </button>

            <button
                className="module-card tenses"
                onClick={() => onSelect(GrammarModule.TENSES)}
            >
                <div className="icon">⏳</div>
                <h3>Tenses</h3>
                <p>Past, Present, and Future!</p>
            </button>

            <button
                className="module-card voice"
                onClick={() => onSelect(GrammarModule.VOICE)}
            >
                <div className="icon">📢</div>
                <h3>Active & Passive</h3>
                <p>Who is doing the action?</p>
            </button>

            <button
                className="module-card words"
                onClick={() => onSelect(GrammarModule.WORD_CLASSES)}
            >
                <div className="icon">📝</div>
                <h3>Word Classes</h3>
                <p>Nouns, Verbs, Adjectives...</p>
            </button>

            <button
                className="module-card punctuation"
                onClick={() => onSelect(GrammarModule.PUNCTUATION)}
            >
                <div className="icon">💬</div>
                <h3>Punctuation</h3>
                <p>Speech marks, commas & more!</p>
            </button>

            <button
                className="module-card sentence-functions"
                onClick={() => onSelect(GrammarModule.SENTENCE_FUNCTIONS)}
            >
                <div className="icon" aria-hidden="true">❓</div>
                <h3>Functions of Sentences</h3>
                <p>Statements, questions, commands and exclamations</p>
            </button>
        </TopicMenu>
    );
};

const CLAUSE_PRACTICE_TOPICS = [
    { type: ClauseType.MAIN, icon: '👑', title: 'Main Clauses', description: 'The boss sentences!' },
    { type: ClauseType.SUBORDINATE, icon: '🤝', title: 'Subordinate Clauses', description: 'The helper sentences!' },
    { type: ClauseType.RELATIVE, icon: '🔍', title: 'Relative Clauses', description: 'The descriptive sentences!' },
    { type: ClauseType.CONJUNCTION, icon: '🔗', title: 'Subordinating Conjunctions', description: 'Spot the joining words!' },
    { type: ClauseType.PRONOUN, icon: '☝️', title: 'Relative Pronouns', description: 'Who, which, that?' },
];

interface PhraseClauseMenuProps extends ModuleSelectorProps {
    onBack: () => void;
    onSelectClause?: (type: ClauseType) => void;
}

export const PhraseClauseMenu: React.FC<PhraseClauseMenuProps> = ({ onSelect, onBack, onSelectClause }) => (
    <TopicMenu title={PHRASES_CLAUSES_AND_CONJUNCTIONS_TITLE} onBack={onBack}>
        {onSelectClause ? CLAUSE_PRACTICE_TOPICS.map(({ type, icon, title, description }) => (
            <button key={type} className="module-card clauses" onClick={() => onSelectClause(type)}>
                <div className="icon" aria-hidden="true">{icon}</div>
                <h3>{title}</h3>
                <p>{description}</p>
            </button>
        )) : (
            <button className="module-card clauses" onClick={() => onSelect(GrammarModule.CLAUSES)}>
                <div className="icon" aria-hidden="true">🧩</div>
                <h3>Clauses and Subordinating Conjunctions</h3>
                <p>Main, subordinate and relative clauses</p>
            </button>
        )}

        <button className="module-card coordinating-conjunctions" onClick={() => onSelect(GrammarModule.COORDINATING_CONJUNCTIONS)}>
            <div className="icon" aria-hidden="true">🔗</div>
            <h3>Co-ordinating Conjunctions</h3>
            <p>Join words, phrases and clauses</p>
        </button>

        <button className="module-card noun-phrases" onClick={() => onSelect(GrammarModule.NOUN_PHRASES)}>
            <div className="icon" aria-hidden="true">🔎</div>
            <h3>Noun Phrases</h3>
            <p>Find nouns and the words that go with them</p>
        </button>
    </TopicMenu>
);

interface TopicMenuProps {
    title: string;
    onBack?: () => void;
    children: React.ReactNode;
}

const TopicMenu: React.FC<TopicMenuProps> = ({ title, onBack, children }) => (
    <div className="module-selector">
        {onBack && <button className="module-back" onClick={onBack}>← Back to Modules</button>}
        <h2>{title}</h2>
        <div className="modules-grid">{children}</div>
        <style>{`
            .module-selector {
                text-align: center;
                display: flex;
                flex-direction: column;
                gap: 2rem;
                max-width: 800px;
                margin: 0 auto;
            }

            .module-back {
                align-self: flex-start;
                background: none;
                color: var(--color-primary);
                font-weight: bold;
                text-decoration: underline;
            }

            .modules-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
                gap: 2rem;
                padding: 1rem;
            }

            .module-card {
                background: white;
                border: none;
                border-radius: var(--radius-lg);
                padding: 2rem;
                cursor: pointer;
                transition: all 0.2s;
                box-shadow: var(--shadow-md);
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 1rem;
                text-align: center;
            }

            .module-card:hover {
                transform: translateY(-5px);
                box-shadow: var(--shadow-pop);
            }

            .module-card .icon {
                font-size: 3rem;
            }

            .module-card h3 {
                font-size: 1.5rem;
                color: var(--color-primary);
                margin: 0;
            }

            .module-card p {
                color: var(--color-text-muted);
                margin: 0;
            }

            /* Module specific highlights */
            .module-card.clauses:hover { border-bottom: 4px solid var(--color-primary); }
            .module-card.tenses:hover { border-bottom: 4px solid var(--color-secondary); }
            .module-card.voice:hover { border-bottom: 4px solid #EC4899; }
            .module-card.words:hover { border-bottom: 4px solid #8B5CF6; }
            .module-card.punctuation:hover { border-bottom: 4px solid #F59E0B; }
            .module-card.sentence-functions:hover { border-bottom: 4px solid #0D9488; }
            .module-card.coordinating-conjunctions:hover { border-bottom: 4px solid #0369A1; }
            .module-card.noun-phrases:hover { border-bottom: 4px solid #9333EA; }
        `}</style>
    </div>
);
