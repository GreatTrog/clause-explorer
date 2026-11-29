import React, { useState } from 'react';
import { PRACTICE_QUESTIONS } from '../../data/practiceQuestions';
import { TENSES_PRACTICE_QUESTIONS } from '../../data/tensesPractice';
import { VOICE_PRACTICE_QUESTIONS } from '../../data/voicePractice';
import { WORD_CLASSES_PRACTICE_QUESTIONS } from '../../data/wordClassesPractice';
import { PUNCTUATION_PRACTICE_QUESTIONS } from '../../data/punctuationPractice';
import { APOSTROPHE_PRACTICE_QUESTIONS } from '../../data/apostrophePractice';
import { CLAUSE_BOUNDARY_PRACTICE_QUESTIONS } from '../../data/clauseBoundaryPractice';
import { COMMA_PRACTICE_QUESTIONS } from '../../data/commaPractice';
import { SENTENCE_FUNCTIONS_PRACTICE_QUESTIONS } from '../../data/sentenceFunctionsPractice';
import { COORDINATING_CONJUNCTIONS_PRACTICE_QUESTIONS } from '../../data/coordinatingConjunctionsPractice';
import { NOUN_PHRASES_PRACTICE_QUESTIONS } from '../../data/nounPhrasesPractice';
import { FORMALITY_PRACTICE_QUESTIONS } from '../../data/formalityPractice';
import { VOCABULARY_PRACTICE_QUESTIONS } from '../../data/vocabularyPractice';
import type { Chunk, PracticeQuestionContent } from '../../data/practiceQuestions';
import { SentenceHighlighter } from './SentenceHighlighter';
import { FeedbackOverlay } from './FeedbackOverlay';
import { useGameState } from '../../context/useGameState';
import { ClauseType, GrammarModule, TenseType, VoiceType, WordClassType, isFormalityStrand, isVocabularyStrand } from '../../types';
import { FormalityMenu, ModuleSelector, PhraseClauseMenu, VocabularyMenu } from '../../components/ModuleSelector';
import { MultipleChoiceQuestion } from '../../components/MultipleChoiceQuestion';
import { PunctuationEditor } from './PunctuationEditor';
import { ContractionEditor } from './ContractionEditor';

const DIRECT_PRACTICE_QUESTIONS: Partial<Record<GrammarModule, PracticeQuestionContent[]>> = {
    [GrammarModule.SENTENCE_FUNCTIONS]: SENTENCE_FUNCTIONS_PRACTICE_QUESTIONS,
    [GrammarModule.COORDINATING_CONJUNCTIONS]: COORDINATING_CONJUNCTIONS_PRACTICE_QUESTIONS,
    [GrammarModule.NOUN_PHRASES]: NOUN_PHRASES_PRACTICE_QUESTIONS,
    ...FORMALITY_PRACTICE_QUESTIONS,
    ...VOCABULARY_PRACTICE_QUESTIONS,
};

const PUNCTUATION_QUESTIONS = [
    ...PUNCTUATION_PRACTICE_QUESTIONS,
    ...APOSTROPHE_PRACTICE_QUESTIONS,
    ...CLAUSE_BOUNDARY_PRACTICE_QUESTIONS,
    ...COMMA_PRACTICE_QUESTIONS,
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

export const PracticeContainer: React.FC = () => {
    const [selectedModule, setSelectedModule] = useState<GrammarModule | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<ClauseType | null>(null);
    const [selectedTense, setSelectedTense] = useState<TenseType | null>(null);
    const [selectedVoice, setSelectedVoice] = useState<VoiceType | null>(null);
    const [selectedWordClass, setSelectedWordClass] = useState<WordClassType | null>(null);
    const [selectedPunctuation, setSelectedPunctuation] = useState<ClauseType | null>(null);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedChunk, setSelectedChunk] = useState<Chunk | null>(null);
    const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
    const [shuffledQuestions, setShuffledQuestions] = useState<PracticeQuestionContent[]>([]);
    const [attempt, setAttempt] = useState(0);

    const {
        updatePracticeScore,
        updateTenseScore,
        updateVoiceScore,
        updateWordClassScore,
        updatePunctuationScore,
        updateSentenceFunctionsScore,
        updateModulePracticeScore,
        incrementStreak,
        resetStreak
    } = useGameState();

    const isSentenceFunctions = selectedModule === GrammarModule.SENTENCE_FUNCTIONS;
    const isFormalityPractice = selectedModule !== null && isFormalityStrand(selectedModule);
    const isVocabularyPractice = selectedModule !== null && isVocabularyStrand(selectedModule);
    const isPhraseClausePracticeTopic = selectedModule === GrammarModule.COORDINATING_CONJUNCTIONS || selectedModule === GrammarModule.NOUN_PHRASES;
    const directPracticeTopic = !isSentenceFunctions && selectedModule && DIRECT_PRACTICE_QUESTIONS[selectedModule]
        ? selectedModule : null;
    const hasDirectPractice = isSentenceFunctions || directPracticeTopic !== null;
    const isPhraseClausePractice = isPhraseClausePracticeTopic || selectedModule === GrammarModule.PHRASES_CLAUSES_AND_CONJUNCTIONS;

    const currentQuestion = shuffledQuestions[currentIndex];
    const isFinished = currentIndex >= shuffledQuestions.length && shuffledQuestions.length > 0;

    const startPractice = (questions: PracticeQuestionContent[]) => {
        setShuffledQuestions(shuffleArray(questions).map(question => question.options
            ? { ...question, options: shuffleArray(question.options) }
            : question));
    };

    const selectModule = (module: GrammarModule) => {
        setSelectedModule(module);
        const questions = DIRECT_PRACTICE_QUESTIONS[module];
        if (questions) startPractice(questions);
    };

    const selectCategory = (type: ClauseType) => {
        setSelectedCategory(type);
        startPractice(PRACTICE_QUESTIONS.filter(question => question.type === type));
    };

    const selectTense = (type: TenseType) => {
        setSelectedTense(type);
        startPractice(TENSES_PRACTICE_QUESTIONS.filter(question => question.type === type));
    };

    const selectVoice = (type: VoiceType) => {
        setSelectedVoice(type);
        startPractice(VOICE_PRACTICE_QUESTIONS.filter(question => question.type === type));
    };

    const selectWordClass = (type: WordClassType) => {
        setSelectedWordClass(type);
        startPractice(WORD_CLASSES_PRACTICE_QUESTIONS.filter(question => question.type === type));
    };

    const selectPunctuation = (type: ClauseType) => {
        setSelectedPunctuation(type);
        startPractice(PUNCTUATION_QUESTIONS.filter(question => question.type === type));
    };

    const resetSelection = () => {
        setSelectedCategory(null);
        setSelectedTense(null);
        setSelectedVoice(null);
        setSelectedWordClass(null);
        setSelectedPunctuation(null);
        setCurrentIndex(0);
        setFeedback(null);
        setSelectedChunk(null);
        setSelectedOptionId(null);
        setIsAnswered(false);
        setShuffledQuestions([]);
        setAttempt(0);
    };

    const handleBackToModules = () => {
        setSelectedModule(null);
        resetSelection();
    };

    const handleLeaveTopic = () => {
        if (isSentenceFunctions) {
            handleBackToModules();
            return;
        }

        resetSelection();
        if (isFormalityPractice) {
            setSelectedModule(GrammarModule.STANDARD_ENGLISH_AND_FORMALITY);
        } else if (isVocabularyPractice) {
            setSelectedModule(GrammarModule.VOCABULARY_AND_LANGUAGE_STRATEGIES);
        } else if (directPracticeTopic) {
            setSelectedModule(GrammarModule.PHRASES_CLAUSES_AND_CONJUNCTIONS);
        }
    };

    const handleSelectChunk = (chunk: Chunk) => {
        setSelectedChunk(chunk);
        setIsAnswered(true);
        if (chunk.isCorrect) {
            incrementStreak();
            if (selectedCategory) updatePracticeScore(selectedCategory, 10);
            if (selectedTense) updateTenseScore(selectedTense, 10);
            if (selectedVoice) updateVoiceScore(selectedVoice, 10);
            if (selectedWordClass) updateWordClassScore(selectedWordClass, 10);
            if (selectedPunctuation) updatePunctuationScore(selectedPunctuation, 10);
            if (directPracticeTopic) updateModulePracticeScore(directPracticeTopic, 10);
            const explanation = directPracticeTopic ? currentQuestion.explanation : undefined;
            setFeedback({ isCorrect: true, message: explanation ?? 'Correct! Well done.' });
        } else {
            resetStreak();
            setFeedback({ isCorrect: false, message: currentQuestion.hint || "Try again!" });
        }
    };

    const handleSelectOption = (optionId: string) => {
        const option = currentQuestion.options?.find(option => option.id === optionId);
        if (!option) return;
        setSelectedOptionId(optionId);
        setIsAnswered(true);
        if (option.isCorrect) {
            incrementStreak();
            if (selectedTense) updateTenseScore(selectedTense, 10);
            if (selectedVoice) updateVoiceScore(selectedVoice, 10);
            if (selectedWordClass) updateWordClassScore(selectedWordClass, 10);
            if (selectedPunctuation) updatePunctuationScore(selectedPunctuation, 10);
            if (isSentenceFunctions) updateSentenceFunctionsScore(10);
            if (directPracticeTopic) updateModulePracticeScore(directPracticeTopic, 10);
            const explanation = hasDirectPractice ? currentQuestion.explanation : undefined;
            setFeedback({ isCorrect: true, message: explanation ?? 'Correct!' });
        } else {
            resetStreak();
            setFeedback({ isCorrect: false, message: currentQuestion.hint || "Not quite right. Try again!" });
        }
    };

    const handleEditComplete = (isCorrect: boolean) => {
        setIsAnswered(true);
        if (isCorrect) {
            incrementStreak();
            if (selectedPunctuation) updatePunctuationScore(selectedPunctuation, 10);
            setFeedback({ isCorrect: true, message: "Perfect punctuation! ✨" });
        } else {
            resetStreak();
            const displayCorrect = Array.isArray(currentQuestion.correctSentence)
                ? currentQuestion.correctSentence[0]
                : currentQuestion.correctSentence;
            setFeedback({
                isCorrect: false,
                message: `Not quite right. The correct version is:\n\n${displayCorrect}`
            });
        }
    };

    const handleContractionComplete = (isCorrect: boolean) => {
        setIsAnswered(true);
        if (isCorrect) {
            incrementStreak();
            if (selectedPunctuation) updatePunctuationScore(selectedPunctuation, 10);
            if (directPracticeTopic) updateModulePracticeScore(directPracticeTopic, 10);
            setFeedback({ isCorrect: true, message: currentQuestion.explanation ?? 'Great contraction! ✍️' });
        } else {
            resetStreak();
            const answer = Array.isArray(currentQuestion.correctAnswer)
                ? currentQuestion.correctAnswer[0]
                : currentQuestion.correctAnswer;
            setFeedback({
                isCorrect: false,
                message: currentQuestion.hint ?? `Not quite right. The correct contraction is: ${answer}`,
            });
        }
    };

    const handleNext = () => {
        setFeedback(null);
        setSelectedChunk(null);
        setSelectedOptionId(null);
        setIsAnswered(false);
        setCurrentIndex(prev => prev + 1);
    };

    const handleTryAgain = () => {
        setFeedback(null);
        setSelectedChunk(null);
        setSelectedOptionId(null);
        setIsAnswered(false);
        setAttempt(previous => previous + 1);
    };

    const PRACTICE_STYLES = `
        .practice-menu {
            text-align: center;
            display: flex;
            flex-direction: column;
            gap: 2rem;
            max-width: 800px;
            margin: 0 auto;
        }
        .category-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1.5rem;
        }
        .cat-btn {
            padding: 1rem;
            min-height: 120px;
            border-radius: var(--radius-lg);
            border: 1px solid #e5e7eb;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
            text-align: center;
            color: var(--color-text-main);
            background: #ffffff;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        .cat-btn:hover {
            transform: translateY(-5px);
            box-shadow: var(--shadow-pop);
            border-color: transparent;
        }
        .cat-btn h3 { font-size: 1.5rem; margin: 0; }
        .cat-btn p { font-size: 1rem; opacity: 0.9; margin: 0; color: #6b7280; }
        .cat-btn .icon {
            font-size: 2.5rem;
            margin-bottom: 0.5rem;
            filter: drop-shadow(0 2px 2px rgba(0,0,0,0.1));
        }
        .cat-btn.main h3 { color: var(--color-main-clause); }
        .cat-btn.sub h3 { color: var(--color-sub-clause); }
        .cat-btn.rel h3 { color: var(--color-rel-clause); }
        .cat-btn.conj h3 { color: var(--color-conjunction); }
        .cat-btn.pro h3 { color: var(--color-pronoun); }
        .cat-btn.int h3 { color: #8B5CF6; }
        .cat-btn.tense { gap: 0.2rem; }
        .cat-btn.tense.simple-past h3 { color: #3B82F6; }
        .cat-btn.tense.simple-present h3 { color: #10B981; }
        .cat-btn.tense.simple-future h3 { color: #F59E0B; }
        .cat-btn.tense.progressive h3 { color: #8B5CF6; }
        .cat-btn.tense.perfect h3 { color: #EC4899; }
        .cat-btn.tense.modal h3 { color: #EF4444; }
        .cat-btn.word-class h3 { color: #8B5CF6; }
        
        .practice-container {
            max-width: 800px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 2rem;
        }
        .header-info {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 1rem;
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(10px);
            border-radius: var(--radius-lg);
            border: 1px solid rgba(0, 0, 0, 0.05);
            margin-bottom: 2rem;
        }
        .back-link {
            background: none;
            border: none;
            color: var(--color-primary);
            font-weight: bold;
            cursor: pointer;
            text-decoration: underline;
        }
        .instruction-card {
            text-align: center;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 1rem;
        }
        .instruction-card h2 {
            color: var(--color-primary);
            font-size: 1.8rem;
        }
        .mascot-helper {
            font-size: 3rem;
        }
        .container { text-align: center; margin-top: 4rem; }
    `;

    if (!selectedModule) {
        return (
            <div className="practice-container">
                <ModuleSelector onSelect={selectModule} />
            </div>
        );
    }

    if (shuffledQuestions.length === 0 && (selectedCategory || selectedTense || selectedVoice || selectedWordClass || selectedPunctuation)) {
        return (
            <div className="container">
                <h2>No Questions Found 🤷</h2>
                <p>This topic doesn't have any practice questions yet.</p>
                <button className="btn-primary" onClick={handleLeaveTopic}>Choose Another Topic</button>
                <style>{PRACTICE_STYLES}</style>
            </div>
        );
    }

    if (isFinished) {
        return (
            <div className="container">
                <h2>Practice Complete! 🎉</h2>
                <p>You've completed this set.</p>
                <button className="btn-primary" onClick={handleLeaveTopic}>Choose Another Topic</button>
                <style>{PRACTICE_STYLES}</style>
            </div>
        );
    }

    // Module Menus
    if (selectedModule === GrammarModule.STANDARD_ENGLISH_AND_FORMALITY) {
        return <FormalityMenu onSelect={selectModule} onBack={handleBackToModules} />;
    }

    if (selectedModule === GrammarModule.VOCABULARY_AND_LANGUAGE_STRATEGIES) {
        return <VocabularyMenu onSelect={selectModule} onBack={handleBackToModules} />;
    }

    if (selectedModule === GrammarModule.PHRASES_CLAUSES_AND_CONJUNCTIONS && !selectedCategory) {
        return (
            <PhraseClauseMenu onSelect={selectModule} onSelectClause={selectCategory} onBack={handleBackToModules} />
        );
    }

    if (selectedModule === GrammarModule.TENSES && !selectedTense) {
        return (
            <div className="practice-menu">
                <button className="back-link" onClick={handleBackToModules} style={{ alignSelf: 'flex-start' }}>← modules</button>
                <h2>Choose a Tense to Practice</h2>
                <div className="category-grid">
                    <button className="cat-btn tense simple-past" onClick={() => selectTense(TenseType.SIMPLE_PAST)}>
                        <div className="icon">⏮️</div>
                        <h3>Simple Past</h3>
                        <p>Finished actions</p>
                    </button>
                    <button className="cat-btn tense simple-present" onClick={() => selectTense(TenseType.SIMPLE_PRESENT)}>
                        <div className="icon">👇</div>
                        <h3>Simple Present</h3>
                        <p>Facts & Habits</p>
                    </button>
                    <button className="cat-btn tense simple-future" onClick={() => selectTense(TenseType.SIMPLE_FUTURE)}>
                        <div className="icon">🚀</div>
                        <h3>Simple Future</h3>
                        <p>What comes next</p>
                    </button>
                    <button className="cat-btn tense progressive" onClick={() => selectTense(TenseType.PAST_PROGRESSIVE)}>
                        <div className="icon">🏃</div>
                        <h3>Past Progressive</h3>
                        <p>Note: Also covers Present Progressive</p>
                    </button>
                    <button className="cat-btn tense progressive" onClick={() => selectTense(TenseType.PRESENT_PROGRESSIVE)}>
                        <div className="icon">🏄</div>
                        <h3>Present Progressive</h3>
                        <p>Happening now</p>
                    </button>
                    <button className="cat-btn tense perfect" onClick={() => selectTense(TenseType.PAST_PERFECT)}>
                        <div className="icon">🕰️</div>
                        <h3>Past Perfect</h3>
                        <p>Before the past</p>
                    </button>
                    <button className="cat-btn tense perfect" onClick={() => selectTense(TenseType.PRESENT_PERFECT)}>
                        <div className="icon">✅</div>
                        <h3>Present Perfect</h3>
                        <p>Past affecting now</p>
                    </button>
                    <button className="cat-btn tense modal" onClick={() => selectTense(TenseType.MODAL)}>
                        <div className="icon">🦸</div>
                        <h3>Modals</h3>
                        <p>Can, Must, Should</p>
                    </button>
                </div>
                <style>{PRACTICE_STYLES}</style>
            </div>
        );
    }

    if (selectedModule === GrammarModule.VOICE && !selectedVoice) {
        return (
            <div className="practice-menu">
                <button className="back-link" onClick={handleBackToModules} style={{ alignSelf: 'flex-start' }}>← modules</button>
                <h2>Choose Voice to Practice</h2>
                <div className="category-grid">
                    <button className="cat-btn main" onClick={() => selectVoice(VoiceType.ACTIVE)}>
                        <div className="icon">📢</div>
                        <h3>Active Voice</h3>
                        <p>Subject does the action!</p>
                    </button>
                    <button className="cat-btn sub" onClick={() => selectVoice(VoiceType.PASSIVE)}>
                        <div className="icon">🕵️</div>
                        <h3>Passive Voice</h3>
                        <p>Action happens to subject!</p>
                    </button>
                </div>
                <style>{PRACTICE_STYLES}</style>
            </div>
        );
    }

    if (selectedModule === GrammarModule.WORD_CLASSES && !selectedWordClass) {
        return (
            <div className="practice-menu">
                <button className="back-link" onClick={handleBackToModules} style={{ alignSelf: 'flex-start' }}>← modules</button>
                <h2>Choose a Word Class to Practice</h2>
                <div className="category-grid">
                    <button className="cat-btn word-class" onClick={() => selectWordClass(WordClassType.NOUN)}>
                        <div className="icon">📦</div><h3>Nouns</h3><p>Naming words</p>
                    </button>
                    <button className="cat-btn word-class" onClick={() => selectWordClass(WordClassType.VERB)}>
                        <div className="icon">🏃</div><h3>Verbs</h3><p>Action words</p>
                    </button>
                    <button className="cat-btn word-class" onClick={() => selectWordClass(WordClassType.ADJECTIVE)}>
                        <div className="icon">🎨</div><h3>Adjectives</h3><p>Describing nouns</p>
                    </button>
                    <button className="cat-btn word-class" onClick={() => selectWordClass(WordClassType.ADVERB)}>
                        <div className="icon">⚡</div><h3>Adverbs</h3><p>Describing verbs</p>
                    </button>
                    <button className="cat-btn word-class" onClick={() => selectWordClass(WordClassType.PRONOUN)}>
                        <div className="icon">👤</div><h3>Pronouns</h3><p>He, She, It</p>
                    </button>
                    <button className="cat-btn word-class" onClick={() => selectWordClass(WordClassType.PREPOSITION)}>
                        <div className="icon">📍</div><h3>Prepositions</h3><p>Position words</p>
                    </button>
                    <button className="cat-btn word-class" onClick={() => selectWordClass(WordClassType.DETERMINER)}>
                        <div className="icon">👈</div><h3>Determiners</h3><p>The, A, That</p>
                    </button>
                    <button className="cat-btn word-class" onClick={() => selectWordClass(WordClassType.INTERJECTION)}>
                        <div className="icon">❗</div><h3>Interjections</h3><p>Wow! Ouch!</p>
                    </button>
                </div>
                <style>{PRACTICE_STYLES}</style>
            </div>
        );
    }

    if (selectedModule === GrammarModule.PUNCTUATION && !selectedPunctuation) {
        return (
            <div className="practice-menu">
                <button className="back-link" onClick={handleBackToModules} style={{ alignSelf: 'flex-start' }}>← modules</button>
                <h2>Choose Punctuation to Practice</h2>
                <div className="category-grid">
                    <button className="cat-btn main" onClick={() => selectPunctuation(ClauseType.DIRECT_SPEECH)}>
                        <div className="icon">💬</div><h3>Direct Speech</h3><p>How to use speech marks!</p>
                    </button>
                    <button className="cat-btn main" onClick={() => selectPunctuation(ClauseType.APOSTROPHE_OMISSION)}>
                        <div className="icon">✂️</div><h3>Apostrophes: Omission</h3><p>Don't, can't, it's...</p>
                    </button>
                    <button className="cat-btn main" onClick={() => selectPunctuation(ClauseType.APOSTROPHE_POSSESSION)}>
                        <div className="icon">🏠</div><h3>Apostrophes: Possession</h3><p>Sam's, boys', children's...</p>
                    </button>
                    <button className="cat-btn main" onClick={() => selectPunctuation(ClauseType.CLAUSE_BOUNDARIES)}>
                        <div className="icon">⚖️</div><h3>Clause Boundaries</h3><p>Semi-colons, colons & dashes</p>
                    </button>
                    <button className="cat-btn main" onClick={() => selectPunctuation(ClauseType.COMMAS)}>
                        <div className="icon">✍️</div><h3>Commas</h3><p>Lists, fronted adverbials and clear meanings</p>
                    </button>
                </div>
                <style>{PRACTICE_STYLES}</style>
            </div>
        );
    }

    if (!currentQuestion) return null;

    const { chunks, options, correctSentence, sentence, correctAnswer, text } = currentQuestion;
    const showTaskAboveChoices = hasDirectPractice && options !== undefined;

    return (
        <div className="practice-container">
            <div className="header-info">
                <button className="back-link" onClick={handleLeaveTopic}>← {isFormalityPractice ? 'strands' : isPhraseClausePractice || isVocabularyPractice ? 'topics' : isSentenceFunctions ? 'modules' : 'Menu'}</button>
                <span className="question-counter">Question {currentIndex + 1} / {shuffledQuestions.length}</span>
                <span className="streak-badge">🔥 Streak</span>
            </div>

            {!showTaskAboveChoices && (
                <div className="instruction-card">
                    <h2>{currentQuestion.instructions || (options ? "Choose the correct option" : (text || currentQuestion.question || "Find the answer"))}</h2>
                    <div className="mascot-helper">🦉</div>
                </div>
            )}

            {chunks && (
                <SentenceHighlighter
                    key={currentIndex}
                    chunks={chunks}
                    onSelect={handleSelectChunk}
                    selectedChunkId={selectedChunk?.id || null}
                    isAnswered={isAnswered}
                />
            )}

            {options && (
                <MultipleChoiceQuestion
                    key={currentIndex}
                    question={showTaskAboveChoices ? (currentQuestion.instructions ?? 'Choose the correct option') : (currentQuestion.question || text || "")}
                    supportingText={showTaskAboveChoices ? currentQuestion.question : undefined}
                    options={options}
                    selectedOptionId={selectedOptionId}
                    isAnswered={isAnswered}
                    onSelect={handleSelectOption}
                />
            )}

            {text !== undefined && correctSentence !== undefined && (
                <PunctuationEditor
                    key={`${currentIndex}-${attempt}`}
                    originalText={text}
                    correctSentence={correctSentence}
                    onComplete={handleEditComplete}
                />
            )}

            {sentence !== undefined && correctAnswer !== undefined && (
                <ContractionEditor
                    key={`${currentIndex}-${attempt}`}
                    sentence={sentence}
                    correctAnswer={correctAnswer}
                    onComplete={handleContractionComplete}
                />
            )}

            {feedback && (
                <FeedbackOverlay
                    isCorrect={feedback.isCorrect}
                    message={feedback.message}
                    onNext={handleNext}
                    onTryAgain={!feedback.isCorrect ? handleTryAgain : undefined}
                />
            )}

            <style>{PRACTICE_STYLES}</style>
        </div>
    );
};
