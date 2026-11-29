import { useState } from 'react';
import { ActivityHeader } from '../../components/ActivityHeader';
import { useGameState } from '../../context/useGameState';
import { getPracticeQuestions } from '../../data/questionBanks';
import { shuffle } from '../../data/shuffle';
import type { Topic } from '../../data/topics';
import { GrammarModule } from '../../types';
import { FeedbackOverlay } from './FeedbackOverlay';
import { PracticeQuestionView } from './PracticeQuestionView';
import type { PracticeAnswerKind } from './PracticeQuestionView';

interface PracticeContainerProps {
    topic: Topic;
    onBack: () => void;
    onHome: () => void;
    onMastery: () => void;
}

export function PracticeContainer({ topic, onBack, onHome, onMastery }: PracticeContainerProps) {
    const [questions] = useState(() => shuffle(getPracticeQuestions(topic)).map(question => question.options
        ? { ...question, options: shuffle(question.options) }
        : question));
    const [currentIndex, setCurrentIndex] = useState(0);
    const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
    const [attempt, setAttempt] = useState(0);
    const game = useGameState();
    const question = questions[currentIndex];

    if (questions.length === 0) {
        return (
            <div className="activity-content">
                <ActivityHeader topic={topic.label} onBack={onBack} />
                <p>No practice questions are available for this topic yet.</p>
            </div>
        );
    }

    if (!question) {
        return (
            <section className="activity-result" aria-labelledby="practice-complete-heading">
                <h1 id="practice-complete-heading">Practice Complete! 🎉</h1>
                <p>{topic.label}</p>
                <div className="activity-actions">
                    <button type="button" className="btn-primary" onClick={onMastery} autoFocus
                        aria-describedby="practice-complete-heading">Continue to Mastery</button>
                    <button type="button" className="activity-secondary" onClick={onHome}>Main Menu</button>
                </div>
            </section>
        );
    }

    const showTaskAboveChoices = !topic.skill || topic.module === GrammarModule.SENTENCE_FUNCTIONS;

    const awardPoints = () => {
        const points = 10;
        switch (topic.module) {
            case GrammarModule.CLAUSES:
                if (topic.skill) game.updatePracticeScore(topic.skill, points);
                break;
            case GrammarModule.TENSES:
                if (topic.skill) game.updateTenseScore(topic.skill, points);
                break;
            case GrammarModule.VOICE:
                if (topic.skill) game.updateVoiceScore(topic.skill, points);
                break;
            case GrammarModule.WORD_CLASSES:
                if (topic.skill) game.updateWordClassScore(topic.skill, points);
                break;
            case GrammarModule.PUNCTUATION:
                game.updatePunctuationScore(topic.skill, points);
                break;
            case GrammarModule.SENTENCE_FUNCTIONS:
                game.updateSentenceFunctionsScore(points);
                break;
            default:
                game.updateModulePracticeScore(topic.module, points);
        }
    };

    const handleAnswer = (isCorrect: boolean, kind: PracticeAnswerKind) => {
        if (isCorrect) {
            game.incrementStreak();
            awardPoints();
        } else {
            game.resetStreak();
        }

        let message: string;
        switch (kind) {
            case 'punctuation': {
                const answer = Array.isArray(question.correctSentence) ? question.correctSentence[0] : question.correctSentence;
                message = isCorrect ? (question.editCapitalisation ? question.explanation ?? 'Correct! Well done.' : 'Perfect punctuation! ✨')
                    : `Not quite right. The correct version is:\n\n${answer}`;
                break;
            }
            case 'contraction': {
                const answer = Array.isArray(question.correctAnswer) ? question.correctAnswer[0] : question.correctAnswer;
                message = isCorrect ? (question.explanation ?? 'Great contraction! ✍️')
                    : (question.hint ?? `Not quite right. The correct contraction is: ${answer}`);
                break;
            }
            default:
                message = isCorrect ? (showTaskAboveChoices ? question.explanation : undefined) ?? 'Correct! Well done.'
                    : question.hint ?? 'Not quite right. Try again!';
        }
        setFeedback({ isCorrect, message });
    };

    return (
        <div className="activity-content practice-container">
            <ActivityHeader topic={topic.label} onBack={onBack}>
                <p className="activity-counter">Question {currentIndex + 1} of {questions.length}</p>
            </ActivityHeader>
            <PracticeQuestionView key={`${question.id}-${attempt}`} question={question} isAnswered={!!feedback}
                showTaskAboveChoices={showTaskAboveChoices} onComplete={handleAnswer} />
            {feedback && (
                <FeedbackOverlay isCorrect={feedback.isCorrect} message={feedback.message}
                    onNext={() => {
                        setFeedback(null);
                        setCurrentIndex(index => index + 1);
                    }}
                    onTryAgain={feedback.isCorrect ? undefined : () => {
                        setFeedback(null);
                        setAttempt(previous => previous + 1);
                    }} />
            )}
            <style>{`
                .practice-container .instruction-card {
                    text-align: center;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 1rem;
                }
                .practice-container .instruction-card h2 {
                    color: var(--color-primary);
                    font-size: clamp(1.4rem, 3.5vw, 1.8rem);
                }
                .practice-container .mascot-helper { font-size: 2.5rem; }
            `}</style>
        </div>
    );
}
