import React, { useState, useId } from 'react';

interface PunctuationEditorProps {
    originalText: string;
    correctSentence: string | string[];
    editCapitalisation?: boolean;
    onComplete: (isCorrect: boolean) => void;
}

export const PunctuationEditor: React.FC<PunctuationEditorProps> = ({ originalText, correctSentence, editCapitalisation, onComplete }) => {
    const [userInput, setUserInput] = useState(originalText);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const editorId = useId();

    const handleSubmit = () => {
        const normalizePunctuation = (text: string) => {
            return text
                .replace(/[—–]/g, '-') // Normalize dashes to hyphens
                .replace(/\s*([;:-])\s*/g, '$1') // Remove spaces around ; : -
                .trim();
        };

        const cleanUser = normalizePunctuation(userInput);
        const correctAnswers = Array.isArray(correctSentence) ? correctSentence : [correctSentence];

        const isCorrect = correctAnswers.some(ans => cleanUser === normalizePunctuation(ans));

        setIsCorrect(isCorrect);
        setIsSubmitted(true);
        onComplete(isCorrect);
    };

    // Safety: Check if words were changed
    const wordsChanged = () => {
        const normalize = (t: string) => t.toLowerCase().replace(/[^\w]/g, '');

        // Filter out segments that contain no word characters (like standalone dashes/punctuation)
        const userWords = userInput.split(/\s+/).filter(w => normalize(w).length > 0);
        const originalWords = originalText.split(/\s+/).filter(w => normalize(w).length > 0);

        if (userWords.length !== originalWords.length) return true;

        for (let i = 0; i < userWords.length; i++) {
            const u = normalize(userWords[i]);
            const o = normalize(originalWords[i]);

            if (u !== o) {
                // Allow adding an 's' if it follows an apostrophe
                if (u === o + 's' && userWords[i].includes("'")) {
                    continue;
                }
                return true;
            }
        }
        return false;
    };

    return (
        <div className="punctuation-editor">
            <div className="editor-card">
                <label className="instruction-mini" htmlFor={editorId}>
                    {editCapitalisation ? 'Edit the text below. Keep the same words.' : 'Edit the text below to use correct punctuation.'}
                </label>
                <textarea
                    id={editorId}
                    autoFocus
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    disabled={isSubmitted}
                    rows={Math.max(2, originalText.split('\n').length)}
                    className={`editor-input ${isCorrect === true ? 'correct' : isCorrect === false ? 'incorrect' : ''}`}
                    autoCapitalize={editCapitalisation ? 'off' : undefined}
                    autoCorrect={editCapitalisation ? 'off' : undefined}
                    spellCheck={false}
                />

                {wordsChanged() && (
                    <p className="warning-text">
                        {editCapitalisation
                            ? '⚠️ It looks like you changed some words! Only change capital letters and punctuation.'
                            : '⚠️ It looks like you changed some words! Only change the punctuation.'}
                    </p>
                )}

                {!isSubmitted && (
                    <button
                        className="btn-primary"
                        onClick={handleSubmit}
                        disabled={userInput === originalText}
                    >
                        Check Punctuation
                    </button>
                )}
            </div>

            {/* feedback-diff removed as it is now shown in the central FeedbackOverlay */}

            <style>{`
                .punctuation-editor {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                    width: 100%;
                    max-width: 600px;
                    margin: 1rem auto;
                }
                .editor-card {
                    background: #f8fafc;
                    padding: 1.5rem;
                    border-radius: var(--radius-lg);
                    border: 2px dashed #cbd5e1;
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }
                .instruction-mini {
                    font-size: 0.9rem;
                    color: var(--color-text-muted);
                    margin: 0;
                }
                .editor-input {
                    width: 100%;
                    min-height: 80px;
                    font-size: 1.25rem;
                    line-height: 1.6;
                    padding: 0.75rem;
                    border-radius: var(--radius-md);
                    border: 2px solid #e2e8f0;
                    font-family: inherit;
                    resize: vertical;
                    transition: border-color 0.2s;
                }
                .editor-input:focus {
                    outline: none;
                    border-color: var(--color-primary);
                }
                .editor-input.correct {
                    border-color: #10b981;
                    background: #f0fdf4;
                }
                .editor-input.incorrect {
                    border-color: #ef4444;
                    background: #fef2f2;
                }
                .warning-text {
                    color: #b45309;
                    font-size: 0.85rem;
                    margin: 0;
                }
                .feedback-diff {
                    animation: fadeIn 0.3s ease;
                    text-align: center;
                }
                .correct-display {
                    background: #f0fdf4;
                    padding: 1rem;
                    border-radius: var(--radius-md);
                    border: 1px solid #86efac;
                    color: #166534;
                    font-size: 1.25rem;
                    margin-top: 0.5rem;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};
