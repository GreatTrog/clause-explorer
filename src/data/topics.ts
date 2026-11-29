import { ClauseType, FormalityStrand, GrammarModule, SentenceFunction, TenseType, VocabularyStrand, VoiceType, WordClassType, getClauseDisplayName } from '../types';

const clauseSkills = [ClauseType.MAIN, ClauseType.SUBORDINATE, ClauseType.RELATIVE, ClauseType.CONJUNCTION, ClauseType.PRONOUN] as const;
const punctuationSkills = [ClauseType.DIRECT_SPEECH, ClauseType.APOSTROPHE_OMISSION, ClauseType.APOSTROPHE_POSSESSION, ClauseType.CLAUSE_BOUNDARIES, ClauseType.COMMAS, ClauseType.PARENTHESIS] as const;

type SkillModules = typeof GrammarModule.CLAUSES | typeof GrammarModule.PUNCTUATION | typeof GrammarModule.TENSES |
    typeof GrammarModule.VOICE | typeof GrammarModule.WORD_CLASSES | typeof GrammarModule.SENTENCE_FUNCTIONS;

export type Topic = { label: string } & (
    | { module: typeof GrammarModule.CLAUSES; skill?: typeof clauseSkills[number] }
    | { module: typeof GrammarModule.PUNCTUATION; skill: typeof punctuationSkills[number] }
    | { module: typeof GrammarModule.TENSES; skill?: TenseType }
    | { module: typeof GrammarModule.VOICE; skill?: VoiceType }
    | { module: typeof GrammarModule.WORD_CLASSES; skill?: WordClassType }
    | { module: typeof GrammarModule.SENTENCE_FUNCTIONS; skill?: SentenceFunction }
    | { module: Exclude<GrammarModule, SkillModules>; skill?: never }
);

interface TopicGroup {
    label: string;
    overview?: Topic;
    topics: Topic[];
}

export const TOPIC_GROUPS: TopicGroup[] = [
    {
        label: 'Punctuation',
        topics: punctuationSkills.map(skill => ({ module: GrammarModule.PUNCTUATION, skill, label: getClauseDisplayName(skill) })),
    },
    {
        label: 'Phrases, Clauses and Conjunctions',
        overview: { module: GrammarModule.CLAUSES, label: 'All clause skills' },
        topics: [
            ...clauseSkills.map(skill => ({ module: GrammarModule.CLAUSES, skill, label: `${getClauseDisplayName(skill)}s` }) as const),
            { module: GrammarModule.COORDINATING_CONJUNCTIONS, label: 'Co-ordinating Conjunctions' },
            { module: GrammarModule.NOUN_PHRASES, label: 'Noun Phrases' },
        ],
    },
    {
        label: 'Tenses',
        overview: { module: GrammarModule.TENSES, label: 'All tenses' },
        topics: Object.values(TenseType).map(skill => ({ module: GrammarModule.TENSES, skill, label: getClauseDisplayName(skill) })),
    },
    {
        label: 'Active & Passive',
        overview: { module: GrammarModule.VOICE, label: 'Both voices' },
        topics: Object.values(VoiceType).map(skill => ({ module: GrammarModule.VOICE, skill, label: getClauseDisplayName(skill) })),
    },
    {
        label: 'Word Classes',
        overview: { module: GrammarModule.WORD_CLASSES, label: 'All word classes' },
        topics: Object.values(WordClassType).map(skill => ({ module: GrammarModule.WORD_CLASSES, skill, label: `${getClauseDisplayName(skill)}s` })),
    },
    {
        label: 'Functions of Sentences',
        topics: [
            { module: GrammarModule.SENTENCE_FUNCTIONS, label: 'All sentence functions' },
            ...Object.values(SentenceFunction).map(skill => ({ module: GrammarModule.SENTENCE_FUNCTIONS, skill, label: `${skill}s` }) as const),
        ],
    },
    {
        label: 'Standard English and Formality',
        topics: Object.values(FormalityStrand).map(module => ({ module, label: getClauseDisplayName(module) })),
    },
    {
        label: 'Vocabulary and Language Strategies',
        topics: Object.values(VocabularyStrand).map(module => ({ module, label: getClauseDisplayName(module) })),
    },
];

export function findSkillTopic(module: GrammarModule, skill: string): Topic | undefined {
    return TOPIC_GROUPS.flatMap(group => group.topics).find(topic => topic.module === module && topic.skill === skill);
}
