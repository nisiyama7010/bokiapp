import React, { useState } from 'react';
import { sampleQuestions } from '../data/questions';
import type { JournalEntryLine } from '../types';
import { JournalEntryForm } from './JournalEntryForm';

export const PracticeSession: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

    const question = sampleQuestions[currentIndex];

    // 採点機能: 入力された仕訳と正解を比較する
    const checkAnswer = (debits: JournalEntryLine[], credits: JournalEntryLine[]) => {
        // ユーティリティ: 配列の並び順に関係なく一致するかチェック
        const isMatch = (userLines: JournalEntryLine[], correctLines?: JournalEntryLine[]) => {
            if (!correctLines) return userLines.length === 0;
            if (userLines.length !== correctLines.length) return false;

            // 科目名と金額で並び替えて比較
            const sortedUser = [...userLines].sort((a, b) => a.account.localeCompare(b.account));
            const sortedCorrect = [...correctLines].sort((a, b) => a.account.localeCompare(b.account));

            return sortedUser.every((u, i) =>
                u.account === sortedCorrect[i].account && u.amount === sortedCorrect[i].amount
            );
        };

        const isDebitsCorrect = isMatch(debits, question.correctDebits);
        const isCreditsCorrect = isMatch(credits, question.correctCredits);

        if (isDebitsCorrect && isCreditsCorrect) {
            setFeedback({ isCorrect: true, message: '正解です！素晴らしい解答ですね。' });
        } else {
            setFeedback({ isCorrect: false, message: '残念、間違っています。解説を確認してみましょう。' });
        }
    };

    const handleNext = () => {
        setFeedback(null);
        setCurrentIndex((prev) => (prev + 1) % sampleQuestions.length);
    };

    if (!question) return <div>問題がありません</div>;

    return (
        <div className="practice-session animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {/* 問題表示コンポーネント部分 */}
            <div className="card" style={{ borderLeft: '4px solid var(--primary-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2 style={{ fontSize: '1.25rem' }}>問題 {currentIndex + 1} / {sampleQuestions.length}</h2>
                    <span style={{
                        backgroundColor: 'var(--accent-color)',
                        color: '#fff',
                        padding: '0.2rem 0.8rem',
                        borderRadius: '12px',
                        fontSize: '0.85rem',
                        fontWeight: 600
                    }}>
                        難易度: {Array(question.difficulty).fill('★').join('')}
                    </span>
                </div>
                <p style={{ fontSize: '1.1rem', lineHeight: 1.6 }}>{question.statement}</p>
            </div>

            {feedback && (
                <div className="card animate-fade-in" style={{
                    backgroundColor: feedback.isCorrect ? 'var(--success-bg)' : 'var(--danger-bg)',
                    borderColor: feedback.isCorrect ? 'var(--success-color)' : 'var(--danger-color)',
                    borderLeft: `4px solid ${feedback.isCorrect ? 'var(--success-color)' : 'var(--danger-color)'}`
                }}>
                    <h3 style={{ color: feedback.isCorrect ? 'var(--success-color)' : 'var(--danger-color)', marginBottom: '0.5rem' }}>
                        {feedback.isCorrect ? '⭕ 正解' : '❌ 不正解'}
                    </h3>
                    <p>{feedback.message}</p>

                    <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: 'rgba(255,255,255,0.7)', borderRadius: '4px' }}>
                        <strong>【解説】</strong><br />
                        {question.explanation}
                    </div>

                    <button onClick={handleNext} className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
                        次の問題へ進む
                    </button>
                </div>
            )}

            {/* 解答フォーム */}
            {!feedback && (
                <div className="card">
                    <JournalEntryForm onSubmit={checkAnswer} />
                </div>
            )}
        </div>
    );
};
