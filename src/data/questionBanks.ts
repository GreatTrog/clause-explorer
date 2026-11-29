import { ClauseType, GrammarModule } from '../types';
import { APOSTROPHE_OMISSION_MASTERY_QUESTIONS, APOSTROPHE_POSSESSION_MASTERY_QUESTIONS } from './apostropheMastery';
import { APOSTROPHE_PRACTICE_QUESTIONS } from './apostrophePractice';
import { CAPITAL_LETTERS_MASTERY_QUESTIONS } from './capitalLettersMastery';
import { CAPITAL_LETTERS_PRACTICE_QUESTIONS } from './capitalLettersPractice';
import { CLAUSE_BOUNDARY_MASTERY_QUESTIONS } from './clauseBoundaryMastery';
import { CLAUSE_BOUNDARY_PRACTICE_QUESTIONS } from './clauseBoundaryPractice';
import { COMMA_MASTERY_QUESTIONS } from './commaMastery';
import { COMMA_PRACTICE_QUESTIONS } from './commaPractice';
import { COORDINATING_CONJUNCTIONS_MASTERY_QUESTIONS } from './coordinatingConjunctionsMastery';
import { COORDINATING_CONJUNCTIONS_PRACTICE_QUESTIONS } from './coordinatingConjunctionsPractice';
import { FORMALITY_MASTERY_QUESTIONS } from './formalityMastery';
import { FORMALITY_PRACTICE_QUESTIONS } from './formalityPractice';
import { MASTERY_QUESTIONS, MasteryQuestionType } from './masteryQuestions';
import type { MasteryQuestion } from './masteryQuestions';
import { NOUN_PHRASES_MASTERY_QUESTIONS } from './nounPhrasesMastery';
import { NOUN_PHRASES_PRACTICE_QUESTIONS } from './nounPhrasesPractice';
import { PARENTHESIS_MASTERY_QUESTIONS } from './parenthesisMastery';
import { PARENTHESIS_PRACTICE_QUESTIONS } from './parenthesisPractice';
import { PRACTICE_QUESTIONS } from './practiceQuestions';
import type { PracticeQuestionContent } from './practiceQuestions';
import { PUNCTUATION_MASTERY_QUESTIONS } from './punctuationMastery';
import { PUNCTUATION_PRACTICE_QUESTIONS } from './punctuationPractice';
import { SENTENCE_FUNCTIONS_MASTERY_QUESTIONS } from './sentenceFunctionsMastery';
import { SENTENCE_FUNCTIONS_PRACTICE_QUESTIONS } from './sentenceFunctionsPractice';
import { SUBJECT_AND_OBJECT_MASTERY_QUESTIONS } from './subjectAndObjectMastery';
import { SUBJECT_AND_OBJECT_PRACTICE_QUESTIONS } from './subjectAndObjectPractice';
import { TENSES_MASTERY_QUESTIONS } from './tensesMastery';
import { TENSES_PRACTICE_QUESTIONS } from './tensesPractice';
import type { Topic } from './topics';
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
    [GrammarModule.SUBJECT_AND_OBJECT]: SUBJECT_AND_OBJECT_PRACTICE_QUESTIONS,
    [GrammarModule.SENTENCE_FUNCTIONS]: SENTENCE_FUNCTIONS_PRACTICE_QUESTIONS,
    [GrammarModule.COORDINATING_CONJUNCTIONS]: COORDINATING_CONJUNCTIONS_PRACTICE_QUESTIONS,
    [GrammarModule.NOUN_PHRASES]: NOUN_PHRASES_PRACTICE_QUESTIONS,
    [ClauseType.CAPITAL_LETTERS_AND_FULL_STOPS]: CAPITAL_LETTERS_PRACTICE_QUESTIONS,
    [ClauseType.DIRECT_SPEECH]: PUNCTUATION_PRACTICE_QUESTIONS,
    [ClauseType.APOSTROPHE_OMISSION]: APOSTROPHE_PRACTICE_QUESTIONS.filter(question => question.type === ClauseType.APOSTROPHE_OMISSION),
    [ClauseType.APOSTROPHE_POSSESSION]: APOSTROPHE_PRACTICE_QUESTIONS.filter(question => question.type === ClauseType.APOSTROPHE_POSSESSION),
    [ClauseType.CLAUSE_BOUNDARIES]: CLAUSE_BOUNDARY_PRACTICE_QUESTIONS,
    [ClauseType.COMMAS]: COMMA_PRACTICE_QUESTIONS,
    [ClauseType.PARENTHESIS]: PARENTHESIS_PRACTICE_QUESTIONS,
    ...FORMALITY_PRACTICE_QUESTIONS,
    ...VOCABULARY_PRACTICE_QUESTIONS,
} satisfies Partial<Record<GrammarModule | ClauseType, PracticeQuestionContent[]>>;

export const MASTERY_BANKS: Partial<Record<GrammarModule | ClauseType, MasteryQuestion[]>> = {
    [GrammarModule.CLAUSES]: MASTERY_QUESTIONS,
    [GrammarModule.TENSES]: TENSES_MASTERY_QUESTIONS,
    [GrammarModule.VOICE]: VOICE_MASTERY_QUESTIONS,
    [GrammarModule.WORD_CLASSES]: WORD_CLASSES_MASTERY_QUESTIONS,
    [GrammarModule.SUBJECT_AND_OBJECT]: SUBJECT_AND_OBJECT_MASTERY_QUESTIONS,
    [GrammarModule.SENTENCE_FUNCTIONS]: SENTENCE_FUNCTIONS_MASTERY_QUESTIONS,
    [GrammarModule.COORDINATING_CONJUNCTIONS]: COORDINATING_CONJUNCTIONS_MASTERY_QUESTIONS,
    [GrammarModule.NOUN_PHRASES]: NOUN_PHRASES_MASTERY_QUESTIONS,
    [ClauseType.CAPITAL_LETTERS_AND_FULL_STOPS]: CAPITAL_LETTERS_MASTERY_QUESTIONS,
    [ClauseType.DIRECT_SPEECH]: PUNCTUATION_MASTERY_QUESTIONS,
    [ClauseType.APOSTROPHE_OMISSION]: APOSTROPHE_OMISSION_MASTERY_QUESTIONS,
    [ClauseType.APOSTROPHE_POSSESSION]: APOSTROPHE_POSSESSION_MASTERY_QUESTIONS,
    [ClauseType.CLAUSE_BOUNDARIES]: CLAUSE_BOUNDARY_MASTERY_QUESTIONS,
    [ClauseType.COMMAS]: COMMA_MASTERY_QUESTIONS,
    [ClauseType.PARENTHESIS]: PARENTHESIS_MASTERY_QUESTIONS,
    ...FORMALITY_MASTERY_QUESTIONS,
    ...VOCABULARY_MASTERY_QUESTIONS,
};

export function getPracticeQuestions(topic: Topic): PracticeQuestionContent[] {
    const banks: Partial<Record<GrammarModule | ClauseType, PracticeQuestionContent[]>> = PRACTICE_BANKS;
    if (topic.module === GrammarModule.PUNCTUATION) return banks[topic.skill] ?? [];
    const questions = banks[topic.module] ?? [];
    const { skill } = topic;
    return skill ? questions.filter(question => 'type' in question && question.type === skill) : questions;
}

export function getMasteryQuestions(topic: Topic): MasteryQuestion[] {
    if (topic.module === GrammarModule.PUNCTUATION) return MASTERY_BANKS[topic.skill] ?? [];
    const questions = MASTERY_BANKS[topic.module] ?? [];
    const { skill } = topic;
    if (!skill) return questions;

    return questions.filter(question => {
        if (question.skills) return question.skills.includes(skill);
        switch (question.type) {
            case MasteryQuestionType.SELECT: return question.clauseType === skill;
            case MasteryQuestionType.DRAG_DROP: return question.items.some(item => item.category === skill);
            case MasteryQuestionType.TABLE: return question.rows.some(row => row.correctType === skill);
            default: return false;
        }
    });
}
