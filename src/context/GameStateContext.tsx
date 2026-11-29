import React, { useState, useEffect } from 'react';
import { ClauseType, TenseType, VoiceType, WordClassType } from '../types';
import type { GrammarModule, UserProgress } from '../types';
import { GameStateContext } from './useGameState';

const INITIAL_PROGRESS: UserProgress = {
    learnCompleted: false,
    practiceScores: {
        [ClauseType.MAIN]: 0,
        [ClauseType.SUBORDINATE]: 0,
        [ClauseType.RELATIVE]: 0,
        [ClauseType.CONJUNCTION]: 0,
        [ClauseType.PRONOUN]: 0,
        [ClauseType.CAPITAL_LETTERS_AND_FULL_STOPS]: 0,
        [ClauseType.DIRECT_SPEECH]: 0,
        [ClauseType.APOSTROPHE_OMISSION]: 0,
        [ClauseType.APOSTROPHE_POSSESSION]: 0,
        [ClauseType.CLAUSE_BOUNDARIES]: 0,
        [ClauseType.COMMAS]: 0,
        [ClauseType.PARENTHESIS]: 0,
    },
    tenseScores: {
        [TenseType.SIMPLE_PAST]: 0,
        [TenseType.SIMPLE_PRESENT]: 0,
        [TenseType.SIMPLE_FUTURE]: 0,
        [TenseType.PAST_PROGRESSIVE]: 0,
        [TenseType.PRESENT_PROGRESSIVE]: 0,
        [TenseType.PAST_PERFECT]: 0,
        [TenseType.PRESENT_PERFECT]: 0,
        [TenseType.MODAL]: 0,
    },
    voiceScores: {
        [VoiceType.ACTIVE]: 0,
        [VoiceType.PASSIVE]: 0,
    },
    wordClassScores: {
        [WordClassType.NOUN]: 0,
        [WordClassType.VERB]: 0,
        [WordClassType.ADJECTIVE]: 0,
        [WordClassType.ADVERB]: 0,
        [WordClassType.PRONOUN]: 0,
        [WordClassType.PREPOSITION]: 0,
        [WordClassType.DETERMINER]: 0,
        [WordClassType.INTERJECTION]: 0,
    },
    punctuationScores: {
        [ClauseType.CAPITAL_LETTERS_AND_FULL_STOPS]: 0,
        ['DIRECT_SPEECH']: 0,
        ['APOSTROPHE_OMISSION']: 0,
        ['APOSTROPHE_POSSESSION']: 0,
        [ClauseType.COMMAS]: 0,
        [ClauseType.PARENTHESIS]: 0,
    },
    masteryScore: 0,
    sentenceFunctionsScore: 0,
    modulePracticeScores: {},
    streak: 0,
};

export const GameStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [progress, setProgress] = useState<UserProgress>(() => {
        const saved = localStorage.getItem('grammar-explorer-progress') || localStorage.getItem('clause-explorer-progress');
        // Handle migration if needed by merging with INITIAL_PROGRESS
        const parsed = saved ? JSON.parse(saved) : INITIAL_PROGRESS;

        const migrated = { ...parsed };

        // Migration checks
        if (!migrated.tenseScores) {
            migrated.tenseScores = INITIAL_PROGRESS.tenseScores;
        }
        if (!migrated.voiceScores) {
            migrated.voiceScores = INITIAL_PROGRESS.voiceScores;
        }
        if (!migrated.wordClassScores) {
            migrated.wordClassScores = INITIAL_PROGRESS.wordClassScores;
        }
        migrated.punctuationScores = { ...INITIAL_PROGRESS.punctuationScores, ...migrated.punctuationScores };
        migrated.sentenceFunctionsScore ??= INITIAL_PROGRESS.sentenceFunctionsScore;
        migrated.modulePracticeScores ??= INITIAL_PROGRESS.modulePracticeScores;

        return migrated;
    });

    useEffect(() => {
        localStorage.setItem('grammar-explorer-progress', JSON.stringify(progress));
    }, [progress]);

    const updatePracticeScore = (type: ClauseType, score: number) => {
        setProgress(prev => ({
            ...prev,
            practiceScores: {
                ...prev.practiceScores,
                [type]: Math.max(prev.practiceScores[type], score) // Keep highest score
            }
        }));
    };

    const updateTenseScore = (type: TenseType, score: number) => {
        setProgress(prev => ({
            ...prev,
            tenseScores: {
                ...prev.tenseScores,
                [type]: Math.max(prev.tenseScores[type], score)
            }
        }));
    };

    const updateVoiceScore = (type: VoiceType, score: number) => {
        setProgress(prev => ({
            ...prev,
            voiceScores: {
                ...prev.voiceScores,
                [type]: Math.max(prev.voiceScores[type], score)
            }
        }));
    };

    const updateWordClassScore = (type: WordClassType, score: number) => {
        setProgress(prev => ({
            ...prev,
            wordClassScores: {
                ...prev.wordClassScores,
                [type]: Math.max(prev.wordClassScores[type], score)
            }
        }));
    };

    const updatePunctuationScore = (type: string, score: number) => {
        setProgress(prev => ({
            ...prev,
            punctuationScores: {
                ...prev.punctuationScores,
                [type]: Math.max(prev.punctuationScores[type] || 0, score)
            }
        }));
    };

    const updateMasteryScore = (score: number) => {
        setProgress(prev => ({
            ...prev,
            masteryScore: Math.max(prev.masteryScore, score)
        }));
    };

    const updateSentenceFunctionsScore = (score: number) => {
        setProgress(prev => ({
            ...prev,
            sentenceFunctionsScore: Math.max(prev.sentenceFunctionsScore, score)
        }));
    };

    const updateModulePracticeScore = (module: GrammarModule, score: number) => {
        setProgress(prev => ({
            ...prev,
            modulePracticeScores: {
                ...prev.modulePracticeScores,
                [module]: Math.max(prev.modulePracticeScores[module] ?? 0, score),
            },
        }));
    };

    const incrementStreak = () => {
        setProgress(prev => ({ ...prev, streak: prev.streak + 1 }));
    };

    const resetStreak = () => {
        setProgress(prev => ({ ...prev, streak: 0 }));
    };

    const markLearnCompleted = () => {
        setProgress(prev => ({ ...prev, learnCompleted: true }));
    };

    return (
        <GameStateContext.Provider value={{
            progress,
            updatePracticeScore,
            updateTenseScore,
            updateVoiceScore,
            updateWordClassScore,
            updatePunctuationScore,
            updateSentenceFunctionsScore,
            updateModulePracticeScore,
            updateMasteryScore,
            incrementStreak,
            resetStreak,
            markLearnCompleted
        }}>
            {children}
        </GameStateContext.Provider>
    );
};
