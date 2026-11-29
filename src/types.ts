export const AppMode = {
    LEARN: 'LEARN',
    PRACTICE: 'PRACTICE',
    MASTERY: 'MASTERY',
    TEST_ME: 'TEST_ME',
} as const;

export type AppMode = typeof AppMode[keyof typeof AppMode];

export const FormalityStrand = {
    STANDARD_ENGLISH: 'STANDARD_ENGLISH',
    FORMAL_INFORMAL_VOCABULARY: 'FORMAL_INFORMAL_VOCABULARY',
    FORMAL_INFORMAL_STRUCTURES: 'FORMAL_INFORMAL_STRUCTURES',
    SUBJUNCTIVE_FORM: 'SUBJUNCTIVE_FORM',
} as const;

export type FormalityStrand = typeof FormalityStrand[keyof typeof FormalityStrand];

export const VocabularyStrand = {
    SYNONYMS_AND_ANTONYMS: 'SYNONYMS_AND_ANTONYMS',
    PREFIXES: 'PREFIXES',
    SUFFIXES: 'SUFFIXES',
    WORD_FAMILIES: 'WORD_FAMILIES',
} as const;

export type VocabularyStrand = typeof VocabularyStrand[keyof typeof VocabularyStrand];

export const GrammarModule = {
    PHRASES_CLAUSES_AND_CONJUNCTIONS: 'PHRASES_CLAUSES_AND_CONJUNCTIONS',
    CLAUSES: 'CLAUSES',
    TENSES: 'TENSES',
    VOICE: 'VOICE',
    WORD_CLASSES: 'WORD_CLASSES',
    SUBJECT_AND_OBJECT: 'SUBJECT_AND_OBJECT',
    PUNCTUATION: 'PUNCTUATION',
    SENTENCE_FUNCTIONS: 'SENTENCE_FUNCTIONS',
    COORDINATING_CONJUNCTIONS: 'COORDINATING_CONJUNCTIONS',
    NOUN_PHRASES: 'NOUN_PHRASES',
    STANDARD_ENGLISH_AND_FORMALITY: 'STANDARD_ENGLISH_AND_FORMALITY',
    VOCABULARY_AND_LANGUAGE_STRATEGIES: 'VOCABULARY_AND_LANGUAGE_STRATEGIES',
    ...FormalityStrand,
    ...VocabularyStrand,
} as const;

export type GrammarModule = typeof GrammarModule[keyof typeof GrammarModule];

export const isFormalityStrand = (module: GrammarModule): module is FormalityStrand =>
    Object.values(FormalityStrand).some(strand => strand === module);

export const isVocabularyStrand = (module: GrammarModule): module is VocabularyStrand =>
    Object.values(VocabularyStrand).some(strand => strand === module);

export const isPhraseClauseTopic = (module: GrammarModule): boolean =>
    module === GrammarModule.CLAUSES ||
    module === GrammarModule.COORDINATING_CONJUNCTIONS ||
    module === GrammarModule.NOUN_PHRASES;

export const ClauseType = {
    MAIN: 'MAIN',
    SUBORDINATE: 'SUBORDINATE',
    RELATIVE: 'RELATIVE',
    CONJUNCTION: 'CONJUNCTION',
    PRONOUN: 'PRONOUN',
    CAPITAL_LETTERS_AND_FULL_STOPS: 'CAPITAL_LETTERS_AND_FULL_STOPS',
    DIRECT_SPEECH: 'DIRECT_SPEECH',
    APOSTROPHE_OMISSION: 'APOSTROPHE_OMISSION',
    APOSTROPHE_POSSESSION: 'APOSTROPHE_POSSESSION',
    CLAUSE_BOUNDARIES: 'CLAUSE_BOUNDARIES',
    COMMAS: 'COMMAS',
    PARENTHESIS: 'PARENTHESIS',
} as const;

export type ClauseType = typeof ClauseType[keyof typeof ClauseType];

export const TenseType = {
    SIMPLE_PAST: 'SIMPLE_PAST',
    SIMPLE_PRESENT: 'SIMPLE_PRESENT',
    SIMPLE_FUTURE: 'SIMPLE_FUTURE',
    PAST_PROGRESSIVE: 'PAST_PROGRESSIVE',
    PRESENT_PROGRESSIVE: 'PRESENT_PROGRESSIVE',
    PAST_PERFECT: 'PAST_PERFECT',
    PRESENT_PERFECT: 'PRESENT_PERFECT',
    MODAL: 'MODAL',
} as const;

export type TenseType = typeof TenseType[keyof typeof TenseType];

export const VoiceType = {
    ACTIVE: 'ACTIVE',
    PASSIVE: 'PASSIVE',
} as const;

export type VoiceType = typeof VoiceType[keyof typeof VoiceType];

export const WordClassType = {
    NOUN: 'WC_NOUN',
    VERB: 'WC_VERB',
    ADJECTIVE: 'WC_ADJECTIVE',
    ADVERB: 'WC_ADVERB',
    PRONOUN: 'WC_PRONOUN',
    PREPOSITION: 'WC_PREPOSITION',
    DETERMINER: 'WC_DETERMINER',
    INTERJECTION: 'WC_INTERJECTION',
} as const;

export type WordClassType = typeof WordClassType[keyof typeof WordClassType];

export const SentenceFunction = {
    STATEMENT: 'Statement',
    QUESTION: 'Question',
    COMMAND: 'Command',
    EXCLAMATION: 'Exclamation',
} as const;

export type SentenceFunction = typeof SentenceFunction[keyof typeof SentenceFunction];

export interface UserProgress {
    learnCompleted: boolean;
    practiceScores: Record<ClauseType, number>;
    tenseScores: Record<TenseType, number>;
    voiceScores: Record<VoiceType, number>;
    wordClassScores: Record<WordClassType, number>;
    punctuationScores: Record<string, number>;
    sentenceFunctionsScore: number;
    modulePracticeScores: Partial<Record<GrammarModule, number>>;
    masteryScore: number;
    streak: number;
}

export const getClauseDisplayName = (type: string): string => {
    switch (type) {
        // Clauses
        case ClauseType.MAIN: return 'Main Clause';
        case ClauseType.SUBORDINATE: return 'Subordinate Clause';
        case ClauseType.RELATIVE: return 'Relative Clause';
        case ClauseType.CONJUNCTION: return 'Subordinating Conjunction';
        case ClauseType.PRONOUN: return 'Relative Pronoun'; // Keeps legacy Clause pronoun
        case GrammarModule.COORDINATING_CONJUNCTIONS: return 'Co-ordinating Conjunctions';
        case GrammarModule.NOUN_PHRASES: return 'Noun Phrases';
        case GrammarModule.SUBJECT_AND_OBJECT: return 'Subject and Object';

        case FormalityStrand.STANDARD_ENGLISH: return 'Standard English';
        case FormalityStrand.FORMAL_INFORMAL_VOCABULARY: return 'Formal and Informal Vocabulary';
        case FormalityStrand.FORMAL_INFORMAL_STRUCTURES: return 'Formal and Informal Structures';
        case FormalityStrand.SUBJUNCTIVE_FORM: return 'The Subjunctive Form';

        case VocabularyStrand.SYNONYMS_AND_ANTONYMS: return 'Synonyms and antonyms';
        case VocabularyStrand.PREFIXES: return 'Prefixes';
        case VocabularyStrand.SUFFIXES: return 'Suffixes';
        case VocabularyStrand.WORD_FAMILIES: return 'Word families';

        // Tenses
        case TenseType.SIMPLE_PAST: return 'Simple Past';
        case TenseType.SIMPLE_PRESENT: return 'Simple Present';
        case TenseType.SIMPLE_FUTURE: return 'Simple Future';
        case TenseType.PAST_PROGRESSIVE: return 'Past Progressive';
        case TenseType.PRESENT_PROGRESSIVE: return 'Present Progressive';
        case TenseType.PAST_PERFECT: return 'Past Perfect';
        case TenseType.PRESENT_PERFECT: return 'Present Perfect';
        case TenseType.MODAL: return 'Modal Verb';

        // Voice
        case VoiceType.ACTIVE: return 'Active Voice';
        case VoiceType.PASSIVE: return 'Passive Voice';

        // Word Classes
        case 'WC_NOUN': return 'Noun';
        case 'WC_VERB': return 'Verb';
        case 'WC_ADJECTIVE': return 'Adjective';
        case 'WC_ADVERB': return 'Adverb';
        case 'WC_PRONOUN': return 'Pronoun';
        case 'WC_PREPOSITION': return 'Preposition';
        case 'WC_DETERMINER': return 'Determiner';
        case 'WC_INTERJECTION': return 'Interjection';

        // Punctuation
        case ClauseType.CAPITAL_LETTERS_AND_FULL_STOPS: return 'Capital Letters and Full Stops';
        case 'DIRECT_SPEECH': return 'Direct Speech';
        case 'APOSTROPHE_OMISSION': return 'Apostrophes for Omission';
        case 'APOSTROPHE_POSSESSION': return 'Apostrophes for Possession';
        case 'CLAUSE_BOUNDARIES': return 'Semicolons, Colons and Dashes';
        case 'COMMAS': return 'Commas';
        case ClauseType.PARENTHESIS: return 'Parenthesis';

        default: return type.replace(/_/g, ' ');
    }
};
