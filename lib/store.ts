type Answer = {
    id: string;
    text: string;
    createdAt: number;
    reactions: Record<string, number>;
};

type AppState = {
    questionHeader: string;
    answers: Answer[];
};

const appState: AppState = {
    questionHeader: "What is your coolest answer today?",
    answers: [],
};

function generateId(): string {
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function getState(): AppState {
    return appState;
}

export function addAnswer(text: string): Answer {
    const trimmed = text.trim();
    if (!trimmed) {
        throw new Error("Answer must not be empty");
    }
    const answer: Answer = {
        id: generateId(),
        text: trimmed,
        createdAt: Date.now(),
        reactions: {},
    };
    appState.answers.push(answer);
    return answer;
}

export function clearAnswers(): void {
    appState.answers = [];
}

export function setQuestionHeader(header: string): void {
    const trimmed = header.trim();
    if (!trimmed) {
        throw new Error("Header must not be empty");
    }
    appState.questionHeader = trimmed;
}

export function addReaction(answerId: string, emoji: string): number {
    const normalized = String(emoji);
    if (!normalized) {
        throw new Error("Emoji is required");
    }
    const answer = appState.answers.find(a => a.id === answerId);
    if (!answer) {
        throw new Error("Answer not found");
    }
    const current = answer.reactions[normalized] ?? 0;
    const next = current + 1;
    answer.reactions[normalized] = next;
    return next;
}


