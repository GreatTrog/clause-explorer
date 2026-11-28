import { GrammarModule } from '../types';
import type { PracticeQuestion } from './practiceQuestions';
import { questionChoices } from './questionChoices';

const type = GrammarModule.NOUN_PHRASES;

const selectGroup = (
    id: string, groups: string[], answer: string, hint: string, explanation: string,
): PracticeQuestion => ({
    id: `noun-phrases-practice-${id}`,
    type,
    instructions: 'Select the group of words that is a noun phrase.',
    chunks: groups.map((text, index) => ({ id: String(index), text, isCorrect: text.trim() === answer })),
    hint,
    explanation,
});

const choose = (
    id: string, instructions: string, question: string, answer: string, distractors: string[], explanation: string,
): PracticeQuestion => ({
    id: `noun-phrases-practice-${id}`,
    type,
    instructions,
    question,
    options: questionChoices(answer, distractors),
    hint: explanation,
    explanation,
});

const nameGroup = (id: string, sentence: string, explanation: string) =>
    choose(id, 'What is the grammatical term for the underlined words?', sentence, 'a noun phrase',
        ['a main clause', 'a relative clause', 'an adverbial'], explanation);

const longest = (id: string, sentence: string, answer: string, distractors: string[], explanation: string) =>
    choose(id, 'Select the longest noun phrase in the sentence.', sentence, answer, distractors, explanation);

export const NOUN_PHRASES_PRACTICE_QUESTIONS: PracticeQuestion[] = [
    selectGroup('puppy', ['The sleepy puppy ', 'yawned twice, ', 'then ', 'rolled over.'], 'The sleepy puppy',
        'Which group names who yawned?', '“The sleepy puppy” is built around the noun “puppy”.'),
    selectGroup('violin', ['Yesterday, ', 'Tomas tuned ', 'his old violin ', 'very carefully.'], 'his old violin',
        'Which group tells you what Tomas tuned?', '“His old violin” names what Tomas tuned.'),
    selectGroup('hats', ['Quite suddenly, ', 'a pile of hats ', 'tumbled down ', 'and scattered.'], 'a pile of hats',
        'Which group tells you what tumbled down?', '“A pile of hats” includes “of hats”, which tells us what the pile contained.'),
    selectGroup('screen', ['Soon afterwards, ', 'the screen above the stage ', 'lit up ', 'and flickered.'], 'the screen above the stage',
        'Which group names what lit up?', '“Above the stage” tells us which screen, so it belongs to the noun phrase.'),
    longest('cakes', 'Three sticky lemon cakes disappeared quickly.', 'Three sticky lemon cakes',
        ['lemon cakes', 'cakes', 'sticky lemon cakes disappeared'], 'The whole phrase includes the number and both words describing the cakes.'),
    longest('museum', 'Our leaflet about the museum tore in half.', 'Our leaflet about the museum',
        ['Our leaflet', 'the museum', 'about the museum tore'], '“About the museum” is part of the longer noun phrase built around “leaflet”.'),
    longest('button', 'She found the tiny button with four holes.', 'the tiny button with four holes',
        ['the tiny button', 'four holes', 'found the tiny button'], '“With four holes” describes the button and belongs in the whole noun phrase.'),
    longest('bowl', 'The bowls made from recycled glass shone.', 'The bowls made from recycled glass',
        ['The bowls', 'recycled glass', 'made from recycled glass shone'], '“Made from recycled glass” tells you which bowls shone.'),
    nameGroup('ticket', 'My bookmark was __a faded ticket from the funfair__.', 'The underlined group names what the bookmark was. Its head noun is “ticket”.'),
    nameGroup('lanterns', '__The two lanterns beside the entrance__ flickered.', 'The whole group names what flickered. “Beside the entrance” tells us which lanterns.'),
    nameGroup('soup', 'We tasted __a warm bowl of tomato soup__.', 'The group names what we tasted. Its head noun is “bowl”.'),
    nameGroup('coat', '__The green coat with the deep pockets__ is mine.', 'The whole group names the coat. It includes the details that help us identify it.'),
    choose('head', 'Select the head noun in the underlined phrase.', 'I carried __a basket of ripe figs__.',
        'basket', ['figs', 'ripe', 'carried'], '“Basket” is the head noun. “Of ripe figs” describes what it contains.'),
    choose('clause-distractor', 'What is the grammatical term for the underlined words?', 'The pump __that sits beside the shed__ is broken.',
        'a relative clause', ['a noun phrase', 'a main clause', 'an adverbial'], 'The underlined words are built around the verb “sits” and tell us which pump.'),
];
