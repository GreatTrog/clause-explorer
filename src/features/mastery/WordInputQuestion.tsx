import React, { useState, useRef, useEffect } from 'react';
import type { TextInputQuestion } from '../../data/masteryQuestions';

interface WordInputQuestionProps {
    question: TextInputQuestion;
    onComplete: (isSuccess: boolean) => void;
}

export const WordInputQuestion: React.FC<WordInputQuestionProps> = ({ question, onComplete }) => {
    const [input, setInput] = useState('');
    const [status, setStatus] = useState<'IDLE' | 'CORRECT' | 'INCORRECT'>('IDLE');
    const feedbackTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    useEffect(() => () => clearTimeout(feedbackTimer.current), []);

    const handleSubmit = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (status !== 'IDLE') return;

        const cleanInput = question.fullSentence || question.caseInsensitive
            ? input.trim().replace(/\s+/g, ' ')
            : input.trim();
        const cleanAnswer = question.correctAnswer.trim();
        const isCorrect = question.caseInsensitive
            ? cleanInput.toLowerCase() === cleanAnswer.toLowerCase()
            : cleanInput === cleanAnswer;

        if (isCorrect) {
            setStatus('CORRECT');
            feedbackTimer.current = setTimeout(() => onComplete(true), 1500);
        } else {
            setStatus('INCORRECT');
            feedbackTimer.current = setTimeout(() => onComplete(false), 2000); // Give time to see the error state
        }
    };

    const inputProps = {
        autoFocus: true,
        value: input,
        onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setInput(event.target.value),
        className: `word-input ${status.toLowerCase()}`,
        placeholder: question.promptLabel || 'type here...',
        'aria-label': question.promptLabel ?? 'Answer',
        disabled: status !== 'IDLE',
        autoCorrect: 'off',
        autoCapitalize: question.fullSentence ? 'sentences' : 'off',
        spellCheck: false,
    };

    return (
        <div className={question.multiline ? 'word-input-game multiline-answer' : 'word-input-game'}>
            <div className="sentence-container">
                {question.sentenceBefore && <span className="sentence-part">{question.sentenceBefore}</span>}
                <form onSubmit={handleSubmit} className={question.fullSentence ? 'input-form full-sentence' : 'input-form'}>
                    {question.multiline ? (
                        <textarea {...inputProps} rows={3} onKeyDown={event => {
                            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                                event.preventDefault();
                                if (input.trim()) handleSubmit();
                            }
                        }} />
                    ) : <input {...inputProps} type="text" />}
                </form>
                {question.sentenceAfter && <span className="sentence-part">{question.sentenceAfter}</span>}
            </div>

            {status === 'INCORRECT' && (
                <div className="feedback-message">
                    Not quite! <br />
                    You typed: <strong>{input}</strong> <br />
                    Correct: <strong>{question.correctAnswer}</strong>
                </div>
            )}

            {status === 'CORRECT' && (
                <div className="feedback-message correct">
                    Spot on! ✨
                </div>
            )}

            {status === 'IDLE' && (
                <button
                    className="btn-primary"
                    onClick={() => handleSubmit()}
                    disabled={input.length === 0}
                >
                    Check Answer
                </button>
            )}

            <style>{`
                .word-input-game {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 2rem;
                    padding: 2rem;
                    background: white;
                    border-radius: var(--radius-lg);
                    box-shadow: var(--shadow-sm);
                }

                .sentence-container {
                    font-size: 1.5rem;
                    line-height: 2.5rem;
                    text-align: center;
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    align-items: baseline;
                    gap: 0.5rem;
                }

                .input-form {
                    display: inline-block;
                }

                .word-input {
                    font-size: 1.5rem;
                    padding: 0.25rem 0.5rem;
                    border: 2px solid #D1D5DB;
                    border-radius: var(--radius-sm);
                    width: 150px;
                    text-align: center;
                    font-family: inherit;
                    color: var(--color-text-main);
                    outline: none;
                    transition: all 0.2s;
                    background: #F9FAFB;
                }

                .word-input:focus {
                    border-color: var(--color-primary);
                    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
                }

                .full-sentence,
                .full-sentence .word-input {
                    width: 100%;
                }

                .multiline-answer {
                    padding: clamp(1rem, 4vw, 2rem);
                }

                .multiline-answer .sentence-container,
                .multiline-answer .input-form {
                    width: 100%;
                }

                .multiline-answer textarea.word-input {
                    display: block;
                    box-sizing: border-box;
                    width: 100%;
                    padding: 0.75rem;
                    font-size: clamp(1rem, 3vw, 1.5rem);
                    line-height: 1.5;
                    text-align: left;
                    resize: vertical;
                    transition: border-color 0.2s, box-shadow 0.2s;
                }

                .word-input.correct {
                    border-color: #10B981;
                    background-color: #ECFDF5;
                    color: #065F46;
                }

                .word-input.incorrect {
                    border-color: #EF4444;
                    background-color: #FEF2F2;
                    color: #991B1B;
                }
                
                .feedback-message {
                    font-size: 1.1rem;
                    color: #EF4444;
                    background: #FEF2F2;
                    padding: 1rem;
                    border-radius: var(--radius-md);
                    border: 1px solid #FECACA;
                    text-align: center;
                    animation: fadeIn 0.3s ease;
                }
                
                .feedback-message.correct {
                    color: #065F46;
                    background: #ECFDF5;
                    border-color: #A7F3D0;
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                /* Placeholder styling */
                .word-input::placeholder {
                    color: #9CA3AF;
                    font-size: 1rem;
                    font-style: italic;
                }
            `}</style>
        </div>
    );
};
