import { ClauseType } from '../types';
import type { PracticeQuestion } from './practiceQuestions';
import { questionChoices } from './questionChoices';

const type = ClauseType.PARENTHESIS;

export const PARENTHESIS_PRACTICE_QUESTIONS: PracticeQuestion[] = [
    {
        id: 'parenthesis-practice-brackets-choice',
        type,
        instructions: 'Choose the sentence with brackets in the correct place.',
        question: 'Which pair of brackets encloses the whole extra detail?',
        options: questionChoices('The telescope (a present from Gran) stood by the window.', [
            '(The telescope) a present from Gran stood by the window.',
            'The telescope a present (from Gran) stood by the window.',
            'The telescope (a present from Gran stood) by the window.',
        ]),
        hint: 'Take out everything inside the brackets. “The telescope stood by the window” should remain.',
        explanation: 'The brackets go around “a present from Gran”. The telescope still needs to be the subject of the sentence.',
    },
    {
        id: 'parenthesis-practice-commas-choice',
        type,
        instructions: 'Choose the sentence with commas in the correct places.',
        question: 'Where do the commas go?',
        options: questionChoices('Jaya, who had drawn the map, led the group.', [
            'Jaya, who had drawn, the map led the group.',
            'Jaya who, had drawn the map, led the group.',
            'Jaya who had drawn the map, led, the group.',
        ]),
        hint: 'The whole clause “who had drawn the map” adds information about Jaya.',
        explanation: 'The two commas enclose “who had drawn the map”. The main sentence is “Jaya led the group.”',
    },
    {
        id: 'parenthesis-practice-dashes-choice',
        type,
        instructions: 'Choose the sentence with both dashes in the correct places.',
        question: 'Which dashes enclose the extra detail about the pear tree?',
        options: questionChoices('The pear tree – the oldest in the orchard – survived the storm.', [
            'The pear tree – the oldest in – the orchard survived the storm.',
            'The pear tree the oldest – in the orchard – survived the storm.',
            'The pear tree – the oldest in the orchard survived – the storm.',
        ]),
        hint: 'Keep “the oldest in the orchard” together.',
        explanation: 'Put the dashes around the complete description “the oldest in the orchard”.',
    },
    {
        id: 'parenthesis-practice-replace-brackets',
        type,
        instructions: 'Choose what could be used in place of the brackets.',
        question: 'The mural (painted by local artists) covers the station wall.',
        options: questionChoices('A pair of dashes', [
            'A pair of hyphens', 'Two full stops', 'Two question marks',
        ]),
        hint: 'Look for another pair of marks that can set off the whole extra detail.',
        explanation: 'A pair of dashes can enclose “painted by local artists”.',
    },
    {
        id: 'parenthesis-practice-replace-dashes',
        type,
        instructions: 'Choose what could replace both dashes.',
        question: 'The footpath – still wet from the rain – led to a pond.',
        options: questionChoices('A pair of commas', [
            'One comma after “footpath”', 'One comma after “rain”', 'Two apostrophes',
        ]),
        hint: 'An interruption needs an opening mark and a closing mark.',
        explanation: 'Put one comma after “footpath” and one after “rain”.',
    },
    {
        id: 'parenthesis-practice-essential-detail',
        type,
        instructions: 'Which words tell you exactly which boots should go on the tray?',
        question: 'Put the boots that are muddy on the tray, an old baking tray beside the back door.',
        options: questionChoices('that are muddy', [
            'an old baking tray', 'beside the back door', 'on the tray',
        ]),
        hint: '“The boots that are muddy” picks out a group of boots.',
        explanation: '“That are muddy” tells you which boots belong on the tray.',
    },
    {
        id: 'parenthesis-practice-find-bracketed-detail',
        type,
        instructions: 'Tap the extra information.',
        chunks: [
            { id: 'subject', text: 'The puppet ', isCorrect: false },
            { id: 'detail', text: '(made from an old sock) ', isCorrect: true },
            { id: 'predicate', text: 'had two bright buttons for eyes.', isCorrect: false },
        ],
        hint: 'Read the words inside the brackets.',
        explanation: '“Made from an old sock” adds information about the puppet.',
    },
    {
        id: 'parenthesis-practice-find-main-sentence',
        type,
        instructions: 'Which sentence is left when you remove the parenthesis?',
        question: 'Mr Patel, our new caretaker, unlocked the hall.',
        options: questionChoices('Mr Patel unlocked the hall.', [
            'Our new caretaker unlocked the hall.', 'Mr Patel, our new caretaker.', 'Unlocked the hall.',
        ]),
        hint: 'Lift out the words between the commas.',
        explanation: 'Remove “our new caretaker” and both commas. “Mr Patel unlocked the hall” remains.',
    },
    {
        id: 'parenthesis-practice-insert-brackets-phrase',
        type,
        instructions: 'Add a pair of brackets around the extra detail.',
        text: 'The garden shed a former henhouse now stores our tools.',
        correctSentence: 'The garden shed (a former henhouse) now stores our tools.',
        explanation: 'Put the brackets around “a former henhouse”.',
    },
    {
        id: 'parenthesis-practice-insert-brackets-clause',
        type,
        instructions: 'Add a pair of brackets to show the extra information.',
        text: 'The tram which first ran in 1902 still carries passengers.',
        correctSentence: 'The tram (which first ran in 1902) still carries passengers.',
        explanation: 'Open the brackets before “which” and close them after “1902”.',
    },
    {
        id: 'parenthesis-practice-insert-commas-phrase',
        type,
        instructions: 'Add a pair of commas to mark the parenthesis.',
        text: 'The otter slick with river water slipped under the roots.',
        correctSentence: 'The otter, slick with river water, slipped under the roots.',
        explanation: 'Put one comma after “otter” and one after “water”.',
    },
    {
        id: 'parenthesis-practice-insert-commas-clause',
        type,
        instructions: 'Add a pair of commas around the extra information.',
        text: 'Nell who knew the shortcut reached the gate first.',
        correctSentence: 'Nell, who knew the shortcut, reached the gate first.',
        explanation: 'The commas enclose “who knew the shortcut”.',
    },
];
