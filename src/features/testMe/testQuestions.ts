import { MASTERY_BANKS, PRACTICE_BANKS } from '../../data/questionBanks';
import { MasteryQuestionType } from '../../data/masteryQuestions';
import type { MasteryQuestion } from '../../data/masteryQuestions';
import type { Chunk, PracticeQuestionContent } from '../../data/practiceQuestions';
import { shuffle } from '../../data/shuffle';
import { ClauseType, GrammarModule, isFormalityStrand, isPhraseClauseTopic, isVocabularyStrand } from '../../types';

export const TEST_SIZES = [10, 20, 30, 40, 50] as const;
export type TestSize = typeof TEST_SIZES[number];

type AutoMarkedMasteryQuestion = Exclude<MasteryQuestion, { type: typeof MasteryQuestionType.WRITTEN_RESPONSE }>;

export type TestQuestion =
    | { source: 'practice'; question: PracticeQuestionContent }
    | { source: 'mastery'; question: AutoMarkedMasteryQuestion };

function signature(kind: string, parts: readonly string[]) {
    return JSON.stringify([kind, ...parts.map(part => part.normalize('NFKC').toLowerCase()
        .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\*\*|__/g, '')
        .replace(/\s+/g, ' ').trim())]);
}

function selectionSignature(chunks: Chunk[], prompt = '') {
    return signature('select', [prompt, chunks.map(chunk => chunk.text).join(''),
        ...chunks.filter(chunk => chunk.isCorrect).map(chunk => chunk.text)]);
}

function choiceSignature(prompt: string, options: Chunk[]) {
    return signature('choice', [prompt, ...options.map(option => `${option.isCorrect}:${option.text}`).sort()]);
}

function practiceSignature(question: PracticeQuestionContent) {
    if (question.options) return choiceSignature(question.question ?? question.text ?? '', question.options);
    if (question.chunks) return selectionSignature(question.chunks, question.question);
    if (question.sentence !== undefined) return signature('contraction', [question.sentence]);
    return signature('punctuation', [question.text ?? '']);
}

function masterySignature(question: AutoMarkedMasteryQuestion): string {
    switch (question.type) {
        case MasteryQuestionType.SELECT:
        case MasteryQuestionType.MULTI_SELECT:
            return selectionSignature(question.chunks, question.question);
        case MasteryQuestionType.COMPLETE:
            return choiceSignature(`${question.sentenceBefore} ___ ${question.sentenceAfter}`, question.options);
        case MasteryQuestionType.TEXT_INPUT:
            return signature('text input', [question.question ?? '', question.sentenceBefore, question.sentenceAfter, question.correctAnswer]);
        case MasteryQuestionType.PUNCTUATION_EDIT:
            return signature('punctuation', [question.originalText]);
        case MasteryQuestionType.CONTRACTION_EDIT:
            return signature('contraction', [question.sentence]);
        case MasteryQuestionType.TABLE:
            return signature('classify', [question.question ?? '', ...question.columns.slice().sort(),
                ...question.rows.map(row => `${row.correctType}:${row.text}`).sort()]);
        case MasteryQuestionType.DRAG_DROP:
            return signature('classify', [question.question ?? '', ...question.zones.slice().sort(),
                ...question.items.map(item => `${item.category}:${item.text}`).sort()]);
        case MasteryQuestionType.WORD_BANK:
            return signature('gaps', [JSON.stringify(question.sentenceParts), ...question.answers]);
    }
}

function topicFamily(topic: string): string {
    // Keep strands and punctuation subtopics from crowding out smaller topic families.
    const module = topic as GrammarModule;
    if (isPhraseClauseTopic(module)) return GrammarModule.PHRASES_CLAUSES_AND_CONJUNCTIONS;
    if (module === GrammarModule.SUBJECT_AND_OBJECT) return GrammarModule.WORD_CLASSES;
    if (isFormalityStrand(module)) return GrammarModule.STANDARD_ENGLISH_AND_FORMALITY;
    if (isVocabularyStrand(module)) return GrammarModule.VOCABULARY_AND_LANGUAGE_STRATEGIES;
    if (Object.values(ClauseType).some(type => type === topic)) return GrammarModule.PUNCTUATION;
    return topic;
}

interface Bank {
    source: TestQuestion['source'];
    family: string;
    entries: { item: TestQuestion; key: string }[];
}

const TEST_BANKS: Bank[] = [
    ...Object.entries(PRACTICE_BANKS).map(([topic, questions]): Bank => ({
        source: 'practice',
        family: topicFamily(topic),
        entries: questions.map(question => ({ item: { source: 'practice', question }, key: practiceSignature(question) })),
    })),
    ...Object.entries(MASTERY_BANKS).map(([topic, questions]): Bank => ({
        source: 'mastery',
        family: topicFamily(topic),
        entries: questions
            .filter(question => question.type !== MasteryQuestionType.WRITTEN_RESPONSE)
            .map(question => ({ item: { source: 'mastery', question }, key: masterySignature(question) })),
    })),
];

export const TEST_QUESTION_COUNT = new Set(TEST_BANKS.flatMap(bank => bank.entries.map(entry => entry.key))).size;

export function drawTestQuestions(size: TestSize, random: () => number = Math.random): TestQuestion[] {
    const banks = shuffle(TEST_BANKS, random).map(bank => ({ ...bank, entries: shuffle(bank.entries, random), drawn: 0 }));
    const selected: TestQuestion[] = [];
    const used = new Set<string>();
    const familyCounts = new Map<string, number>();
    const sourceCounts = { practice: 0, mastery: 0 };
    const firstSource = random() < 0.5 ? 'practice' : 'mastery';

    while (selected.length < size) {
        const preferred = sourceCounts.practice === sourceCounts.mastery
            ? firstSource
            : sourceCounts.practice < sourceCounts.mastery ? 'practice' : 'mastery';
        const available = banks.filter(bank => {
            while (bank.entries.length && used.has(bank.entries[bank.entries.length - 1].key)) bank.entries.pop();
            return bank.entries.length > 0;
        });
        const preferredBanks = available.filter(bank => bank.source === preferred);
        const candidates = preferredBanks.length ? preferredBanks : available;
        // In the preferred source, choose the least represented family, then the least used bank.
        const bank = candidates.sort((left, right) =>
            (familyCounts.get(left.family) ?? 0) - (familyCounts.get(right.family) ?? 0) || left.drawn - right.drawn
        )[0];
        const entry = bank?.entries.pop();
        if (!entry) break;

        selected.push(entry.item);
        used.add(entry.key);
        sourceCounts[bank.source]++;
        familyCounts.set(bank.family, (familyCounts.get(bank.family) ?? 0) + 1);
        bank.drawn++;
    }

    return shuffle(selected, random).map(item => item.source === 'practice' && item.question.options
        ? { ...item, question: { ...item.question, options: shuffle(item.question.options, random) } }
        : item);
}
