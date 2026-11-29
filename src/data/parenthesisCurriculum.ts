import { ClauseType } from '../types';
import type { LearnPage } from './curriculum';

export const PARENTHESIS_CURRICULUM: LearnPage[] = [
    {
        id: 'parenthesis-learn-extra-detail',
        type: ClauseType.PARENTHESIS,
        title: 'Extra Information',
        definition: 'A **parenthesis** adds extra information to a sentence. You can lift out the extra words and the main sentence still makes sense.',
        mascotDialogue: 'Lift out “a gift from her uncle” and read what is left. “Zara’s kite flew over the dunes.”',
        exampleSentence: 'Zara’s kite (a gift from her uncle) flew over the dunes.',
        highlightedText: '(a gift from her uncle)',
    },
    {
        id: 'parenthesis-learn-brackets',
        type: ClauseType.PARENTHESIS,
        title: 'A Pair of Brackets',
        definition: 'Put an opening bracket **(** before the first extra word and a closing bracket **)** after the last extra word.',
        mascotDialogue: 'The extra detail begins with “which” and ends with “hill”. Check that both words are inside the brackets.',
        exampleSentence: 'The observatory (which sits on a hill) opens at dusk.',
        highlightedText: '(which sits on a hill)',
    },
    {
        id: 'parenthesis-learn-commas',
        type: ClauseType.PARENTHESIS,
        title: 'A Pair of Commas',
        definition: 'Use two commas to mark parenthesis in the middle of a sentence. The first comma opens the extra information and the second closes it.',
        mascotDialogue: 'Read across the gap. “The rowing team launched its boat.” Both commas disappear with the extra detail.',
        exampleSentence: 'The rowing team, eager to practise, launched its boat.',
        highlightedText: ', eager to practise,',
    },
    {
        id: 'parenthesis-learn-dashes',
        type: ClauseType.PARENTHESIS,
        title: 'A Pair of Dashes',
        definition: 'Dashes can make extra information stand out. Put one dash on each side when the extra words interrupt a sentence. A hyphen joins words, as in “well-known”.',
        mascotDialogue: 'The dashes draw attention to the owl’s surprise arrival. “An owl landed on the fence” still works on its own.',
        exampleSentence: 'An owl – to our surprise – landed on the fence.',
        highlightedText: '– to our surprise –',
    },
    {
        id: 'parenthesis-learn-swap-marks',
        type: ClauseType.PARENTHESIS,
        title: 'Same Detail, Different Marks',
        definition: 'Brackets, commas and dashes can mark the same extra detail. When you change the marks around an interruption, swap both marks and keep the same words inside.',
        mascotDialogue: 'Try “The ferry, named Sea Fern, leaves at noon.” Then try “The ferry – named Sea Fern – leaves at noon.”',
        exampleSentence: 'The ferry (named Sea Fern) leaves at noon.',
        highlightedText: '(named Sea Fern)',
    },
    {
        id: 'parenthesis-learn-essential-detail',
        type: ClauseType.PARENTHESIS,
        title: 'When the Detail Matters',
        definition: 'Ask whether the detail tells you exactly which people or things you mean. If removing it changes who or what you mean, keep it as part of the sentence.',
        mascotDialogue: 'Only the pupils with tickets may board. If you take out “who have tickets”, the sentence gives permission to all the pupils.',
        exampleSentence: 'The pupils who have tickets may board the coach.',
        highlightedText: 'who have tickets',
    },
];
