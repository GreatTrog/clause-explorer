import { ClauseType, GrammarModule } from '../types';
import { APOSTROPHE_OMISSION_MASTERY_QUESTIONS, APOSTROPHE_POSSESSION_MASTERY_QUESTIONS } from './apostropheMastery';
import { APOSTROPHE_PRACTICE_QUESTIONS } from './apostrophePractice';
import { CLAUSE_BOUNDARY_MASTERY_QUESTIONS } from './clauseBoundaryMastery';
import { CLAUSE_BOUNDARY_PRACTICE_QUESTIONS } from './clauseBoundaryPractice';
import { COMMA_MASTERY_QUESTIONS } from './commaMastery';
import { COMMA_PRACTICE_QUESTIONS } from './commaPractice';
import { COORDINATING_CONJUNCTIONS_MASTERY_QUESTIONS } from './coordinatingConjunctionsMastery';
import { COORDINATING_CONJUNCTIONS_PRACTICE_QUESTIONS } from './coordinatingConjunctionsPractice';
import { FORMALITY_MASTERY_QUESTIONS } from './formalityMastery';
import { FORMALITY_PRACTICE_QUESTIONS } from './formalityPractice';
import { MASTERY_QUESTIONS } from './masteryQuestions';
import type { MasteryQuestion } from './masteryQuestions';
import { NOUN_PHRASES_MASTERY_QUESTIONS } from './nounPhrasesMastery';
import { NOUN_PHRASES_PRACTICE_QUESTIONS } from './nounPhrasesPractice';
import { PRACTICE_QUESTIONS } from './practiceQuestions';
import type { PracticeQuestionContent } from './practiceQuestions';
import { PUNCTUATION_MASTERY_QUESTIONS } from './punctuationMastery';
import { PUNCTUATION_PRACTICE_QUESTIONS } from './punctuationPractice';
import { SENTENCE_FUNCTIONS_MASTERY_QUESTIONS } from './sentenceFunctionsMastery';
import { SENTENCE_FUNCTIONS_PRACTICE_QUESTIONS } from './sentenceFunctionsPractice';
import { TENSES_MASTERY_QUESTIONS } from './tensesMastery';
import { TENSES_PRACTICE_QUESTIONS } from './tensesPractice';
import { VOCABULARY_MASTERY_QUESTIONS } from './vocabularyMastery';
import { VOCABULARY_PRACTICE_QUESTIONS } from './vocabularyPractice';
import { VOICE_MASTERY_QUESTIONS } from './voiceMastery';
import { VOICE_PRACTICE_QUESTIONS } from './voicePractice';
import { WORD_CLASSES_MASTERY_QUESTIONS } from './wordClassesMastery';
import { WORD_CLASSES_PRACTICE_QUESTIONS } from './wordClassesPractice';

export const PRACTICE_BANKS = {
    [GrammarModule.CLAUSES]: PRACTICE_QUESTIONS,
    [GrammarModule.TENSES]: TENSES_PRACTICE_QUESTIONS,
    [GrammarModule.VOICE]: VOICE_PRACTICE_QUESTIONS,
    [GrammarModule.WORD_CLASSES]: WORD_CLASSES_PRACTICE_QUESTIONS,
    [GrammarModule.SENTENCE_FUNCTIONS]: SENTENCE_FUNCTIONS_PRACTICE_QUESTIONS,
    [GrammarModule.COORDINATING_CONJUNCTIONS]: COORDINATING_CONJUNCTIONS_PRACTICE_QUESTIONS,
    [GrammarModule.NOUN_PHRASES]: NOUN_PHRASES_PRACTICE_QUESTIONS,
    [ClauseType.DIRECT_SPEECH]: PUNCTUATION_PRACTICE_QUESTIONS,
    [ClauseType.APOSTROPHE_OMISSION]: APOSTROPHE_PRACTICE_QUESTIONS.filter(question => question.type === ClauseType.APOSTROPHE_OMISSION),
    [ClauseType.APOSTROPHE_POSSESSION]: APOSTROPHE_PRACTICE_QUESTIONS.filter(question => question.type === ClauseType.APOSTROPHE_POSSESSION),
    [ClauseType.CLAUSE_BOUNDARIES]: CLAUSE_BOUNDARY_PRACTICE_QUESTIONS,
    [ClauseType.COMMAS]: COMMA_PRACTICE_QUESTIONS,
    ...FORMALITY_PRACTICE_QUESTIONS,
    ...VOCABULARY_PRACTICE_QUESTIONS,
} satisfies Partial<Record<GrammarModule | ClauseType, PracticeQuestionContent[]>>;

export const MASTERY_BANKS: Partial<Record<GrammarModule | ClauseType, MasteryQuestion[]>> = {
    [GrammarModule.CLAUSES]: MASTERY_QUESTIONS,
    [GrammarModule.TENSES]: TENSES_MASTERY_QUESTIONS,
    [GrammarModule.VOICE]: VOICE_MASTERY_QUESTIONS,
    [GrammarModule.WORD_CLASSES]: WORD_CLASSES_MASTERY_QUESTIONS,
    [GrammarModule.SENTENCE_FUNCTIONS]: SENTENCE_FUNCTIONS_MASTERY_QUESTIONS,
    [GrammarModule.COORDINATING_CONJUNCTIONS]: COORDINATING_CONJUNCTIONS_MASTERY_QUESTIONS,
    [GrammarModule.NOUN_PHRASES]: NOUN_PHRASES_MASTERY_QUESTIONS,
    [ClauseType.DIRECT_SPEECH]: PUNCTUATION_MASTERY_QUESTIONS,
    [ClauseType.APOSTROPHE_OMISSION]: APOSTROPHE_OMISSION_MASTERY_QUESTIONS,
    [ClauseType.APOSTROPHE_POSSESSION]: APOSTROPHE_POSSESSION_MASTERY_QUESTIONS,
    [ClauseType.CLAUSE_BOUNDARIES]: CLAUSE_BOUNDARY_MASTERY_QUESTIONS,
    [ClauseType.COMMAS]: COMMA_MASTERY_QUESTIONS,
    ...FORMALITY_MASTERY_QUESTIONS,
    ...VOCABULARY_MASTERY_QUESTIONS,
};

const FILTERED_PRACTICE_MODULES: readonly GrammarModule[] = [
    GrammarModule.CLAUSES,
    GrammarModule.TENSES,
    GrammarModule.VOICE,
    GrammarModule.WORD_CLASSES,
];

export function getDirectPracticeBank(module: GrammarModule): PracticeQuestionContent[] | undefined {
    return FILTERED_PRACTICE_MODULES.includes(module) ? undefined : getPracticeBank(module);
}

export function getPracticeBank(topic: GrammarModule | ClauseType): PracticeQuestionContent[] | undefined {
    const banks: Partial<Record<GrammarModule | ClauseType, PracticeQuestionContent[]>> = PRACTICE_BANKS;
    return banks[topic];
}
