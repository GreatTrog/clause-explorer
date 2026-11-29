import { Fragment, useState } from 'react';
import type { WordBankQuestion } from '../../data/masteryQuestions';

interface WordBankCompleterProps {
    question: WordBankQuestion;
    onComplete: (isCorrect: boolean) => void;
    isAnswered: boolean;
}

export function WordBankCompleter({ question, onComplete, isAnswered }: WordBankCompleterProps) {
    const [selections, setSelections] = useState(() => question.answers.map(() => ''));

    return (
        <form className="word-bank-completer" onSubmit={event => {
            event.preventDefault();
            if (!isAnswered && selections.every(Boolean)) {
                onComplete(question.answers.every((word, index) => word === selections[index]));
            }
        }}>
            {question.wordBank && (
                <div className="word-bank-words" role="group" aria-label="Word bank">{question.wordBank.join(' · ')}</div>
            )}
            <p className="word-bank-sentence">
                {question.sentenceParts[0]}
                {question.sentenceParts.slice(1).map((part, index) => (
                    <Fragment key={index}>
                        <select
                            aria-label={`Gap ${index + 1}`}
                            value={selections[index]}
                            disabled={isAnswered}
                            onChange={event => {
                                const word = event.target.value;
                                setSelections(previous => previous.map((choice, gap) => gap === index ? word : choice));
                            }}
                        >
                            <option value="">Choose</option>
                            {(question.wordBank ?? question.gapChoices[index]).map(word => (
                                <option key={word} value={word} disabled={!!question.wordBank && selections.includes(word) && selections[index] !== word}>
                                    {word}
                                </option>
                            ))}
                        </select>
                        {part}
                    </Fragment>
                ))}
            </p>
            <button type="submit" className="btn-primary" disabled={isAnswered || !selections.every(Boolean)}>Check Answers</button>

            <style>{`
                .word-bank-completer {
                    display: grid;
                    justify-items: center;
                    gap: 1.5rem;
                    padding: 2rem;
                    background: white;
                    border-radius: var(--radius-lg);
                    box-shadow: var(--shadow-md);
                    text-align: center;
                }
                .word-bank-words {
                    margin: 0;
                    padding: 0.4rem 1rem;
                    background: var(--color-background);
                    border-radius: var(--radius-md);
                    font-weight: 700;
                }
                .word-bank-sentence {
                    margin: 0;
                    font-size: 1.25rem;
                    line-height: 2.5;
                }
                .word-bank-sentence select {
                    padding: 0.25rem;
                    border: 1px solid var(--color-primary);
                    border-radius: var(--radius-sm);
                    color: var(--color-text-main);
                    background: white;
                    font: inherit;
                }
                .word-bank-completer button:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }
            `}</style>
        </form>
    );
}
