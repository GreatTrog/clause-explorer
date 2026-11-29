import { GrammarModule } from '../types';
import type { LearnPage } from './curriculum';

const type = GrammarModule.SUBJECT_AND_OBJECT;

export const SUBJECT_AND_OBJECT_CURRICULUM: LearnPage[] = [
    {
        id: 'subject-object-learn-subject',
        type,
        title: 'Find the subject',
        definition: 'The **subject** tells us who or what the clause is about. In an active clause that describes an action, the subject usually does the action.',
        mascotDialogue: 'Find the verb “opened”. Who opened the gate? “The caretaker” is the subject.',
        exampleSentence: 'The caretaker opened the gate.',
        highlightedText: 'The caretaker',
    },
    {
        id: 'subject-object-learn-object',
        type,
        title: 'Find the object',
        definition: 'In a clause that describes an action, a **direct object** usually tells us who or what the action is done to. Look for it after the verb in a statement.',
        mascotDialogue: 'Start with the verb “folded”. What did Nia fold? “The paper map” is the object.',
        exampleSentence: 'Nia folded the paper map.',
        highlightedText: 'the paper map',
    },
    {
        id: 'subject-object-learn-whole-group',
        type,
        title: 'Select the whole subject or object',
        definition: 'A subject or object can be a whole group of words or a single word such as a name or a pronoun. If it is a group, include the words that belong with the noun.',
        mascotDialogue: 'Here “The small grey rabbit” is the whole subject. “It” is the object and refers to a single thing.',
        exampleSentence: 'The small grey rabbit nibbled it.',
        highlightedText: ['The small grey rabbit', 'it'],
    },
    {
        id: 'subject-object-learn-opening-phrase',
        type,
        title: 'Look beyond the opening words',
        definition: 'A sentence can begin with a phrase that tells you when or where something happens. Find the main verb first, then ask who or what the clause is about.',
        mascotDialogue: '“Before breakfast” tells you when. Who filled the bowls? “Amir” is the subject.',
        exampleSentence: 'Before breakfast, Amir filled the bowls.',
        highlightedText: 'Amir',
    },
    {
        id: 'subject-object-learn-no-object',
        type,
        title: 'Check whether there is a direct object',
        definition: 'Some verbs can make sense without a direct object. Words after the verb can tell you where, when or how something happened.',
        mascotDialogue: '“The twins” is the subject of “laughed”. “During the show” tells you when they laughed. This sentence has no direct object.',
        exampleSentence: 'The twins laughed during the show.',
        highlightedText: 'The twins',
    },
    {
        id: 'subject-object-learn-two-clauses',
        type,
        title: 'Work with one clause at a time',
        definition: 'A sentence with two clauses can have a subject and an object in each. Find the verb in each clause. If the question asks about the **main clause**, look for the clause that can stand alone.',
        mascotDialogue: '“Omar unlocked the front door” can stand alone. Its subject is “Omar” and its object is “the front door”. In the opening clause, “Juno” is the subject and “the bell” is the object.',
        exampleSentence: 'When Juno rang the bell, Omar unlocked the front door.',
        highlightedText: ['Juno', 'the bell', 'Omar', 'the front door'],
    },
];
