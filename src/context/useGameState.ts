import { createContext, useContext } from 'react';
import type { ClauseType, GrammarModule, TenseType, UserProgress, VoiceType, WordClassType } from '../types';

interface GameStateContextType {
    progress: UserProgress;
    updatePracticeScore: (type: ClauseType, score: number) => void;
    updateTenseScore: (type: TenseType, score: number) => void;
    updateVoiceScore: (type: VoiceType, score: number) => void;
    updateWordClassScore: (type: WordClassType, score: number) => void;
    updatePunctuationScore: (type: string, score: number) => void;
    updateSentenceFunctionsScore: (score: number) => void;
    updateModulePracticeScore: (module: GrammarModule, score: number) => void;
    updateMasteryScore: (score: number) => void;
    incrementStreak: () => void;
    resetStreak: () => void;
    markLearnCompleted: () => void;
}

export const GameStateContext = createContext<GameStateContextType | undefined>(undefined);

export const useGameState = () => {
    const context = useContext(GameStateContext);
    if (!context) {
        throw new Error('useGameState must be used within a GameStateProvider');
    }
    return context;
};
