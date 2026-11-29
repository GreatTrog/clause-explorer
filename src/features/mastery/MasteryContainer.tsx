import { useState } from 'react';
import { ActivityHeader } from '../../components/ActivityHeader';
import { useGameState } from '../../context/useGameState';
import { MasteryQuestionType } from '../../data/masteryQuestions';
import { getMasteryQuestions } from '../../data/questionBanks';
import { shuffle } from '../../data/shuffle';
import type { Topic } from '../../data/topics';
import { FeedbackOverlay } from '../practice/FeedbackOverlay';
import { MasteryQuestionView } from './MasteryQuestionView';

export function MasteryContainer({ topic, onBack }: { topic: Topic; onBack: () => void }) {
    const [questions] = useState(() => shuffle(getMasteryQuestions(topic)));
    const [currentIndex, setCurrentIndex] = useState(0);
    const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
    const [attempts, setAttempts] = useState(0);
    const { updateMasteryScore, incrementStreak, resetStreak } = useGameState();
    const currentQuestion = questions[currentIndex];

    if (questions.length === 0) {
        return (
            <div className="activity-content">
                <ActivityHeader topic={topic.label} onBack={onBack} />
                <p>No mastery questions are available for this topic yet.</p>
            </div>
        );
    }

    if (!currentQuestion) {
        return (
            <section className="activity-result">
                <h1>Mastery Complete! 🏆</h1>
                <p>You've mastered this set!</p>
                <div className="activity-actions">
                    <button type="button" className="btn-primary" onClick={onBack} autoFocus>All topics</button>
                </div>
            </section>
        );
    }

    const handleQuestionComplete = (isSuccess: boolean) => {
        if (isSuccess) {
            incrementStreak();
            updateMasteryScore(20);
            setFeedback({ isCorrect: true, message: currentQuestion.explanation ?? 'Masterful!' });
        } else {
            resetStreak();
            let message = currentQuestion.explanation ?? 'Oops! Keep practicing.';
            if (currentQuestion.type === MasteryQuestionType.TEXT_INPUT && !currentQuestion.explanation) {
                message = `Not quite right. The correct version is:\n\n${currentQuestion.correctAnswer}`;
            } else if (currentQuestion.type === MasteryQuestionType.PUNCTUATION_EDIT) {
                const answer = Array.isArray(currentQuestion.correctSentence) ? currentQuestion.correctSentence[0] : currentQuestion.correctSentence;
                message = `Not quite right. The correct version is:\n\n${answer}`;
            }
            setFeedback({ isCorrect: false, message });
        }
    };

    const handleNext = () => {
        setFeedback(null);
        setCurrentIndex(index => index + 1);
    };

    return (
        <div className="activity-content mastery-container">
            <ActivityHeader topic={topic.label} onBack={onBack}>
                <p className="activity-counter">Challenge {currentIndex + 1} of {questions.length}</p>
            </ActivityHeader>
            <MasteryQuestionView key={`${currentQuestion.id}-${attempts}`} question={currentQuestion}
                isAnswered={!!feedback} onComplete={handleQuestionComplete} onWrittenResponseNext={handleNext} />
            {feedback && (
                <FeedbackOverlay isCorrect={feedback.isCorrect} message={feedback.message} onNext={handleNext}
                    onTryAgain={feedback.isCorrect ? undefined : () => {
                        setFeedback(null);
                        setAttempts(previous => previous + 1);
                    }} />
            )}
            <style>{`
                .mastery-container .instruction-card { text-align: center; }
                .mastery-container .instruction-card h2 { color: #08775a; }
                .mastery-container .mascot-badge { font-size: 3rem; }
            `}</style>
        </div>
    );
}
