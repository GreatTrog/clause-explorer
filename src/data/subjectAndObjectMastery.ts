import { GrammarModule } from '../types';
import { MasteryQuestionType } from './masteryQuestions';
import type { MasteryQuestion } from './masteryQuestions';
import { wordChoices } from './questionChoices';

const select = (id: string, instructions: string, sentence: string, answer: string, explanation: string): MasteryQuestion => ({
    id: `subject-object-mastery-${id}`,
    type: MasteryQuestionType.SELECT,
    clauseType: GrammarModule.SUBJECT_AND_OBJECT,
    instructions,
    chunks: wordChoices(sentence, [answer]),
    explanation,
});

const selectWords = (
    id: string, instructions: string, sentence: string, answer: string[], explanation: string,
): MasteryQuestion => ({
    id: `subject-object-mastery-${id}`,
    type: MasteryQuestionType.MULTI_SELECT,
    instructions,
    chunks: wordChoices(sentence, answer),
    explanation,
});

const labelRoles = (
    id: string, question: string, groups: [text: string, role: 'Subject (S)' | 'Object (O)'][], explanation: string,
): MasteryQuestion => ({
    id: `subject-object-mastery-${id}`,
    type: MasteryQuestionType.TABLE,
    instructions: 'Label each underlined word or group as subject (S) or object (O).',
    question,
    rowHeader: 'Underlined words',
    columns: ['Subject (S)', 'Object (O)'],
    rows: groups.map(([text, correctType], index) => ({ id: String(index), text, correctType })),
    explanation,
});

export const SUBJECT_AND_OBJECT_MASTERY_QUESTIONS: MasteryQuestion[] = [
    select('ropes', 'Select the subject of the main clause.',
        'While Ben checked the ropes, Lara inflated the dinghy.', 'Lara',
        '“Lara” is the subject of the main clause. “Ben” is the subject of the clause beginning with “While”.'),
    select('puzzle', 'Select the subject of the main clause.',
        'Although Hugo finished the puzzle first, I counted the pieces.', 'I',
        '“I” is the subject of “counted”. “Hugo” is the subject of “finished” in the opening clause.'),
    select('sparrows', 'Select the direct object of the verb “watched”.',
        'Outside, he watched them while the sparrows gathered.', 'them',
        '“Them” is the direct object of “watched”. It tells us who or what he watched.'),
    select('rehearsal', 'Select the subject of the sentence.',
        'During rehearsal, Avery promised to call Taylor after the show.', 'Avery',
        '“Avery” is the subject of “promised”. “Taylor” tells us who Avery promised to call.'),
    selectWords('mouse', 'Select every word in the subject.',
        'A little brown mouse slipped behind the cupboard.', ['A', 'little', 'brown', 'mouse'],
        '“A little brown mouse” is the whole subject. “Behind the cupboard” tells us where it went.'),
    selectWords('bottles', 'Select every word in the direct object.',
        'The stallholder wrapped three green glass bottles in newspaper.', ['three', 'green', 'glass', 'bottles'],
        '“Three green glass bottles” is what the stallholder wrapped. “In newspaper” tells us what was used for wrapping.'),
    selectWords('lodger', 'Select every word in the subject of the main clause.',
        'While the kettle boiled, our new lodger set out two mugs.', ['our', 'new', 'lodger'],
        '“Our new lodger” is the whole subject of the main clause. “The kettle” is the subject of the opening clause.'),
    selectWords('sketchbooks', 'Select every word in the direct object of “collected”.',
        'After Ellis cleared the desks, we collected those blue sketchbooks.', ['those', 'blue', 'sketchbooks'],
        '“Those blue sketchbooks” is what we collected. “The desks” is the direct object of “cleared”.'),
    labelRoles('parcel', 'When __Asha__ untied __the string__, __she__ lifted __the lid__.',
        [['Asha', 'Subject (S)'], ['the string', 'Object (O)'], ['she', 'Subject (S)'], ['the lid', 'Object (O)']],
        'Asha untied the string, so “Asha” is the subject and “the string” is the object of “untied”. “She” is the subject and “the lid” is the object of “lifted”.'),
    labelRoles('beach', '__We__ searched __the beach__ until __Milo__ found __a smooth pebble__.',
        [['We', 'Subject (S)'], ['the beach', 'Object (O)'], ['Milo', 'Subject (S)'], ['a smooth pebble', 'Object (O)']],
        '“We” searched “the beach”. “Milo” found “a smooth pebble”. In each clause, the first group is the subject and the second is the object.'),
    labelRoles('relay', 'Before __Leila__ caught __the baton__, __Sam__ passed __it__ carefully.',
        [['Leila', 'Subject (S)'], ['the baton', 'Object (O)'], ['Sam', 'Subject (S)'], ['it', 'Object (O)']],
        '“Leila” is the subject of “caught” and “the baton” is its object. “Sam” is the subject of “passed” and “it” is its object.'),
    labelRoles('display', 'Because __the bright lights__ attracted __insects__, __the shopkeeper__ switched off __the window display__.',
        [['the bright lights', 'Subject (S)'], ['insects', 'Object (O)'], ['the shopkeeper', 'Subject (S)'], ['the window display', 'Object (O)']],
        '“The bright lights” attracted “insects”. “The shopkeeper” switched off “the window display”. Find each subject and object by looking at its own verb.'),
];
