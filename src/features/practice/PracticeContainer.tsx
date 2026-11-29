import React, { useState } from 'react';
import type { PracticeQuestionContent } from '../../data/practiceQuestions';
import { getDirectPracticeBank, getPracticeBank, PRACTICE_BANKS } from '../../data/questionBanks';
import { shuffle } from '../../data/shuffle';
import { PracticeQuestionView } from './PracticeQuestionView';
import { FeedbackOverlay } from './FeedbackOverlay';
import { useGameState } from '../../context/useGameState';
import { ClauseType, GrammarModule, TenseType, VoiceType, WordClassType, isFormalityStrand, isVocabularyStrand } from '../../types';
import { FormalityMenu, ModuleSelector, PhraseClauseMenu, VocabularyMenu } from '../../components/ModuleSelector';

export const PracticeContainer: React.FC = () => {
    const [selectedModule, setSelectedModule] = useState<GrammarModule | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<ClauseType | null>(null);
    const [selectedTense, setSelectedTense] = useState<TenseType | null>(null);
    const [selectedVoice, setSelectedVoice] = useState<VoiceType | null>(null);
    const [selectedWordClass, setSelectedWordClass] = useState<WordClassType | null>(null);
    const [selectedPunctuation, setSelectedPunctuation] = useState<ClauseType | null>(null);

    const [currentIndex, setCurrentIndex] = useState(0);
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
    const directPracticeTopic = !isSentenceFunctions && selectedModule && getDirectPracticeBank(selectedModule)
        ? selectedModule : null;
    const hasDirectPractice = isSentenceFunctions || directPracticeTopic !== null;
    const isPhraseClausePractice = isPhraseClausePracticeTopic || selectedModule === GrammarModule.PHRASES_CLAUSES_AND_CONJUNCTIONS;

    const currentQuestion = shuffledQuestions[currentIndex];
    const isFinished = currentIndex >= shuffledQuestions.length && shuffledQuestions.length > 0;

    const startPractice = (questions: PracticeQuestionContent[]) => {
        setShuffledQuestions(shuffle(questions).map(question => question.options
            ? { ...question, options: shuffle(question.options) }
            : question));
    };

    const selectModule = (module: GrammarModule) => {
        setSelectedModule(module);
        const questions = getDirectPracticeBank(module);
        if (questions) startPractice(questions);
    };

    const selectCategory = (type: ClauseType) => {
        setSelectedCategory(type);
        startPractice(PRACTICE_BANKS[GrammarModule.CLAUSES].filter(question => question.type === type));
    };

    const selectTense = (type: TenseType) => {
        setSelectedTense(type);
        startPractice(PRACTICE_BANKS[GrammarModule.TENSES].filter(question => question.type === type));
    };

    const selectVoice = (type: VoiceType) => {
        setSelectedVoice(type);
        startPractice(PRACTICE_BANKS[GrammarModule.VOICE].filter(question => question.type === type));
    };

    const selectWordClass = (type: WordClassType) => {
        setSelectedWordClass(type);
        startPractice(PRACTICE_BANKS[GrammarModule.WORD_CLASSES].filter(question => question.type === type));
    };

    const selectPunctuation = (type: ClauseType) => {
        setSelectedPunctuation(type);
        startPractice(getPracticeBank(type) ?? []);
    };

    const resetSelection = () => {
        setSelectedCategory(null);
        setSelectedTense(null);
        setSelectedVoice(null);
        setSelectedWordClass(null);
        setSelectedPunctuation(null);
        setCurrentIndex(0);
        setFeedback(null);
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

    const handleSelectChunk = (isCorrect: boolean) => {
        if (isCorrect) {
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

    const handleSelectOption = (isCorrect: boolean) => {
        if (isCorrect) {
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
        setCurrentIndex(prev => prev + 1);
    };

    const handleTryAgain = () => {
        setFeedback(null);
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

    return (
        <div className="practice-container">
            <div className="header-info">
                <button className="back-link" onClick={handleLeaveTopic}>← {isFormalityPractice ? 'strands' : isPhraseClausePractice || isVocabularyPractice ? 'topics' : isSentenceFunctions ? 'modules' : 'Menu'}</button>
                <span className="question-counter">Question {currentIndex + 1} / {shuffledQuestions.length}</span>
                <span className="streak-badge">🔥 Streak</span>
            </div>

            <PracticeQuestionView
                key={`${currentIndex}-${attempt}`}
                question={currentQuestion}
                isAnswered={!!feedback}
                showTaskAboveChoices={hasDirectPractice}
                onComplete={(correct, kind) => {
                    switch (kind) {
                        case 'chunk': return handleSelectChunk(correct);
                        case 'option': return handleSelectOption(correct);
                        case 'punctuation': return handleEditComplete(correct);
                        case 'contraction': return handleContractionComplete(correct);
                    }
                }}
            />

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
