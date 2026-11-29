import { useState } from 'react';
import { MultipleChoiceQuestion } from '../../components/MultipleChoiceQuestion';
import type { PracticeQuestionContent } from '../../data/practiceQuestions';
import { ContractionEditor } from './ContractionEditor';
import { PunctuationEditor } from './PunctuationEditor';
import { SentenceHighlighter } from './SentenceHighlighter';

export type PracticeAnswerKind = 'chunk' | 'option' | 'punctuation' | 'contraction';

interface PracticeQuestionViewProps {
    question: PracticeQuestionContent;
    isAnswered: boolean;
    onComplete: (isCorrect: boolean, kind: PracticeAnswerKind) => void;
    showTaskAboveChoices?: boolean;
    showMascot?: boolean;
}

export function PracticeQuestionView({
    question, isAnswered, onComplete, showTaskAboveChoices = false, showMascot = true,
}: PracticeQuestionViewProps) {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const { chunks, options, correctSentence, sentence, correctAnswer, text, instructions } = question;
    const showChoiceHeading = showTaskAboveChoices && options !== undefined;

    return (
        <>
            {!showChoiceHeading && (
                <div className="instruction-card">
                    <h2>{instructions || (options ? 'Choose the correct option' : (text || question.question || 'Find the answer'))}</h2>
                    {showMascot && <div className="mascot-helper" aria-hidden="true">🦉</div>}
                </div>
            )}
            {chunks && (
                <SentenceHighlighter
                    chunks={chunks}
                    onSelect={chunk => {
                        setSelectedId(chunk.id);
                        onComplete(chunk.isCorrect, 'chunk');
                    }}
                    selectedChunkId={selectedId}
                    isAnswered={isAnswered}
                />
            )}
            {options && (
                <MultipleChoiceQuestion
                    question={showChoiceHeading ? (instructions ?? 'Choose the correct option') : (question.question || text || '')}
                    supportingText={showChoiceHeading ? (question.question ?? text) : undefined}
                    options={options}
                    selectedOptionId={selectedId}
                    isAnswered={isAnswered}
                    onSelect={optionId => {
                        const option = options.find(choice => choice.id === optionId);
                        if (option) {
                            setSelectedId(optionId);
                            onComplete(option.isCorrect, 'option');
                        }
                    }}
                />
            )}
            {text !== undefined && correctSentence !== undefined && (
                <PunctuationEditor originalText={text} correctSentence={correctSentence}
                    editCapitalisation={question.editCapitalisation} onComplete={correct => onComplete(correct, 'punctuation')} />
            )}
            {sentence !== undefined && correctAnswer !== undefined && (
                <ContractionEditor sentence={sentence} correctAnswer={correctAnswer} onComplete={correct => onComplete(correct, 'contraction')} />
            )}
        </>
    );
}
