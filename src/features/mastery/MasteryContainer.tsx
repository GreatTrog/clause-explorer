import React, { useState } from 'react';
import { MASTERY_QUESTIONS, MasteryQuestionType } from '../../data/masteryQuestions';
import type { MasteryQuestion } from '../../data/masteryQuestions';
import { TENSES_MASTERY_QUESTIONS } from '../../data/tensesMastery';
import { VOICE_MASTERY_QUESTIONS } from '../../data/voiceMastery';
import { WORD_CLASSES_MASTERY_QUESTIONS } from '../../data/wordClassesMastery';
import { PUNCTUATION_MASTERY_QUESTIONS } from '../../data/punctuationMastery';
import { APOSTROPHE_OMISSION_MASTERY_QUESTIONS, APOSTROPHE_POSSESSION_MASTERY_QUESTIONS } from '../../data/apostropheMastery';
import { CLAUSE_BOUNDARY_MASTERY_QUESTIONS } from '../../data/clauseBoundaryMastery';
import { COMMA_MASTERY_QUESTIONS } from '../../data/commaMastery';
import { SENTENCE_FUNCTIONS_MASTERY_QUESTIONS } from '../../data/sentenceFunctionsMastery';
import { COORDINATING_CONJUNCTIONS_MASTERY_QUESTIONS } from '../../data/coordinatingConjunctionsMastery';
import { NOUN_PHRASES_MASTERY_QUESTIONS } from '../../data/nounPhrasesMastery';
import { FORMALITY_MASTERY_QUESTIONS } from '../../data/formalityMastery';
import { VOCABULARY_MASTERY_QUESTIONS } from '../../data/vocabularyMastery';
import { DragDropZone } from './DragDropZone';
import { SentenceCompleter } from './SentenceCompleter';
import { TableClassifier } from './TableClassifier';
import { WordInputQuestion } from './WordInputQuestion';
import { WrittenResponse } from './WrittenResponse';
import { MultiSelectSentence } from './MultiSelectSentence';
import { WordBankCompleter } from './WordBankCompleter';
import { PunctuationEditor } from '../practice/PunctuationEditor';
import { ContractionEditor } from '../practice/ContractionEditor';
import { SentenceHighlighter } from '../practice/SentenceHighlighter';
import { FeedbackOverlay } from '../practice/FeedbackOverlay';
import { useGameState } from '../../context/useGameState';
import { FormalityMenu, ModuleSelector, PhraseClauseMenu, VocabularyMenu } from '../../components/ModuleSelector';
import { MarkdownText } from '../../components/MarkdownText';
import { GrammarModule, ClauseType, isFormalityStrand, isPhraseClauseTopic, isVocabularyStrand } from '../../types';

const PUNCTUATION_TOPICS = [
    {
        type: ClauseType.DIRECT_SPEECH,
        icon: '💬',
        title: 'Direct Speech',
        description: 'Master speech marks!',
        questions: PUNCTUATION_MASTERY_QUESTIONS,
    },
    {
        type: ClauseType.APOSTROPHE_OMISSION,
        icon: '✂️',
        title: 'Apostrophes: Omission',
        description: 'Master contractions!',
        questions: APOSTROPHE_OMISSION_MASTERY_QUESTIONS,
    },
    {
        type: ClauseType.APOSTROPHE_POSSESSION,
        icon: '🏠',
        title: 'Apostrophes: Possession',
        description: 'Master ownership!',
        questions: APOSTROPHE_POSSESSION_MASTERY_QUESTIONS,
    },
    {
        type: ClauseType.CLAUSE_BOUNDARIES,
        icon: '⚖️',
        title: 'Clause Boundaries',
        description: 'Master semi-colons, colons & dashes!',
        questions: CLAUSE_BOUNDARY_MASTERY_QUESTIONS,
    },
    {
        type: ClauseType.COMMAS,
        icon: '✍️',
        title: 'Commas',
        description: 'Lists, fronted adverbials and clear meanings',
        questions: COMMA_MASTERY_QUESTIONS,
    },
];

// Simple Fisher-Yates shuffle
function shuffleArray<T>(array: T[]): T[] {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

export const MasteryContainer: React.FC = () => {
    const [selectedModule, setSelectedModule] = useState<GrammarModule | null>(null);
    const [selectedPunctuation, setSelectedPunctuation] = useState<ClauseType | null>(null);
    // Store shuffled questions in state so order persists during render
    const [questions, setQuestions] = useState<MasteryQuestion[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
    const [attempts, setAttempts] = useState(0); // Used to force re-mount on 'Try Again'
    const { updateMasteryScore, incrementStreak, resetStreak } = useGameState();

    // Initialize questions on module selection
    React.useEffect(() => {
        if (selectedModule === GrammarModule.CLAUSES) {
            setQuestions(shuffleArray(MASTERY_QUESTIONS));
            setCurrentIndex(0);
        } else if (selectedModule === GrammarModule.TENSES) {
            setQuestions(shuffleArray(TENSES_MASTERY_QUESTIONS));
            setCurrentIndex(0);
        } else if (selectedModule === GrammarModule.VOICE) {
            setQuestions(shuffleArray(VOICE_MASTERY_QUESTIONS));
            setCurrentIndex(0);
        } else if (selectedModule === GrammarModule.WORD_CLASSES) {
            setQuestions(shuffleArray(WORD_CLASSES_MASTERY_QUESTIONS));
            setCurrentIndex(0);
        } else if (selectedModule === GrammarModule.SENTENCE_FUNCTIONS) {
            setQuestions(shuffleArray(SENTENCE_FUNCTIONS_MASTERY_QUESTIONS));
            setCurrentIndex(0);
        } else if (selectedModule === GrammarModule.COORDINATING_CONJUNCTIONS) {
            setQuestions(shuffleArray(COORDINATING_CONJUNCTIONS_MASTERY_QUESTIONS));
            setCurrentIndex(0);
        } else if (selectedModule === GrammarModule.NOUN_PHRASES) {
            setQuestions(shuffleArray(NOUN_PHRASES_MASTERY_QUESTIONS));
            setCurrentIndex(0);
        } else if (selectedModule === GrammarModule.PUNCTUATION && selectedPunctuation) {
            const topic = PUNCTUATION_TOPICS.find(({ type }) => type === selectedPunctuation);
            setQuestions(shuffleArray(topic?.questions ?? []));
            setCurrentIndex(0);
        }
    }, [selectedModule, selectedPunctuation]);

    if (!selectedModule) {
        return (
            <div className="mastery-container">
                <ModuleSelector onSelect={setSelectedModule} />
            </div>
        );
    }

    if (selectedModule === GrammarModule.PHRASES_CLAUSES_AND_CONJUNCTIONS) {
        return <PhraseClauseMenu onSelect={setSelectedModule} onBack={() => setSelectedModule(null)} />;
    }

    if (selectedModule === GrammarModule.STANDARD_ENGLISH_AND_FORMALITY) {
        return <FormalityMenu onSelect={strand => {
            setSelectedModule(strand);
            setQuestions(shuffleArray(FORMALITY_MASTERY_QUESTIONS[strand]));
        }} onBack={() => setSelectedModule(null)} />;
    }

    if (selectedModule === GrammarModule.VOCABULARY_AND_LANGUAGE_STRATEGIES) {
        return <VocabularyMenu onSelect={strand => {
            setSelectedModule(strand);
            setQuestions(shuffleArray(VOCABULARY_MASTERY_QUESTIONS[strand]));
        }} onBack={() => setSelectedModule(null)} />;
    }

    if (selectedModule === GrammarModule.PUNCTUATION && !selectedPunctuation) {
        return (
            <div className="mastery-container">
                <div className="header-nav" style={{ marginBottom: '1rem', textAlign: 'left' }}>
                    <button onClick={() => setSelectedModule(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)', textDecoration: 'underline', fontWeight: 'bold' }}>← modules</button>
                </div>
                <div className="instruction-card" style={{ textAlign: 'center' }}>
                    <div className="mascot-badge">🏆</div>
                    <h2 style={{ color: 'var(--color-accent)' }}>Choose Punctuation Mastery</h2>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    {PUNCTUATION_TOPICS.map(({ type, icon, title, description }) => (
                        <button
                            key={type}
                            className="cat-btn"
                            onClick={() => setSelectedPunctuation(type)}
                            style={{
                                padding: '1rem',
                                minHeight: '120px',
                                borderRadius: 'var(--radius-lg)',
                                border: '1px solid #e5e7eb',
                                cursor: 'pointer',
                                background: '#ffffff',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                            }}
                        >
                            <div style={{ fontSize: '2.5rem' }}>{icon}</div>
                            <h3 style={{ margin: 0, color: 'var(--color-accent)' }}>{title}</h3>
                            <p style={{ margin: 0, color: '#6b7280' }}>{description}</p>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    const currentQuestion = questions[currentIndex];
    const formalityStrand = isFormalityStrand(selectedModule) ? selectedModule : null;
    let parentModule: GrammarModule | null = null;
    if (formalityStrand) parentModule = GrammarModule.STANDARD_ENGLISH_AND_FORMALITY;
    if (isVocabularyStrand(selectedModule)) parentModule = GrammarModule.VOCABULARY_AND_LANGUAGE_STRATEGIES;
    if (isPhraseClauseTopic(selectedModule)) parentModule = GrammarModule.PHRASES_CLAUSES_AND_CONJUNCTIONS;
    // Check if finished based on the potentially empty questions array to avoid errors
    const isFinished = questions.length > 0 && currentIndex >= questions.length;

    // Safety check if questions haven't loaded yet
    if (questions.length === 0) {
        return <div className="container">Loading...</div>;
    }

    const handleQuestionComplete = (isSuccess: boolean) => {
        if (isSuccess) {
            incrementStreak();
            updateMasteryScore(20); // Higher points for mastery
            setFeedback({ isCorrect: true, message: currentQuestion?.explanation ?? "Masterful!" });
        } else {
            resetStreak();
            let message = currentQuestion?.explanation ?? "Oops! Keep practicing.";
            if (currentQuestion && currentQuestion.type === MasteryQuestionType.TEXT_INPUT && !currentQuestion.explanation) {
                message = `Not quite right. The correct version is:\n\n${currentQuestion.correctAnswer}`;
            } else if (currentQuestion && currentQuestion.type === MasteryQuestionType.PUNCTUATION_EDIT) {
                const displayCorrect = Array.isArray(currentQuestion.correctSentence)
                    ? currentQuestion.correctSentence[0]
                    : currentQuestion.correctSentence;
                message = `Not quite right. The correct version is:\n\n${displayCorrect}`;
            }
            setFeedback({ isCorrect: false, message });
        }
    };

    const handleNext = () => {
        setFeedback(null);
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            // End of the game logic
            // For now just increment to trigger isFinished
            setCurrentIndex(prev => prev + 1);
        }
    };

    const handleTryAgain = () => {
        // Reset feedback to try again
        setFeedback(null);
        setAttempts(prev => prev + 1); // Incrementing forces child re-mount via key
    };

    const leaveRound = (module: GrammarModule | null) => {
        setSelectedModule(module);
        setSelectedPunctuation(null);
        setQuestions([]);
        setCurrentIndex(0);
        setFeedback(null);
        setAttempts(0);
    };

    if (isFinished) {
        return (
            <div className="container" style={{ textAlign: 'center' }}>
                <h2>Mastery Complete! 🏆</h2>
                <div style={{ fontSize: '3rem', margin: '2rem' }}>🎉</div>
                <p>You've mastered this set!</p>
                <button className="btn-primary" onClick={() => leaveRound(parentModule)}>{formalityStrand ? 'Back to Strands' : parentModule ? 'Back to Topics' : 'Back to Modules'}</button>
            </div>
        );
    }

    return (
        <div className="mastery-container">
            <div className="header-info" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                    className="back-link"
                    onClick={() => leaveRound(selectedPunctuation ? GrammarModule.PUNCTUATION : parentModule)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)', textDecoration: 'underline' }}
                >
                    ← {selectedPunctuation ? 'types' : formalityStrand ? 'strands' : parentModule ? 'topics' : 'modules'}
                </button>
                <span className="question-counter">Challenge {currentIndex + 1} / {questions.length}</span>
            </div>

            <div className="instruction-card">
                <div className="mascot-badge">🏆</div>
                <h2>{currentQuestion.instructions}</h2>
                {currentQuestion.question && (
                    <div className="question-prompt" style={{
                        marginTop: '1.5rem',
                        padding: '1.5rem',
                        background: 'white',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                        fontSize: '1.25rem',
                        fontWeight: '500',
                        color: 'var(--color-primary)',
                        border: '1px solid #e5e7eb',
                        maxWidth: '600px',
                        marginInline: 'auto'
                    }}>
                        <MarkdownText text={currentQuestion.question} />
                    </div>
                )}
            </div>

            <div className="game-area" key={`${currentQuestion.id}-${attempts}`}>
                {currentQuestion.type === MasteryQuestionType.SELECT && (
                    <SentenceHighlighter
                        chunks={currentQuestion.chunks}
                        selectedChunkId={null}
                        isAnswered={!!feedback}
                        onSelect={(chunk) => handleQuestionComplete(chunk.isCorrect)}
                    />
                )}

                {currentQuestion.type === MasteryQuestionType.MULTI_SELECT && (
                    <MultiSelectSentence
                        chunks={currentQuestion.chunks}
                        onComplete={handleQuestionComplete}
                        isAnswered={!!feedback}
                    />
                )}

                {currentQuestion.type === MasteryQuestionType.DRAG_DROP && (
                    <DragDropZone
                        question={currentQuestion}
                        onComplete={handleQuestionComplete}
                    />
                )}

                {currentQuestion.type === MasteryQuestionType.COMPLETE && (
                    <SentenceCompleter
                        question={currentQuestion}
                        onComplete={handleQuestionComplete}
                    />
                )}

                {currentQuestion.type === MasteryQuestionType.WORD_BANK && (
                    <WordBankCompleter
                        question={currentQuestion}
                        onComplete={handleQuestionComplete}
                        isAnswered={!!feedback}
                    />
                )}

                {currentQuestion.type === MasteryQuestionType.TABLE && (
                    <TableClassifier
                        question={currentQuestion}
                        onComplete={handleQuestionComplete}
                    />
                )}

                {currentQuestion.type === MasteryQuestionType.TEXT_INPUT && (
                    <WordInputQuestion
                        question={currentQuestion}
                        onComplete={handleQuestionComplete}
                    />
                )}

                {currentQuestion.type === MasteryQuestionType.WRITTEN_RESPONSE && (
                    <WrittenResponse question={currentQuestion} onNext={handleNext} />
                )}

                {currentQuestion.type === MasteryQuestionType.PUNCTUATION_EDIT && (
                    <PunctuationEditor
                        key={currentQuestion.id}
                        originalText={currentQuestion.originalText}
                        correctSentence={currentQuestion.correctSentence}
                        onComplete={handleQuestionComplete}
                    />
                )}

                {currentQuestion.type === MasteryQuestionType.CONTRACTION_EDIT && (
                    <ContractionEditor
                        key={currentQuestion.id}
                        sentence={currentQuestion.sentence}
                        correctAnswer={currentQuestion.correctAnswer}
                        onComplete={handleQuestionComplete}
                    />
                )}
            </div>

            {feedback && (
                <FeedbackOverlay
                    isCorrect={feedback.isCorrect}
                    message={feedback.message}
                    onNext={handleNext}
                    onTryAgain={!feedback.isCorrect ? handleTryAgain : undefined}
                />
            )}

            <style>{`
        .mastery-container {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .instruction-card {
           text-align: center;
        }
        .instruction-card h2 {
           color: var(--color-accent);
        }
        .mascot-badge {
            font-size: 3rem;
        }
      `}</style>
        </div>
    );
};
