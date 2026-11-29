import { ClauseType } from '../types';
import { MasteryQuestionType } from './masteryQuestions';
import type { MasteryQuestion } from './masteryQuestions';
import { questionChoices, wordChoices } from './questionChoices';

const correct = 'Used correctly';
const incorrect = 'Used incorrectly';

export const PARENTHESIS_MASTERY_QUESTIONS: MasteryQuestion[] = [
    {
        id: 'parenthesis-mastery-insert-brackets',
        type: MasteryQuestionType.PUNCTUATION_EDIT,
        instructions: 'Insert a pair of brackets to show the extra information.',
        originalText: 'The community garden which volunteers opened in May welcomed its hundredth visitor on Saturday.',
        correctSentence: 'The community garden (which volunteers opened in May) welcomed its hundredth visitor on Saturday.',
        explanation: 'The whole clause “which volunteers opened in May” adds detail about the garden.',
    },
    {
        id: 'parenthesis-mastery-insert-commas',
        type: MasteryQuestionType.PUNCTUATION_EDIT,
        instructions: 'Insert a pair of commas to show that Ravi chose to cycle despite the wind.',
        originalText: 'Ravi decided although the wind was getting stronger to cycle home.',
        correctSentence: 'Ravi decided, although the wind was getting stronger, to cycle home.',
        explanation: 'The commas enclose “although the wind was getting stronger”. The main sentence is “Ravi decided to cycle home.”',
    },
    {
        id: 'parenthesis-mastery-swap-dashes',
        type: MasteryQuestionType.PUNCTUATION_EDIT,
        instructions: 'Replace the two dashes with brackets.',
        originalText: 'The bakery – one of the oldest shops on the street – sells honey biscuits.',
        correctSentence: 'The bakery (one of the oldest shops on the street) sells honey biscuits.',
        explanation: 'The brackets enclose exactly the same words as the dashes did.',
    },
    {
        id: 'parenthesis-mastery-fix-commas',
        type: MasteryQuestionType.PUNCTUATION_EDIT,
        instructions: 'Move both commas so they enclose the whole extra description of the violin.',
        originalText: 'The violin stored, in a velvet, case belonged to our music teacher.',
        correctSentence: 'The violin, stored in a velvet case, belonged to our music teacher.',
        explanation: 'Keep “stored in a velvet case” together between the commas.',
    },
    {
        id: 'parenthesis-mastery-dashes-completion',
        type: MasteryQuestionType.COMPLETE,
        instructions: 'Choose the option that uses dashes correctly to add the lighthouse’s former use.',
        sentenceBefore: 'The lighthouse ',
        sentenceAfter: ' is now a museum.',
        options: questionChoices('– once a lookout tower –', [
            '– once – a lookout tower',
            'once a – lookout tower –',
            'once a lookout – tower –',
        ]),
        explanation: 'The dashes enclose “once a lookout tower”. Take that detail out and “The lighthouse is now a museum” remains.',
    },
    {
        id: 'parenthesis-mastery-commas-completion',
        type: MasteryQuestionType.COMPLETE,
        instructions: 'Choose the option that replaces the brackets with a correctly placed pair of commas.',
        question: 'The helmet (which had a cracked strap) was set aside.',
        sentenceBefore: 'The helmet',
        sentenceAfter: ' was set aside.',
        options: questionChoices(', which had a cracked strap,', [
            ', which had, a cracked strap',
            ' which, had a cracked strap,',
            ' which had a cracked, strap,',
        ]),
        explanation: 'Put the first comma before “which” and the second after “strap”.',
    },
    {
        id: 'parenthesis-mastery-judge-commas',
        type: MasteryQuestionType.TABLE,
        instructions: 'Tick one box in each row to show whether the commas are used correctly.',
        rowHeader: 'Sentence',
        columns: [correct, incorrect],
        rows: [
            { id: 'frog', text: 'The tree frog, which is small enough to sit on a leaf, can jump a long way.', correctType: correct },
            { id: 'bag', text: 'My bag held a spare shirt, a towel and, a water bottle.', correctType: incorrect },
            { id: 'stall', text: 'The stall sold pears, plums, peaches and cherries.', correctType: correct },
            { id: 'boat', text: 'Our boat, painted, bright blue drifted towards the bank.', correctType: incorrect },
        ],
        explanation: 'The frog’s extra detail needs a comma on each side. Commas in a list go between whole items. The boat’s whole extra detail is “painted bright blue”.',
    },
    {
        id: 'parenthesis-mastery-judge-pairs',
        type: MasteryQuestionType.TABLE,
        instructions: 'Tick one box in each row to show whether the marks enclose the whole parenthesis.',
        rowHeader: 'Sentence',
        columns: [correct, incorrect],
        rows: [
            { id: 'clock', text: 'The clock – a wedding present from Auntie Jo – still chimes every hour.', correctType: correct },
            { id: 'key', text: 'The key (hidden under the flowerpot opened) the side door.', correctType: incorrect },
            { id: 'hike', text: 'The hike, which took four hours, ended beside a waterfall.', correctType: correct },
            { id: 'cake', text: 'The cake – still warm from the oven, was ready to serve.', correctType: incorrect },
        ],
        explanation: 'The key’s brackets should close after “flowerpot”. The cake’s extra detail needs matching marks.',
    },
    {
        id: 'parenthesis-mastery-essential-detail',
        type: MasteryQuestionType.SELECT,
        clauseType: ClauseType.PARENTHESIS,
        instructions: 'Select the detail that tells you which plants need water.',
        question: 'Only some of the plants need water.',
        chunks: [
            { id: 'time', text: 'After lunch, ', isCorrect: false },
            { id: 'subject', text: 'Leo, ', isCorrect: false },
            { id: 'parenthesis', text: 'our gardening monitor, ', isCorrect: false },
            { id: 'action', text: 'will water the plants ', isCorrect: false },
            { id: 'essential', text: 'that are wilting.', isCorrect: true },
        ],
        explanation: '“That are wilting” picks out the plants Leo will water. “Our gardening monitor” is extra information about Leo.',
    },
    {
        id: 'parenthesis-mastery-bracket-boundaries',
        type: MasteryQuestionType.MULTI_SELECT,
        instructions: 'Select the first and last words that should go inside a pair of brackets.',
        chunks: wordChoices('The notebook a souvenir from the planetarium lay open on the desk.', ['a', 'planetarium']),
        explanation: 'The complete detail is “a souvenir from the planetarium”.',
    },
    {
        id: 'parenthesis-mastery-sentence-bank',
        type: MasteryQuestionType.WORD_BANK,
        instructions: 'Use each word group once. Start with the person’s name and put the extra detail immediately after it.',
        sentenceParts: ['', ' ', ' ', ' ', '.'],
        wordBank: ['across the lake', '(who volunteered to go first)', 'Amira', 'paddled'],
        answers: ['Amira', '(who volunteered to go first)', 'paddled', 'across the lake'],
        explanation: '“Amira paddled across the lake” is the main sentence. The bracketed clause adds a detail about Amira.',
    },
    {
        id: 'parenthesis-mastery-build-sentence',
        type: MasteryQuestionType.WRITTEN_RESPONSE,
        instructions: 'Use all four word groups to write one sentence. Put a pair of commas around the extra information.',
        question: 'found a fossil\nwho studies rocks\nduring the beach walk\nEllie',
        modelAnswer: 'Ellie, who studies rocks, found a fossil during the beach walk.',
        checklist: [
            'Use all four word groups once.',
            'Place “who studies rocks” after “Ellie” and put a comma on each side.',
            '“During the beach walk” can go at the end. If you put it at the start, use a comma after it.',
            'Begin with a capital letter and end with a full stop.',
        ],
    },
];
