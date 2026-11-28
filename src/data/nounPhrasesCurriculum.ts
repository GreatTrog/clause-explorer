import { GrammarModule } from '../types';
import type { LearnPage } from './curriculum';

const type = GrammarModule.NOUN_PHRASES;

export const NOUN_PHRASES_CURRICULUM: LearnPage[] = [
    {
        id: 'noun-phrases-learn-head',
        type,
        title: 'Find the main noun',
        definition: 'A **noun phrase** is built around a noun. The **head noun** tells you the main thing the phrase names.',
        mascotDialogue: '“Those red mittens” names something. “Mittens” is the head noun.',
        exampleSentence: 'Those red mittens belong to Ivo.',
        highlightedText: 'Those red mittens',
    },
    {
        id: 'noun-phrases-learn-before',
        type,
        title: 'Look before the noun',
        definition: 'A noun phrase can include a **determiner** such as **the**, **my** or **those**, and one or more **adjectives** that describe the noun.',
        mascotDialogue: '“The” introduces the bowl. “Round” and “wooden” tell us what kind of bowl it is.',
        exampleSentence: 'We washed the round wooden bowl.',
        highlightedText: 'the round wooden bowl',
    },
    {
        id: 'noun-phrases-learn-after',
        type,
        title: 'Look after the noun too',
        definition: 'An **expanded noun phrase** can include a group of words after the noun. Groups beginning with **of**, **with** or **about** often tell us more about the noun.',
        mascotDialogue: '“With the silver buckle” tells you which belt we mean. Include it when selecting the whole phrase.',
        exampleSentence: 'The belt with the silver buckle belongs to Ana.',
        highlightedText: 'The belt with the silver buckle',
    },
    {
        id: 'noun-phrases-learn-boundary',
        type,
        title: 'Find the edges of the phrase',
        definition: 'To find the longest noun phrase, include all the words that belong with its head noun. Check which words describe the noun and which tell you about the action.',
        mascotDialogue: '“Of buttons” tells you what was in the jar. “Softly” tells you how it rattled.',
        exampleSentence: 'A small jar of buttons rattled softly.',
        highlightedText: 'A small jar of buttons',
    },
    {
        id: 'noun-phrases-learn-jobs',
        type,
        title: 'Find noun phrases in different places',
        definition: 'A noun phrase can name who or what the sentence is about. It can also name something affected by the action, or identify something after a verb such as **is** or **was**.',
        mascotDialogue: 'The sentence tells us what the prize was. The whole group after “was” names the prize.',
        exampleSentence: 'The prize was a bundle of coloured pencils.',
        highlightedText: 'a bundle of coloured pencils',
    },
    {
        id: 'noun-phrases-learn-clause',
        type,
        title: 'Compare a noun phrase and a clause',
        definition: 'A **noun phrase** is built around a noun. A **clause** is built around a verb. A relative clause can sit inside a noun phrase and tell you more about its head noun.',
        mascotDialogue: '“That glows in the dark” is a relative clause. It tells us which sticker, so it belongs inside the whole noun phrase.',
        exampleSentence: 'The sticker that glows in the dark is mine.',
        highlightedText: 'The sticker that glows in the dark',
    },
];
