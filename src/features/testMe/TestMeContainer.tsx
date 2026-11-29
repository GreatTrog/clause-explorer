import { useEffect, useRef, useState } from 'react';
import { MasteryQuestionView } from '../mastery/MasteryQuestionView';
import { FeedbackOverlay } from '../practice/FeedbackOverlay';
import { PracticeQuestionView } from '../practice/PracticeQuestionView';
import { drawTestQuestions, TEST_QUESTION_COUNT, TEST_SIZES } from './testQuestions';
import type { TestQuestion } from './testQuestions';
import './testMe.css';

interface TestQuestionProps {
    item: TestQuestion;
    number: number;
    total: number;
    onNext: (correct: boolean) => void;
}

function TestRoundQuestion({ item, number, total, onNext }: TestQuestionProps) {
    const [correct, setCorrect] = useState<boolean | null>(null);
    const progressHeading = useRef<HTMLHeadingElement>(null);
    useEffect(() => progressHeading.current?.focus(), []);

    const onComplete = (result: boolean) => setCorrect(previous => previous ?? result);
    const nextLabel = number === total ? 'See Results' : 'Next Question';

    return (
        <div className="test-round">
            <div className="test-progress">
                <h1 ref={progressHeading} tabIndex={-1}>Question {number} of {total}</h1>
                <progress value={number - 1} max={total} aria-label="Questions completed" />
            </div>

            {item.source === 'practice' ? (
                <PracticeQuestionView question={item.question} isAnswered={correct !== null} onComplete={onComplete}
                    showTaskAboveChoices showMascot={false} />
            ) : (
                <MasteryQuestionView question={item.question} isAnswered={correct !== null} onComplete={onComplete} showBadge={false} />
            )}

            {correct !== null && (
                <FeedbackOverlay isCorrect={correct} message={item.question.explanation ?? ''}
                    onNext={() => onNext(correct)}
                    nextLabel={nextLabel} />
            )}
        </div>
    );
}

export function TestMeContainer({ onHome }: { onHome: () => void }) {
    const [questions, setQuestions] = useState<TestQuestion[] | null>(null);
    const [answers, setAnswers] = useState<boolean[]>([]);
    const panelHeading = useRef<HTMLHeadingElement>(null);
    const currentQuestion = questions?.[answers.length];
    useEffect(() => {
        if (!currentQuestion) panelHeading.current?.focus();
    }, [currentQuestion]);

    if (!questions) {
        return (
            <section className="test-me-container card test-panel">
                <h1 ref={panelHeading} tabIndex={-1}>Test Me</h1>
                <p>Choose a test length. Questions come from across Practice and Mastery.</p>
                <div className="test-sizes" role="group" aria-label="Test length">
                    {TEST_SIZES.map(size => (
                        <button className="test-size" key={size} disabled={size > TEST_QUESTION_COUNT}
                            onClick={() => setQuestions(drawTestQuestions(size))}>
                            {size} questions
                        </button>
                    ))}
                </div>
                {TEST_QUESTION_COUNT < TEST_SIZES[0] && <p>There are too few questions for a test right now.</p>}
            </section>
        );
    }

    if (currentQuestion) {
        return (
            <section className="test-me-container">
                <TestRoundQuestion key={answers.length} item={currentQuestion} number={answers.length + 1} total={questions.length}
                    onNext={correct => setAnswers(previous => previous.length === answers.length ? [...previous, correct] : previous)} />
            </section>
        );
    }

    const correct = answers.filter(Boolean).length;

    return (
        <section className="test-me-container card test-panel">
            <h1 ref={panelHeading} tabIndex={-1}>Test Complete</h1>
            <p className="test-score">{correct} out of {answers.length} correct</p>
            <div className="test-actions">
                <button className="btn-primary" onClick={() => {
                    setAnswers([]);
                    setQuestions(null);
                }}>Take Another Test</button>
                <button className="btn-secondary" onClick={onHome}>Back to Home</button>
            </div>
        </section>
    );
}
