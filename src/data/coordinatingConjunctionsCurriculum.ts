import { GrammarModule } from '../types';
import type { LearnPage } from './curriculum';

const type = GrammarModule.COORDINATING_CONJUNCTIONS;

export const COORDINATING_CONJUNCTIONS_CURRICULUM: LearnPage[] = [
    {
        id: 'coordinating-learn-words',
        type,
        title: 'Co-ordinating conjunctions join equal parts',
        definition: 'A **co-ordinating conjunction** links words, phrases or clauses that have the same role. Look out for **and**, **but** and **or**.',
        mascotDialogue: 'Here, “and” links two nouns. Both name something in the basket.',
        exampleSentence: 'The basket held pears and plums.',
        highlightedText: ' and ',
    },
    {
        id: 'coordinating-learn-phrases',
        type,
        title: 'Use “or” to give a choice',
        definition: '**Or** offers alternatives. Each choice can be a single word or a whole phrase.',
        mascotDialogue: 'Read the groups on either side of “or”. Each group names a possible prize.',
        exampleSentence: 'You can choose a striped scarf or a woollen hat.',
        highlightedText: ['a striped scarf', 'a woollen hat'],
    },
    {
        id: 'coordinating-learn-clauses',
        type,
        title: 'Join two main clauses',
        definition: 'A co-ordinating conjunction can join two **main clauses**. Each main clause could be a sentence on its own.',
        mascotDialogue: '“The hall was empty” and “the lights were still on” could each stand alone. “But” shows the contrast.',
        exampleSentence: 'The hall was empty, but the lights were still on.',
        highlightedText: ' but ',
    },
    {
        id: 'coordinating-learn-meaning',
        type,
        title: 'Choose the link that fits the meaning',
        definition: '**And** adds information, **but** shows a contrast, and **or** offers a choice. Read the whole sentence before filling a gap.',
        mascotDialogue: 'The second part adds another event. “And” fits the meaning.',
        exampleSentence: 'Lina wound up the toy and its wheels started turning.',
        highlightedText: ' and ',
    },
    {
        id: 'coordinating-learn-subordinating',
        type,
        title: 'Spot the two kinds of conjunction',
        definition: 'A **subordinating conjunction** such as **because**, **although** or **when** introduces a clause that depends on another clause. A co-ordinating conjunction joins parts of equal grammatical status.',
        mascotDialogue: 'Here, “because” introduces the reason. “And” joins the two things we did inside.',
        exampleSentence: 'Because the pitch was flooded, we stayed indoors and played chess.',
        highlightedText: ['Because', ' and '],
    },
    {
        id: 'coordinating-learn-two-links',
        type,
        title: 'A sentence can contain more than one link',
        definition: 'Check what each conjunction joins. One co-ordinating conjunction might link nouns, while another links clauses in the same sentence.',
        mascotDialogue: '“Or” links two things to borrow. “But” links the borrowing rule to the reminder.',
        exampleSentence: 'You may borrow a comic or a magazine, but you must return it by Friday.',
        highlightedText: [' or ', ' but '],
    },
];
