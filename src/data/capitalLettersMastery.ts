import { ClauseType } from '../types';
import { MasteryQuestionType } from './masteryQuestions';
import type { MasteryQuestion } from './masteryQuestions';
import { questionChoices, wordChoices } from './questionChoices';

const fullStop = 'Full stop';
const questionMark = 'Question mark';

export const CAPITAL_LETTERS_MASTERY_QUESTIONS: MasteryQuestion[] = [
    {
        id: 'capitals-full-stops-mastery-fix-nature-passage',
        type: MasteryQuestionType.PUNCTUATION_EDIT,
        instructions: 'Add capital letters and full stops to make three complete statements.',
        originalText: 'swifts spend much of their lives in the air they catch insects as they fly in summer, they make nests under roofs',
        correctSentence: 'Swifts spend much of their lives in the air. They catch insects as they fly. In summer, they make nests under roofs.',
        editCapitalisation: true,
        explanation: 'The three statements end with “air”, “fly” and “roofs”. Each new sentence starts with a capital.',
    },
    {
        id: 'capitals-full-stops-mastery-copy-statement',
        type: MasteryQuestionType.TEXT_INPUT,
        instructions: 'Copy the sentence, adding the missing capital letters and the full stop.',
        question: 'The team will meet alisha in liverpool',
        sentenceBefore: '',
        sentenceAfter: '',
        correctAnswer: 'The team will meet Alisha in Liverpool.',
        fullSentence: true,
        multiline: true,
        explanation: '“Alisha” and “Liverpool” are names. Use a full stop to finish the statement.',
    },
    {
        id: 'capitals-full-stops-mastery-find-boundary',
        type: MasteryQuestionType.SELECT,
        clauseType: ClauseType.CAPITAL_LETTERS_AND_FULL_STOPS,
        instructions: 'Select the word that should be followed by a full stop to separate the two sentences.',
        chunks: wordChoices('The trail ends at the lighthouse From there, a ferry crosses the bay.', ['lighthouse']),
        explanation: '“The trail ends at the lighthouse” is a complete statement. The next sentence begins “From there”.',
    },
    {
        id: 'capitals-full-stops-mastery-statement-or-question',
        type: MasteryQuestionType.TABLE,
        instructions: 'Tick one box in each row to choose the correct end mark.',
        rowHeader: 'Sentence',
        columns: [fullStop, questionMark],
        rows: [
            { id: 'workshop', text: 'He asked when the workshop would finish', correctType: fullStop },
            { id: 'boats', text: 'Will the boats leave before noon', correctType: questionMark },
            { id: 'toolbox', text: 'What I needed was in the toolbox', correctType: fullStop },
            { id: 'glove', text: 'Whose glove did you find by the gate', correctType: questionMark },
        ],
        explanation: 'The workshop sentence reports a question, and the toolbox sentence makes a statement. Use question marks for the direct questions about the boats and the glove.',
    },
    {
        id: 'capitals-full-stops-mastery-finish-dialogue',
        type: MasteryQuestionType.PUNCTUATION_EDIT,
        instructions: 'Finish the reporting clause with a full stop. Start the next sentence with a capital.',
        originalText: '“Has the bus arrived?” asked Luca he looked out of the window.',
        correctSentence: '“Has the bus arrived?” asked Luca. He looked out of the window.',
        editCapitalisation: true,
        explanation: 'The spoken question already has a question mark. The whole sentence finishes after “Luca”, before “He looked out of the window.”',
    },
    {
        id: 'capitals-full-stops-mastery-person-place-title',
        type: MasteryQuestionType.MULTI_SELECT,
        instructions: 'Select every word that should start with a capital letter in this sentence.',
        chunks: wordChoices('on thursday, dev patel took the train to bath with uncle hassan.', [
            'on', 'thursday', 'dev', 'patel', 'bath', 'uncle', 'hassan',
        ]),
        explanation: 'Give capitals to the first word “On”, the day “Thursday” and the names “Dev Patel”, “Bath” and “Uncle Hassan”.',
    },
    {
        id: 'capitals-full-stops-mastery-calendar-and-i',
        type: MasteryQuestionType.MULTI_SELECT,
        instructions: 'Select all the words in both sentences that should begin with a capital letter.',
        chunks: wordChoices('the first debate took place in october. afterwards, leila and i wrote a report.', [
            'the', 'october', 'afterwards', 'leila', 'i',
        ]),
        explanation: 'Capitalise “The” and “Afterwards” at the start of their sentences, “October” and “Leila” as names, and the pronoun “I”.',
    },
    {
        id: 'capitals-full-stops-mastery-recognise-place-names',
        type: MasteryQuestionType.MULTI_SELECT,
        instructions: 'Select each word in the two place names that needs a capital letter.',
        chunks: wordChoices('We travelled along the river avon before visiting warwick castle.', [
            'river', 'avon', 'warwick', 'castle',
        ]),
        explanation: 'The two place names are “River Avon” and “Warwick Castle”. Both words in each name take capitals.',
    },
    {
        id: 'capitals-full-stops-mastery-punctuate-diary',
        type: MasteryQuestionType.PUNCTUATION_EDIT,
        instructions: 'Use capital letters and full stops to turn the diary entry into three sentences.',
        originalText: 'Before the match, priya checked the kit the team had spare boots, but nobody had brought a pump fortunately, the caretaker lent them one',
        correctSentence: 'Before the match, Priya checked the kit. The team had spare boots, but nobody had brought a pump. Fortunately, the caretaker lent them one.',
        editCapitalisation: true,
        explanation: 'Put full stops after “kit”, “pump” and “one”. Capitalise the name “Priya” and the starts of the two new sentences.',
    },
    {
        id: 'capitals-full-stops-mastery-choose-capitals',
        type: MasteryQuestionType.COMPLETE,
        instructions: 'Complete the sentence with the correctly capitalised words.',
        sentenceBefore: 'After the walk, ',
        sentenceAfter: '.',
        options: questionChoices('I showed Uncle Tariq my sketch of Loch Lomond', [
            'i showed Uncle Tariq my sketch of Loch Lomond',
            'I showed uncle Tariq my sketch of Loch Lomond',
            'I showed Uncle Tariq my Sketch of loch Lomond',
        ]),
        explanation: 'Use capitals for “I”, “Uncle Tariq” and “Loch Lomond”. “Sketch” is an everyday noun here.',
    },
    {
        id: 'capitals-full-stops-mastery-fix-capitals',
        type: MasteryQuestionType.PUNCTUATION_EDIT,
        instructions: 'Correct the capital letters in this short account.',
        originalText: 'at the workshop in exeter, dr shah showed us a model of mars. later, we made our own rockets.',
        correctSentence: 'At the workshop in Exeter, Dr Shah showed us a model of Mars. Later, we made our own rockets.',
        editCapitalisation: true,
        explanation: 'Capitalise “At” and “Later” as sentence starters, “Exeter” and “Mars” as place names, and both parts of “Dr Shah”.',
    },
    {
        id: 'capitals-full-stops-mastery-reported-questions',
        type: MasteryQuestionType.TABLE,
        instructions: 'Decide whether each line needs a full stop or a question mark.',
        rowHeader: 'Sentence',
        columns: [fullStop, questionMark],
        rows: [
            { id: 'ladder-direct', text: 'Where did you put the ladder', correctType: questionMark },
            { id: 'ladder-reported', text: 'I wondered where you had put the ladder', correctType: fullStop },
            { id: 'race-reported', text: 'Freya wanted to know who had won the race', correctType: fullStop },
            { id: 'race-direct', text: 'Who won the race', correctType: questionMark },
        ],
        explanation: 'When the sentence asks directly, use a question mark. When it tells us what somebody wondered or wanted to know, use a full stop.',
    },
    {
        id: 'capitals-full-stops-mastery-copy-two-statements',
        type: MasteryQuestionType.TEXT_INPUT,
        instructions: 'Copy these words as two sentences. Add the missing capital letters and full stops.',
        question: 'The band practised in oxford the concert took place on monday',
        sentenceBefore: '',
        sentenceAfter: '',
        correctAnswer: 'The band practised in Oxford. The concert took place on Monday.',
        fullSentence: true,
        multiline: true,
        explanation: 'The first sentence ends after “Oxford”. The second starts with “The” and ends after “Monday”.',
    },
];
