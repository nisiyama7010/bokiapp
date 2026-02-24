// src/types/index.ts

// 勘定科目のカテゴリ（資産、負債、純資産、収益、費用）
export type AccountCategory = '資産' | '負債' | '純資産' | '収益' | '費用';

// 仕訳行（借方または貸方の1行分）
export interface JournalEntryLine {
    account: string; // 勘定科目名
    amount: number;  // 金額
}

// 簿記の問題データ形式
export interface Question {
    id: string;
    type: 'journal' | 'worksheet'; // 仕訳問題か精算表か
    difficulty: 1 | 2 | 3;         // 難易度
    statement: string;             // 問題文

    // 正解データ（仕訳問題の場合）
    correctDebits?: JournalEntryLine[];  // 借方（左側）
    correctCredits?: JournalEntryLine[]; // 貸方（右側）

    // 解説
    explanation: string;
}

// ユーザーの解答結果
export interface AnswerResult {
    questionId: string;
    isCorrect: boolean;
    userDebits?: JournalEntryLine[];
    userCredits?: JournalEntryLine[];
    timestamp: number;
}
