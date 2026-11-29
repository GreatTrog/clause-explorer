import { ClauseType } from '../types';
import type { LearnPage } from './curriculum';

const type = ClauseType.CAPITAL_LETTERS_AND_FULL_STOPS;

export const CAPITAL_LETTERS_CURRICULUM: LearnPage[] = [
    {
        id: 'capitals-full-stops-learn-start-and-end',
        type,
        title: 'Start with a Capital, End with a Full Stop',
        definition: 'Start every sentence with a **capital letter**. Use a **full stop (.)** to end a statement.',
        mascotDialogue: 'The first word starts with a capital H. The full stop shows where the statement ends.',
        exampleSentence: 'Hail rattled against the roof.',
        highlightedText: ['H', '.'],
    },
    {
        id: 'capitals-full-stops-learn-boundaries',
        type,
        title: 'Find the End of Each Sentence',
        definition: 'When a passage runs together, look for where one complete sentence ends and the next begins. Put a full stop after the first statement and give the next sentence a capital letter.',
        mascotDialogue: '“The wind dropped” and “the waves grew calmer” can each stand on their own. Put the full stop after “dropped” and start “The” with a capital T.',
        exampleSentence: 'The wind dropped. The waves grew calmer.',
        highlightedText: 'dropped. The',
    },
    {
        id: 'capitals-full-stops-learn-names',
        type,
        title: 'Names of People and Places',
        definition: 'Start people’s names and the names of particular places with capitals, wherever they appear in a sentence. A name can have more than one word.',
        mascotDialogue: '“River” is usually a lower-case word. Here it is part of the place name “River Severn”, so both words start with capitals.',
        exampleSentence: 'We met Ruby James beside the River Severn.',
        highlightedText: ['Ruby James', 'River Severn'],
    },
    {
        id: 'capitals-full-stops-learn-common-nouns',
        type,
        title: 'Names and Everyday Nouns',
        definition: 'Use lower-case letters for everyday nouns within a sentence. Use a capital when the word forms part of a name or title.',
        mascotDialogue: 'The first “aunt” tells us how someone is related to the speaker. “Aunt Lina” is what we call this particular person.',
        exampleSentence: 'My aunt put the card addressed to Aunt Lina on the shelf.',
        highlightedText: ['My aunt', 'Aunt Lina'],
    },
    {
        id: 'capitals-full-stops-learn-days-months-i',
        type,
        title: 'Days, Months and the Pronoun I',
        definition: 'Give days of the week and months of the year a capital letter. Write the pronoun **I** as a capital wherever it appears.',
        mascotDialogue: 'Tuesday, October and I all need capitals even though they come after the first word.',
        exampleSentence: 'On Tuesday, I put the October timetable on the wall.',
        highlightedText: ['Tuesday', 'I', 'October'],
    },
    {
        id: 'capitals-full-stops-learn-questions',
        type,
        title: 'Full Stop or Question Mark?',
        definition: 'Use a **question mark** for a direct question. Use a **full stop** for a statement that reports what someone asked.',
        mascotDialogue: '“Where did the puppy go?” asks directly. The example tells us that Mae asked, so it ends with a full stop.',
        exampleSentence: 'Mae asked where the puppy had gone.',
        highlightedText: '.',
    },
    {
        id: 'capitals-full-stops-learn-reporting-clause',
        type,
        title: 'Finish the Reporting Clause',
        definition: 'A question mark inside inverted commas ends the spoken question. When the sentence finishes with a reporting clause that tells you who spoke, put a full stop after that clause.',
        mascotDialogue: 'The question mark belongs to Sami’s words. The full stop after “Sami” finishes the whole sentence.',
        exampleSentence: '“Is the gate open?” asked Sami. He waited by the fence.',
        highlightedText: ['?”', 'asked Sami.'],
    },
];
