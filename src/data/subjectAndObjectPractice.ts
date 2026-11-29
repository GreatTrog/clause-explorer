import { GrammarModule } from '../types';
import type { Chunk, PracticeQuestion } from './practiceQuestions';
import { questionChoices, wordChoices } from './questionChoices';

const type = GrammarModule.SUBJECT_AND_OBJECT;

const select = (
    id: string, instructions: string, chunks: Chunk[], hint: string, explanation: string,
): PracticeQuestion => ({ id: `subject-object-practice-${id}`, type, instructions, chunks, hint, explanation });

const selectGroup = (groups: string[], answer: string) => groups.map((text, index) => ({
    id: String(index),
    text,
    isCorrect: text.trim() === answer,
}));

const choose = (
    id: string, instructions: string, question: string, answer: string, distractors: string[], explanation: string,
): PracticeQuestion => ({
    id: `subject-object-practice-${id}`,
    type,
    instructions,
    question,
    options: questionChoices(answer, distractors),
    hint: explanation,
    explanation,
});

const selectSubject = 'Select the subject in the sentence.';
const selectObject = 'Select the direct object in the sentence.';
const chooseSubject = 'Which option shows the subject of the sentence?';
const chooseObject = 'Which option shows the direct object of the sentence?';

export const SUBJECT_AND_OBJECT_PRACTICE_QUESTIONS: PracticeQuestion[] = [
    select('draws', selectSubject, wordChoices('Pippa draws boats in her notebook.', ['Pippa']),
        'Who draws the boats?', '“Pippa” is the subject of “draws”.'),
    select('warms', selectSubject, selectGroup(['The winter sun ', 'warmed ', 'the stone wall.'], 'The winter sun'),
        'Which whole group names what warmed the wall?', '“The winter sun” is the whole subject of “warmed”.'),
    select('sweeps', selectSubject, wordChoices('After lunch, Ravi swept the steps.', ['Ravi']),
        'Who swept the steps?', '“Ravi” is the subject. “After lunch” tells us when Ravi swept the steps.'),
    select('shakes', selectSubject,
        selectGroup(['Beside the pond, ', 'a shaggy dog ', 'shook ', 'its paws.'], 'a shaggy dog'),
        'Which group tells you who shook its paws?', '“A shaggy dog” is the subject. “Beside the pond” tells us where it happened.'),
    select('carries', selectObject,
        selectGroup(['Felix ', 'carried ', 'a stack of trays ', 'into the hall.'], 'a stack of trays'),
        'What did Felix carry?', '“A stack of trays” is the direct object of “carried”.'),
    select('spotted', selectObject, wordChoices('Yesterday, they spotted us near the bridge.', ['us']),
        'Who did they spot?', '“Us” is the direct object of “spotted”. “They” is the subject.'),
    select('scrubs', selectObject,
        selectGroup(['With a brush, ', 'Eva ', 'scrubbed ', 'the muddy boots ', 'outside.'], 'the muddy boots'),
        'What did Eva scrub?', '“The muddy boots” is the direct object. “With a brush” tells us how she scrubbed them.'),
    choose('photograph', chooseSubject, 'At the market, Hassan photographed Maya beside a flower stall.',
        'Hassan', ['the market', 'Maya', 'a flower stall'], '“Hassan” is the subject because Hassan did the photographing.'),
    choose('tunnel', chooseSubject, 'Under the old bridge, the narrow path led to a tunnel.',
        'the narrow path', ['the old bridge', 'path', 'a tunnel'], '“The narrow path” is the whole subject. The opening phrase tells us where the path was.'),
    choose('matches', chooseSubject, 'Before the match, we practised our passes on the court.',
        'we', ['the match', 'our passes', 'the court'], '“We” is the subject of “practised”.'),
    choose('packed', chooseObject, 'Before dawn, Zain packed his lunch in the kitchen.',
        'his lunch', ['dawn', 'Zain', 'the kitchen'], '“His lunch” is the direct object because it is what Zain packed.'),
    choose('rescued', chooseObject, 'During the storm, Liv rescued a tiny hedgehog from the drain.',
        'a tiny hedgehog', ['the storm', 'Liv', 'the drain'], '“A tiny hedgehog” is the direct object of “rescued”. “From the drain” tells us where Liv rescued it from.'),
    choose('underlined', 'What is the role of the underlined words?', 'The wind scattered __the dry leaves__ across the path.',
        'Direct object', ['Subject', 'Verb', 'Adverbial of place'], '“The dry leaves” is the direct object. It tells us what the wind scattered.'),
    choose('glowed', 'Which option describes the sentence?', 'The lamp glowed on the windowsill.',
        'The sentence has no direct object.', ['“The lamp” is the direct object.', '“Glowed” is the direct object.', '“The windowsill” is the direct object.'],
        '“The lamp” is the subject. “On the windowsill” tells us where it glowed, so the sentence has no direct object.'),
];
