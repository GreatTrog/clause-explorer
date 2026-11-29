import { MarkdownText } from '../../components/MarkdownText';
import { MasteryQuestionType } from '../../data/masteryQuestions';
import type { MasteryQuestion } from '../../data/masteryQuestions';
import { ContractionEditor } from '../practice/ContractionEditor';
import { PunctuationEditor } from '../practice/PunctuationEditor';
import { SentenceHighlighter } from '../practice/SentenceHighlighter';
import { DragDropZone } from './DragDropZone';
import { MultiSelectSentence } from './MultiSelectSentence';
import { SentenceCompleter } from './SentenceCompleter';
import { TableClassifier } from './TableClassifier';
import { WordBankCompleter } from './WordBankCompleter';
import { WordInputQuestion } from './WordInputQuestion';
import { WrittenResponse } from './WrittenResponse';

interface MasteryQuestionViewProps {
    question: MasteryQuestion;
    isAnswered: boolean;
    onComplete: (isCorrect: boolean) => void;
    onWrittenResponseNext?: () => void;
    showBadge?: boolean;
}

export function MasteryQuestionView({
    question, isAnswered, onComplete, onWrittenResponseNext, showBadge = true,
}: MasteryQuestionViewProps) {
    return (
        <>
            <div className="instruction-card">
                {showBadge && <div className="mascot-badge" aria-hidden="true">🏆</div>}
                <h2>{question.instructions}</h2>
                {question.question && (
                    <div className="question-prompt" style={{
                        marginTop: '1.5rem',
                        padding: '1.5rem',
                        background: 'white',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                        fontSize: '1.25rem',
                        fontWeight: '500',
                        color: 'var(--color-primary)',
                        border: '1px solid #e5e7eb',
                        maxWidth: '600px',
                        marginInline: 'auto',
                    }}>
                        <MarkdownText text={question.question} />
                    </div>
                )}
            </div>
            <div className="game-area">
                {question.type === MasteryQuestionType.SELECT && (
                    <SentenceHighlighter chunks={question.chunks} selectedChunkId={null} isAnswered={isAnswered}
                        onSelect={chunk => onComplete(chunk.isCorrect)} />
                )}
                {question.type === MasteryQuestionType.MULTI_SELECT && (
                    <MultiSelectSentence chunks={question.chunks} onComplete={onComplete} isAnswered={isAnswered} />
                )}
                {question.type === MasteryQuestionType.DRAG_DROP && <DragDropZone question={question} onComplete={onComplete} />}
                {question.type === MasteryQuestionType.COMPLETE && <SentenceCompleter question={question} onComplete={onComplete} />}
                {question.type === MasteryQuestionType.WORD_BANK && (
                    <WordBankCompleter question={question} onComplete={onComplete} isAnswered={isAnswered} />
                )}
                {question.type === MasteryQuestionType.TABLE && <TableClassifier question={question} onComplete={onComplete} />}
                {question.type === MasteryQuestionType.TEXT_INPUT && <WordInputQuestion question={question} onComplete={onComplete} />}
                {question.type === MasteryQuestionType.WRITTEN_RESPONSE && onWrittenResponseNext && (
                    <WrittenResponse question={question} onNext={onWrittenResponseNext} />
                )}
                {question.type === MasteryQuestionType.PUNCTUATION_EDIT && (
                    <PunctuationEditor originalText={question.originalText} correctSentence={question.correctSentence}
                        editCapitalisation={question.editCapitalisation} onComplete={onComplete} />
                )}
                {question.type === MasteryQuestionType.CONTRACTION_EDIT && (
                    <ContractionEditor sentence={question.sentence} correctAnswer={question.correctAnswer} onComplete={onComplete} />
                )}
            </div>
        </>
    );
}
