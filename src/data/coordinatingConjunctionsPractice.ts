import { GrammarModule } from '../types';
import type { PracticeQuestion } from './practiceQuestions';
import { questionChoices, wordChoices } from './questionChoices';

const type = GrammarModule.COORDINATING_CONJUNCTIONS;

const spot = (id: string, sentence: string, answer: string, hint: string, explanation: string): PracticeQuestion => ({
    id: `coordinating-practice-${id}`,
    type,
    instructions: 'Select the co-ordinating conjunction in the sentence.',
    chunks: wordChoices(sentence, [answer]),
    hint,
    explanation,
});

const choose = (
    id: string, instructions: string, question: string | undefined, answer: string, distractors: string[], explanation: string,
): PracticeQuestion => ({
    id: `coordinating-practice-${id}`,
    type,
    instructions,
    question,
    options: questionChoices(answer, distractors),
    hint: explanation,
    explanation,
});

export const COORDINATING_CONJUNCTIONS_PRACTICE_QUESTIONS: PracticeQuestion[] = [
    spot('seeds', 'Mila planted basil and dill on the windowsill.', 'and',
        'Look for the word that joins the two things Mila planted.', '“And” joins the nouns “basil” and “dill”.'),
    spot('drink', 'Would you prefer a mug of milk or a glass of squash?', 'or',
        'Which word offers a choice?', '“Or” joins two noun phrases and offers a choice between them.'),
    spot('stream', 'We reached the stream, but the stepping stones were underwater.', 'but',
        'Look for the word that introduces an unexpected difficulty.', '“But” links two main clauses and shows a contrast.'),
    spot('mosaic', 'Although the room was cold, Noor stayed and finished the mosaic.', 'and',
        '“Although” introduces the opening clause. Which word links the two things Noor did?', '“And” joins “stayed” and “finished the mosaic”.'),
    spot('scarf', 'The scarf looked thin, but it kept me warm when the wind picked up.', 'but',
        'Look for the word that links two main clauses with a contrast.', '“But” links the two main clauses. “When” introduces a subordinate clause.'),
    spot('sketch', 'If there is time, we can sketch the fountain or visit the gallery.', 'or',
        'Which word links the activities we can choose from?', '“Or” links the two possible activities. “If” introduces a condition.'),
    choose('find-sentence', 'Select the sentence that contains a co-ordinating conjunction.', undefined,
        'The curtain rose and the dancers stepped forward.', [
            'We took our seats near the back.',
            'The audience clapped when the music stopped.',
            'Although the stage was small, every dancer had room.',
        ], '“And” joins two main clauses. “When” and “Although” introduce subordinate clauses.'),
    choose('find-word-link', 'Select the sentence in which “or” joins two single nouns.', undefined,
        'We could pack grapes or peaches.', [
            'We could pack a box of grapes or a bag of peaches.',
            'We could pack grapes or we could buy lunch.',
            'We could pack grapes or stop at the café.',
        ], 'Only “grapes or peaches” joins two single nouns.'),
    choose('gap-contrast', 'Select the conjunction that shows a contrast.', 'The shell looked heavy, ___ it was almost weightless.',
        'but', ['and', 'or', 'because'], '“But” shows the contrast between looking heavy and feeling almost weightless.'),
    choose('gap-choice', 'Select the conjunction that shows a choice.', 'We can meet by the clock tower ___ at the station entrance.',
        'or', ['but', 'and', 'while'], '“Or” links two alternatives for where to meet.'),
    choose('gap-addition', 'Select the conjunction that adds a second action.', 'For the display, draw a map ___ label the rivers.',
        'and', ['but', 'or', 'although'], '“And” links two instructions that should both be followed.'),
    choose('joined-phrases', 'Select the two groups of words joined by “and”.', 'Arun found a smooth pebble and a broken tile.',
        'a smooth pebble / a broken tile', ['Arun / a broken tile', 'Arun found / a broken tile', 'a smooth pebble / tile'],
        '“And” links both complete noun phrases. Each names something Arun found.'),
    choose('joined-clauses', 'Select the sentence in which “but” joins two main clauses.', undefined,
        'The desk was old, but its drawers slid open easily.', [
            'The desk was old but sturdy.',
            'The desk had narrow but deep drawers.',
            'The desk was small but surprisingly useful.',
        ], 'Both “The desk was old” and “its drawers slid open easily” could stand alone.'),
    choose('identify-word-type', 'What is the grammatical term for the underlined word?', 'We could take the lift __or__ climb the stairs.',
        'a co-ordinating conjunction', ['a subordinating conjunction', 'a preposition', 'an adverb'],
        '“Or” links two alternatives with the same role in the sentence.'),
];
