import { useState } from 'react';
import { ActivityHeader } from '../../components/ActivityHeader';
import { useGameState } from '../../context/useGameState';
import { APOSTROPHE_OMISSION_CURRICULUM, APOSTROPHE_POSSESSION_CURRICULUM } from '../../data/apostropheCurriculum';
import { CAPITAL_LETTERS_CURRICULUM } from '../../data/capitalLettersCurriculum';
import { CLAUSE_BOUNDARY_CURRICULUM } from '../../data/clauseBoundaryCurriculum';
import { COMMA_CURRICULUM } from '../../data/commaCurriculum';
import { COORDINATING_CONJUNCTIONS_CURRICULUM } from '../../data/coordinatingConjunctionsCurriculum';
import { LEARN_CONTENT } from '../../data/curriculum';
import type { LearnPage } from '../../data/curriculum';
import { FORMALITY_CURRICULUM } from '../../data/formalityCurriculum';
import { NOUN_PHRASES_CURRICULUM } from '../../data/nounPhrasesCurriculum';
import { PARENTHESIS_CURRICULUM } from '../../data/parenthesisCurriculum';
import { PUNCTUATION_CURRICULUM } from '../../data/punctuationCurriculum';
import { SENTENCE_FUNCTIONS_CURRICULUM } from '../../data/sentenceFunctionsCurriculum';
import { SUBJECT_AND_OBJECT_CURRICULUM } from '../../data/subjectAndObjectCurriculum';
import { TENSES_CONTENT } from '../../data/tensesCurriculum';
import { findSkillTopic } from '../../data/topics';
import type { Topic } from '../../data/topics';
import { VOCABULARY_CURRICULUM } from '../../data/vocabularyCurriculum';
import { VOICE_CURRICULUM } from '../../data/voiceCurriculum';
import { WORD_CLASSES_CURRICULUM } from '../../data/wordClassesCurriculum';
import { ClauseType, GrammarModule } from '../../types';
import { LearnCard } from './LearnCard';

const lessons: Partial<Record<GrammarModule | ClauseType, LearnPage[]>> = {
    [GrammarModule.CLAUSES]: LEARN_CONTENT,
    [GrammarModule.TENSES]: TENSES_CONTENT,
    [GrammarModule.VOICE]: VOICE_CURRICULUM,
    [GrammarModule.SENTENCE_FUNCTIONS]: SENTENCE_FUNCTIONS_CURRICULUM,
    [GrammarModule.COORDINATING_CONJUNCTIONS]: COORDINATING_CONJUNCTIONS_CURRICULUM,
    [GrammarModule.NOUN_PHRASES]: NOUN_PHRASES_CURRICULUM,
    [GrammarModule.WORD_CLASSES]: WORD_CLASSES_CURRICULUM,
    [GrammarModule.SUBJECT_AND_OBJECT]: SUBJECT_AND_OBJECT_CURRICULUM,
    [ClauseType.CAPITAL_LETTERS_AND_FULL_STOPS]: CAPITAL_LETTERS_CURRICULUM,
    [ClauseType.DIRECT_SPEECH]: PUNCTUATION_CURRICULUM,
    [ClauseType.APOSTROPHE_OMISSION]: APOSTROPHE_OMISSION_CURRICULUM,
    [ClauseType.APOSTROPHE_POSSESSION]: APOSTROPHE_POSSESSION_CURRICULUM,
    [ClauseType.CLAUSE_BOUNDARIES]: CLAUSE_BOUNDARY_CURRICULUM,
    [ClauseType.COMMAS]: COMMA_CURRICULUM,
    [ClauseType.PARENTHESIS]: PARENTHESIS_CURRICULUM,
    ...FORMALITY_CURRICULUM,
    ...VOCABULARY_CURRICULUM,
};

interface LearnContainerProps {
    topic: Topic;
    onBack: () => void;
    onPractice: (topic: Topic) => void;
}

export function LearnContainer({ topic, onBack, onPractice }: LearnContainerProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const { markLearnCompleted } = useGameState();
    const bank = lessons[topic.module === GrammarModule.PUNCTUATION ? topic.skill : topic.module] ?? [];
    const pages = topic.skill ? bank.filter(page => page.type === topic.skill) : bank;
    const currentPage = pages[currentIndex];

    if (!currentPage) {
        return (
            <div className="activity-content">
                <ActivityHeader topic={topic.label} onBack={onBack} />
                <p>No lessons are available for this topic yet.</p>
            </div>
        );
    }

    const practiceTopic = findSkillTopic(topic.module, currentPage.type) ?? topic;
    const isLastPage = currentIndex === pages.length - 1;

    const handleNext = () => {
        if (isLastPage) {
            markLearnCompleted();
            onBack();
        } else {
            setCurrentIndex(currentIndex + 1);
        }
    };

    return (
        <div className="activity-content">
            <ActivityHeader topic={topic.label} onBack={onBack}>
                <p className="activity-counter">Card {currentIndex + 1} of {pages.length}</p>
            </ActivityHeader>
            <progress className="lesson-progress" value={currentIndex + 1} max={pages.length} aria-label="Lesson progress" />
            <LearnCard page={currentPage} onPractice={() => onPractice(practiceTopic)} />
            <div className="lesson-navigation">
                <button type="button" className="activity-secondary" disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex(currentIndex - 1)}>Previous</button>
                <button type="button" className="activity-secondary" onClick={handleNext}>
                    {isLastPage ? 'Finish' : 'Next card'}
                </button>
            </div>
            <style>{`
                .lesson-progress {
                    width: 100%;
                    accent-color: var(--color-primary);
                }
                .lesson-navigation {
                    display: flex;
                    justify-content: space-between;
                    gap: .75rem;
                }
                .lesson-navigation button:disabled {
                    opacity: .5;
                    cursor: not-allowed;
                }
            `}</style>
        </div>
    );
}
