export const questionChoices = (correct: string, distractors: string[]) =>
    [correct, ...distractors].map((text, index) => ({
        id: String(index),
        text,
        isCorrect: index === 0,
    }));

export const wordChoices = (sentence: string, answers: string[]) =>
    (sentence.match(/\S+\s*/g) ?? []).map((text, index) => ({
        id: String(index),
        text,
        isCorrect: answers.includes(text.trim().replace(/[,.!?]$/, '')),
    }));
